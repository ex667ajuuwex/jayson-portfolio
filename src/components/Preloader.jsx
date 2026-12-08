import { useRef } from "react";
import {
  gsap,
  useGSAP,
  getLenis,
  prefersReducedMotion,
  resetScrollToTop,
} from "../lib/motion";
import { heroChips, profile } from "../data/resume";

export default function Preloader({ onDone }) {
  const root = useRef(null);
  const num = useRef(null);
  const word = useRef(null);

  useGSAP(
    () => {
      const lenis = getLenis();
      lenis?.stop();
      const finish = () => {
        resetScrollToTop();
        lenis?.start();
        onDone();
      };

      if (prefersReducedMotion()) {
        gsap.to(root.current, {
          autoAlpha: 0,
          duration: 0.3,
          onComplete: finish,
        });
        return;
      }

      // Repeat visit in the same browser session → skip the intro, just open the curtain
      let seen = false;
      try {
        seen = sessionStorage.getItem("jr-intro") === "1";
        sessionStorage.setItem("jr-intro", "1");
      } catch (e) {}
      if (seen) {
        gsap
          .timeline()
          .set([".pl-meta", ".pl-center", ".pl-glow"], { autoAlpha: 0 })
          .to(
            ".pl-top",
            { yPercent: -100, duration: 0.7, ease: "expo.inOut" },
            0,
          )
          .to(
            ".pl-bottom",
            { yPercent: 100, duration: 0.7, ease: "expo.inOut" },
            0,
          )
          .call(finish, null, 0.25)
          .set(root.current, { display: "none" });
        return;
      }

      // First visit: ~1.8s total (was 3.2s)
      const counter = { v: 0 };
      const words = [...heroChips, profile.name];
      const RUN = 1.3; // counter + word flicker length
      const tl = gsap.timeline();

      tl.from(".pl-meta", { autoAlpha: 0, y: 10, duration: 0.4, stagger: 0.05 })
        .to(
          counter,
          {
            v: 100,
            duration: RUN,
            ease: "power2.inOut",
            onUpdate: () => {
              if (num.current)
                num.current.textContent = String(
                  Math.round(counter.v),
                ).padStart(3, "0");
            },
          },
          0,
        )
        .to(".pl-bar", { scaleX: 1, duration: RUN, ease: "power2.inOut" }, 0);

      // flick through the skills, landing on the name
      words.forEach((w, i) => {
        const last = i === words.length - 1;
        tl.call(
          () => {
            if (!word.current) return;
            word.current.textContent = w;
            word.current.classList.toggle("text-accent", !last);
          },
          null,
          0.08 + i * ((RUN - 0.15) / words.length),
        );
      });

      tl.fromTo(
        word.current,
        { scale: 0.92 },
        { scale: 1, duration: 0.4, ease: "back.out(3)" },
        RUN - 0.05,
      )
        .to(
          ".pl-glow",
          { scale: 1.5, autoAlpha: 0.9, duration: 0.4, ease: "power2.out" },
          RUN - 0.1,
        )
        .to(
          [".pl-meta", ".pl-center"],
          { autoAlpha: 0, y: -16, duration: 0.3, ease: "power2.in" },
          RUN + 0.2,
        )
        .to(
          ".pl-top",
          { yPercent: -100, duration: 0.85, ease: "expo.inOut" },
          RUN + 0.3,
        )
        .to(
          ".pl-bottom",
          { yPercent: 100, duration: 0.85, ease: "expo.inOut" },
          RUN + 0.3,
        )
        .call(finish, null, RUN + 0.5)
        .set(root.current, { display: "none" });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="fixed inset-0 z-[100] text-paper">
      <div className="pl-top absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div className="pl-bottom absolute inset-x-0 bottom-0 h-1/2 border-t border-paper/5 bg-ink" />

      <div className="pl-glow pointer-events-none absolute top-1/2 left-1/2 h-[50vmax] w-[50vmax] -translate-x-1/2 -translate-y-1/2 scale-50 rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.25),transparent_60%)] opacity-50" />

      <div className="relative flex h-full flex-col justify-between p-6 sm:p-10">
        <div className="flex justify-between font-mono text-[11px] tracking-[0.2em] text-paper/50 uppercase">
          <span className="pl-meta">{profile.initials} / Portfolio</span>
          <span className="pl-meta">{profile.location}</span>
        </div>

        <div className="pl-center flex justify-center">
          <span
            ref={word}
            className="font-display text-[clamp(2.4rem,9vw,8rem)] leading-none font-extrabold tracking-[-0.05em] text-accent"
          >
            &nbsp;
          </span>
        </div>

        <div className="pl-meta">
          <div className="mb-3 flex items-end justify-between">
            <span className="font-mono text-[11px] tracking-[0.2em] text-paper/50 uppercase">
              Compiling skills
            </span>
            <span
              ref={num}
              className="font-display text-5xl font-bold tabular-nums sm:text-7xl"
            >
              000
            </span>
          </div>
          <div className="h-px w-full bg-paper/15">
            <div className="pl-bar h-px w-full origin-left scale-x-0 bg-gradient-to-r from-accent via-accent-2 to-accent-3" />
          </div>
        </div>
      </div>
    </div>
  );
}
