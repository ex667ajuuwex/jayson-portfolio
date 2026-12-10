import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { profile, heroRoles, heroChips, techStrip } from "../data/resume";
import { Magnetic, FillButton } from "./ui";
import { Icon } from "./icons";
import Ribbon from "./Ribbon";

const iconFor = (name) => techStrip.find((t) => t.name === name)?.icon || "code";

const Line = ({ words, gradient }) => (
  <span className="block">
    {words.map((w, i) => (
      <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
        <span className={`hero-word inline-block ${gradient ? "text-gradient pr-[0.05em]" : ""}`}>{w}</span>
        {i < words.length - 1 && <span className="inline-block">&nbsp;</span>}
      </span>
    ))}
  </span>
);

export default function Hero({ ready }) {
  const root = useRef(null);
  const intro = useRef(null);
  const roleEl = useRef(null);

  useGSAP(
    () => {
      intro.current = gsap
        .timeline({ paused: true, defaults: { ease: "power4.out" } })
        .from(".hero-badge", { y: 20, autoAlpha: 0, scale: 0.9, duration: 0.9 })
        .from(
          ".hero-word",
          { yPercent: 110, rotateX: -80, filter: "blur(12px)", duration: 1.3, stagger: 0.07, transformOrigin: "50% 100%", clearProps: "filter" },
          0.1
        )
        .from(".hero-sub", { y: 24, autoAlpha: 0, duration: 1 }, 0.6)
        .from(".hero-cta", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.75)
        .from(".hero-chip", { y: 30, scale: 0.6, autoAlpha: 0, duration: 0.9, stagger: 0.05, ease: "back.out(2.5)" }, 0.9)
        .from(".hero-ribbon", { autoAlpha: 0, yPercent: 20, duration: 2, ease: "power2.out" }, 0)
        .from(".hero-corner", { autoAlpha: 0, y: 20, duration: 0.8, stagger: 0.1 }, 1.1);

      if (prefersReducedMotion()) return;

      // scroll away: headline sinks back, ribbon lifts
      gsap.to(".hero-content", {
        yPercent: -25,
        scale: 0.92,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-ribbon", {
        yPercent: -15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      // chips float gently
      // (chips float with a CSS animation - see .loop-bob - so no JS runs per frame)
    },
    { scope: root }
  );

  // play intro + start role cycling
  useEffect(() => {
    if (!ready) return;
    intro.current?.play();
    if (prefersReducedMotion()) return;

    // Role roll: the current role slides up & out, the next slides in from below,
    // and the slot eases to the new text's width (no scrambled glyphs, no empty gap).
    const slot = roleEl.current;
    const text = slot.querySelector(".role-text");
    const measure = slot.querySelector(".role-measure");
    let i = 0;
    let tl;

    const next = () => {
      // only animate while the hero is on screen and the tab is visible
      if (document.hidden || window.scrollY > window.innerHeight) return;
      i = (i + 1) % heroRoles.length;
      measure.textContent = heroRoles[i];
      const w = measure.offsetWidth;
      tl?.kill();
      tl = gsap
        .timeline()
        .to(text, { yPercent: -100, autoAlpha: 0, duration: 0.3, ease: "power2.in" })
        .to(slot, { width: w, duration: 0.5, ease: "power3.inOut" }, 0.1)
        .call(() => (text.textContent = heroRoles[i]), null, 0.3)
        .fromTo(text, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" }, 0.3);
    };

    gsap.set(slot, { width: text.offsetWidth });
    const id = setInterval(next, 2800);
    return () => {
      clearInterval(id);
      tl?.kill();
    };
  }, [ready]);

  // headline tilts toward the mouse
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const el = root.current.querySelector(".hero-tilt");
    gsap.set(el, { transformPerspective: 1200 });
    const rx = gsap.quickTo(el, "rotationX", { duration: 1.2, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 1.2, ease: "power3" });
    const move = (e) => {
      if (window.scrollY > window.innerHeight) return; // hero not visible
      ry((e.clientX / window.innerWidth - 0.5) * 8);
      rx(-(e.clientY / window.innerHeight - 0.5) * 6);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section id="top" ref={root} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-[30%] left-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.13),transparent_60%)]" />

      <div className="hero-ribbon pointer-events-none absolute inset-x-0 bottom-0 h-[78%]">
        <Ribbon />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-paper to-transparent dark:from-ink" />

      <div className="hero-content relative flex flex-1 flex-col items-center justify-center px-5 pt-28 pb-24 text-center sm:px-10">
        <div className="hero-badge beam beam-on mb-8 inline-flex max-w-full items-center gap-2 rounded-full border border-ink/10 bg-paper/85 py-1.5 pr-3.5 pl-1.5 text-sm sm:gap-3 sm:pr-4 dark:border-paper/10 dark:bg-ink-2/85">
          <span className="flex shrink-0 items-center gap-2 rounded-full bg-accent/15 px-3 py-1 font-medium whitespace-nowrap text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {/* phones: "Available" - tablet/desktop: full text (e.g. "Available for work") */}
            <span className="sm:hidden">{profile.availability.split(" ")[0]}</span>
            <span className="hidden sm:inline">{profile.availability}</span>
          </span>
          <span
            ref={roleEl}
            className="relative inline-block h-[1.5em] overflow-hidden text-left font-mono text-[10px] leading-[1.5em] tracking-normal min-[360px]:text-[11px] sm:text-xs sm:tracking-wide whitespace-nowrap text-ink/70 dark:text-paper/70"
          >
            <span className="role-text inline-block">{heroRoles[0]}</span>
            {/* invisible copy used to measure the next role's width */}
            <span aria-hidden="true" className="role-measure invisible absolute top-0 left-0">
              {heroRoles[0]}
            </span>
          </span>
        </div>

        <h1 className="hero-tilt perspective font-display text-[clamp(2.9rem,8.4vw,8.6rem)] leading-[0.92] font-bold tracking-[-0.05em]">
          <Line words={["I", "build", "websites"]} />
          <Line words={["that", "feel", "alive."]} gradient />
        </h1>

        <p className="hero-sub mt-8 max-w-2xl text-lg leading-relaxed text-ink/65 sm:text-xl dark:text-paper/60">
          Hi, I'm <span className="font-semibold text-ink dark:text-paper">{profile.name}</span>, a {profile.role.toLowerCase()} from{" "}
          {profile.location.replace(", PH", "")} who turns Figma designs into fast, responsive websites with React, Vue,
          WordPress & Webflow.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <div className="hero-cta">
            <Magnetic>
              <FillButton href="#projects" icon={<ArrowDownRight size={16} />}>
                See my projects
              </FillButton>
            </Magnetic>
          </div>
          <div className="hero-cta">
            <Magnetic>
              <FillButton href="#contact" variant="ghost" icon={<ArrowUpRight size={16} />}>
                Let's talk
              </FillButton>
            </Magnetic>
          </div>
        </div>

        <ul className="mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
          {heroChips.map((c, i) => (
            <li key={c} className="hero-chip">
              <span
                style={{ animationDelay: `${-i * 0.45}s`, animationDuration: `${2.6 + (i % 3) * 0.5}s` }}
                className="loop-bob hero-chip-float inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper/85 px-3.5 py-1.5 text-[13px] font-medium text-ink/80 transition-colors duration-300 hover:border-accent hover:text-accent dark:border-paper/10 dark:bg-ink-2/85 dark:text-paper/80">
                <Icon name={iconFor(c)} size={13} />
                {c}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1600px] items-end justify-between px-5 pb-8 font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase sm:px-10 dark:text-paper/45">
        <span className="hero-corner flex items-center gap-3">
          <span className="relative h-10 w-px overflow-hidden bg-ink/15 dark:bg-paper/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.6s_ease-in-out_infinite] bg-accent" />
          </span>
          Scroll to explore
        </span>
        <span className="hero-corner hidden sm:block">{profile.location}</span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
