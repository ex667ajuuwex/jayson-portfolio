import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from "../lib/motion";
import { techStrip } from "../data/resume";
import { Icon } from "./icons";

function Row({ items, reverse }) {
  const content = (
    <div className="flex shrink-0 items-center">
      {items.map((t) => (
        <span
          key={t.name}
          className="group mx-3 flex items-center gap-3 rounded-full border border-transparent px-5 py-3 font-mono text-sm tracking-[0.15em] whitespace-nowrap text-ink/55 uppercase transition-colors duration-300 hover:border-accent/40 hover:text-accent sm:mx-5 dark:text-paper/50"
        >
          <Icon name={t.icon} size={20} className="transition-transform duration-500 group-hover:scale-125 group-hover:rotate-[-8deg]" />
          {t.name}
        </span>
      ))}
    </div>
  );
  return (
    <div className={`tm-row flex w-max will-change-transform ${reverse ? "tm-rev" : ""}`}>
      {content}
      {content}
    </div>
  );
}

/**
 * Two logo rows that drift in opposite directions and speed up / skew with scroll velocity.
 * One ticker function eases speed + skew toward a target (no tweens created per scroll event),
 * and everything is paused while the strip is off-screen.
 */
export default function TechMarquee() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const rows = gsap.utils.toArray(".tm-row");
      const tweens = rows.map((row) =>
        row.classList.contains("tm-rev")
          ? gsap.fromTo(row, { xPercent: -50 }, { xPercent: 0, duration: 45, ease: "none", repeat: -1 })
          : gsap.fromTo(row, { xPercent: 0 }, { xPercent: -50, duration: 45, ease: "none", repeat: -1 })
      );
      const setSkew = gsap.quickSetter(rows, "skewX", "deg");

      const state = { speed: 1, target: 1, skew: 0, skewTarget: 0, hover: 1 };
      const tick = () => {
        state.target += (1 - state.target) * 0.06; // boost decays back to normal
        state.skewTarget *= 0.88;
        state.speed += (state.target * state.hover - state.speed) * 0.12;
        state.skew += (state.skewTarget - state.skew) * 0.15;
        tweens.forEach((t) => t.timeScale(state.speed));
        setSkew(Math.abs(state.skew) < 0.01 ? 0 : state.skew);
      };

      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) {
            tweens.forEach((t) => t.resume());
            gsap.ticker.add(tick);
          } else {
            tweens.forEach((t) => t.pause());
            gsap.ticker.remove(tick);
          }
        },
        onUpdate: (self) => {
          const v = self.getVelocity();
          state.target = 1 + Math.min(Math.abs(v) / 250, 7);
          state.skewTarget = gsap.utils.clamp(-8, 8, v / -300);
        },
      });

      const slow = () => (state.hover = 0.25);
      const normal = () => (state.hover = 1);
      root.current.addEventListener("mouseenter", slow);
      root.current.addEventListener("mouseleave", normal);
      return () => {
        gsap.ticker.remove(tick);
        root.current?.removeEventListener("mouseenter", slow);
        root.current?.removeEventListener("mouseleave", normal);
      };
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-label="Technologies"
      className="relative overflow-hidden border-y border-ink/10 py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] dark:border-paper/10"
    >
      <Row items={techStrip} />
      <Row items={[...techStrip].reverse()} reverse />
    </section>
  );
}
