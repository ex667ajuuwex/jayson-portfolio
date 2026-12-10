import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/motion";
import { scramble } from "../lib/scramble";
import { services } from "../data/resume";
import { Heading, SectionLabel, BigNumber } from "./ui";

// Desktop (mouse, large screen): big list rows, hovering one reveals a floating card that follows the mouse.
// Phones and tablets: a grid of cards with everything visible, revealed with a simple stagger.
const DESKTOP = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const isDesktop = () => typeof window !== "undefined" && window.matchMedia(DESKTOP).matches;

export default function Services() {
  const root = useRef(null);
  const card = useRef(null);
  const [hovered, setHovered] = useState(-1);
  const [desktop, setDesktop] = useState(isDesktop);
  const active = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const onChange = () => setDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // layout height changes when switching versions, so recalc scroll positions
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [desktop]);

  useGSAP(
    () => {
      if (!desktop) {
        gsap.utils.toArray(".sv-card").forEach((c, i) => {
          gsap.from(c, {
            y: 50,
            autoAlpha: 0,
            duration: 0.9,
            delay: (i % 2) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: c, start: "top 92%" },
          });
        });
        return;
      }
      gsap.utils.toArray(".sv-row").forEach((row) => {
        gsap.from(row.querySelectorAll(".sv-anim"), {
          yPercent: 120,
          duration: 1.1,
          stagger: 0.06,
          ease: "power4.out",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
        gsap.from(row.querySelector(".sv-border"), {
          scaleX: 0,
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
      });
    },
    { scope: root, dependencies: [desktop], revertOnUpdate: true }
  );

  // floating preview follows the cursor
  useEffect(() => {
    if (!desktop) return;
    const el = card.current;
    gsap.set(el, { yPercent: -50, scale: 0, autoAlpha: 0, transformOrigin: "0% 50%" });
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const rTo = gsap.quickTo(el, "rotation", { duration: 0.8, ease: "power3" });
    let lastX = 0;
    const move = (e) => {
      if (!active.current) return;
      // sit beside the cursor (flip to the left side near the right edge)
      xTo(e.clientX > window.innerWidth - 420 ? e.clientX - 390 : e.clientX + 50);
      yTo(e.clientY);
      rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [desktop]);

  useEffect(() => {
    if (!desktop) return;
    active.current = hovered >= 0;
    gsap.to(card.current, {
      scale: hovered >= 0 ? 1 : 0,
      autoAlpha: hovered >= 0 ? 1 : 0,
      duration: 0.5,
      ease: hovered >= 0 ? "back.out(1.7)" : "power3.in",
    });
    gsap.to(".sv-slide", { yPercent: (-100 / services.length) * Math.max(hovered, 0), duration: 0.6, ease: "power4.inOut" });
  }, [hovered, desktop]);

  const enter = (i, e) => {
    setHovered(i);
    const t = e.currentTarget.querySelector(".sv-title");
    scramble(t, services[i].title, { duration: 0.5 });
  };

  return (
    <section id="services" ref={root} className="relative py-24 sm:py-32 lg:py-40">
      <BigNumber n="05" className="top-6 left-0 sm:left-6" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionLabel index="05" label="Services" />
        <Heading text="How I can *help*" className="mt-8" />

        {desktop ? (
          <div className="mt-16" onMouseLeave={() => setHovered(-1)}>
            {services.map((s, i) => (
              <a
                key={s.title}
                href="#contact"
                onMouseEnter={(e) => enter(i, e)}
                data-cursor="Hire me"
                className={`sv-row group relative block py-10 transition-opacity duration-500 ${
                  hovered >= 0 && hovered !== i ? "opacity-30" : "opacity-100"
                }`}
              >
                <span className="sv-border absolute inset-x-0 bottom-0 block h-px origin-left bg-ink/15 dark:bg-paper/15" />
                <span className="absolute inset-x-0 bottom-0 block h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100" />
                <div className="grid grid-cols-[90px_1fr_auto] items-center gap-4">
                  <span className="overflow-hidden">
                    <span className="sv-anim block font-mono text-sm text-accent">/0{i + 1}</span>
                  </span>
                  <span className="overflow-hidden">
                    <span className="sv-anim block">
                      <span className="sv-title block font-display text-[clamp(2.3rem,6vw,6rem)] leading-[0.95] font-bold tracking-[-0.045em] transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-x-4">
                        {s.title}
                      </span>
                    </span>
                  </span>
                  <span className="overflow-hidden">
                    <span className="sv-anim block">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent dark:border-paper/15">
                        <ArrowUpRight size={22} />
                      </span>
                    </span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <>
            <div className="sv-grid mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {services.map((s, i) => (
                <article
                  key={s.title}
                  className={`sv-card relative flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper-2/60 p-6 sm:p-7 dark:border-paper/10 dark:bg-ink-2 ${
                    i === services.length - 1 && services.length % 2 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.22),transparent_70%)]" />
                  <span className="font-mono text-xs tracking-widest text-accent">/0{i + 1}</span>
                  <h3 className="mt-4 font-display text-[clamp(1.7rem,6vw,2.4rem)] leading-[1] font-bold tracking-[-0.035em]">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/65 dark:text-paper/60">{s.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full border border-ink/15 px-3 py-1 font-mono text-[11px] text-ink/70 dark:border-paper/15 dark:text-paper/65">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <a
              href="#contact"
              className="sv-card mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent"
            >
              Start a project <ArrowUpRight size={16} />
            </a>
          </>
        )}
      </div>

      {/* floating preview card (desktop) */}
      <div
        ref={card}
        className={`pointer-events-none fixed top-0 left-0 z-40 h-[260px] w-[340px] overflow-hidden rounded-3xl border border-paper/10 bg-ink-3 text-paper shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)] ${desktop ? "block" : "hidden"}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(var(--accent-rgb),0.45),transparent_55%)]" />
        <div className="sv-slide relative">
          {services.map((s, i) => (
            <div key={s.title} className="flex h-[260px] flex-col justify-between p-7">
              <span className="font-mono text-xs tracking-widest text-accent">SERVICE /0{i + 1}</span>
              <div>
                <p className="font-display text-2xl leading-tight font-bold">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{s.text}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full bg-paper/10 px-2.5 py-1 font-mono text-[10px] text-paper/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
