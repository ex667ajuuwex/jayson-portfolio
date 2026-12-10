import { useRef } from "react";
import { gsap, useGSAP } from "../lib/motion";
import { expertise } from "../data/resume";
import { Heading, SectionLabel, BigNumber, Tilt } from "./ui";
import { Icon } from "./icons";

export default function Expertise() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.utils.toArray(".ex-card").forEach((card, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 88%" } });
        tl.from(card, {
          y: 70,
          autoAlpha: 0,
          scale: 0.96,
          duration: 1,
          ease: "power3.out",
          delay: (i % 3) * 0.08,
        })
          .from(card.querySelector(".ex-icon"), { scale: 0, rotate: -120, duration: 0.9, ease: "back.out(2)" }, "-=0.8")
          .from(card.querySelectorAll(".ex-chip"), { y: 20, autoAlpha: 0, scale: 0.8, duration: 0.5, stagger: 0.05, ease: "back.out(2)" }, "-=0.6");
      });

      // grid lines draw in
      gsap.from(".ex-line", {
        scaleX: 0,
        duration: 1.6,
        ease: "expo.inOut",
        stagger: 0.15,
        scrollTrigger: { trigger: ".ex-grid", start: "top 85%" },
      });
    },
    { scope: root }
  );

  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <section id="expertise" ref={root} className="relative py-28 sm:py-40">
      <BigNumber n="04" className="top-6 right-0 sm:right-6" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionLabel index="04" label="Capabilities" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <Heading text="Areas of *expertise*" className="max-w-4xl" />
          <p data-reveal className="max-w-sm text-ink/60 dark:text-paper/55">
            Everything I bring to a team, from the first line of HTML to the way I keep everyone updated.
          </p>
        </div>

        <div className="mt-14 space-y-3">
          <span className="ex-line block h-px origin-left bg-gradient-to-r from-accent via-ink/15 to-transparent dark:via-paper/15" />
        </div>

        <div className="ex-grid perspective mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((ex, i) => (
            <div key={ex.title} className="ex-card rounded-[28px]">
              <Tilt className="h-full rounded-[28px]" max={6}>
                <article
                  onMouseMove={spot}
                  className="beam group relative h-full overflow-hidden rounded-[28px] border border-ink/10 bg-paper-2/60 p-7 sm:p-8 dark:border-paper/10 dark:bg-ink-2"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: "radial-gradient(380px circle at var(--x,50%) var(--y,50%), rgba(var(--accent-rgb),0.14), transparent 60%)",
                    }}
                  />
                  <div className="relative flex items-start justify-between">
                    <span className="ex-icon flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-on-accent shadow-[0_10px_40px_-10px_rgba(var(--accent-rgb),0.8)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon name={ex.icon} size={24} />
                    </span>
                    <span className="font-display text-5xl font-extrabold tracking-[-0.05em] text-ink/[0.07] transition-colors duration-500 group-hover:text-accent/30 dark:text-paper/[0.07]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative mt-8 font-display text-2xl font-bold tracking-[-0.02em] sm:text-[1.7rem]">{ex.title}</h3>
                  <p className="relative mt-3 leading-relaxed text-ink/65 dark:text-paper/55">{ex.text}</p>
                  <ul className="relative mt-7 flex flex-wrap gap-2">
                    {ex.chips.map((c) => (
                      <li
                        key={c.name}
                        className="ex-chip flex items-center gap-1.5 rounded-lg border border-ink/10 bg-paper/70 px-2.5 py-1.5 text-[12.5px] text-ink/75 transition-colors duration-300 hover:border-accent/60 hover:text-accent dark:border-paper/10 dark:bg-ink-3/60 dark:text-paper/70"
                      >
                        <Icon name={c.icon} size={13} />
                        {c.name}
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
