import { useRef } from "react";
import { gsap, useGSAP } from "../lib/motion";
import { aboutStatement, aboutDetails, stats } from "../data/resume";
import { SectionLabel, BigNumber, Tilt } from "./ui";
import CodeCard from "./CodeCard";

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      // words light up (and warm in color) as you scroll
      gsap.fromTo(
        ".ab-word",
        { opacity: 0.1 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: ".ab-statement",
            start: "top 82%",
            end: "bottom 50%",
            scrub: true,
          },
        },
      );

      // counters
      gsap.utils.toArray(".ab-count").forEach((el) => {
        const end = Number(el.dataset.value);
        const start = end > 1000 ? end - 6 : 0;
        const obj = { v: start };
        el.textContent = start;
        gsap.to(obj, {
          v: end,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
          onUpdate: () => (el.textContent = Math.round(obj.v)),
        });
      });

      gsap.from(".ab-stat", {
        y: 60,
        autoAlpha: 0,
        rotateX: -30,
        duration: 1.1,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: { trigger: ".ab-stats", start: "top 88%" },
      });
    },
    { scope: root },
  );

  const highlight = new Set(["fast,", "responsive", "websites", "running"]);

  return (
    <section id="about" ref={root} className="relative py-28 sm:py-40">
      <BigNumber n="01" className="-top-6 right-0 sm:right-6" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionLabel index="01" label="About" />

        <p className="ab-statement mt-10 max-w-6xl font-display text-[clamp(1.9rem,4.7vw,4.6rem)] leading-[1.06] font-medium tracking-[-0.035em]">
          {aboutStatement.split(" ").map((w, i) => (
            <span
              key={i}
              className={`ab-word ${highlight.has(w) ? "font-serif font-normal italic text-accent" : ""}`}
            >
              {w}{" "}
            </span>
          ))}
        </p>

        <div className="mt-20 grid items-start gap-12 lg:mt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <CodeCard />

          <div className="flex flex-col gap-10">
            <div className="space-y-6 text-lg leading-relaxed text-ink/70 dark:text-paper/65">
              {aboutDetails.map((p, i) => (
                <p key={i} data-reveal>
                  {p}
                </p>
              ))}
            </div>

            <div className="ab-stats perspective grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="ab-stat">
                  <Tilt className="h-full rounded-3xl" max={12}>
                    <div className="beam h-full rounded-3xl border border-ink/10 bg-paper-2/60 p-6 dark:border-paper/10 dark:bg-ink-2">
                      <p className="font-display text-5xl font-bold tracking-[-0.05em] sm:text-6xl">
                        <span className="ab-count" data-value={s.value}>
                          {s.value}
                        </span>
                        <span className="text-accent">{s.suffix}</span>
                      </p>
                      <p className="mt-2 text-sm text-ink/55 dark:text-paper/50">
                        {s.label}
                      </p>
                    </div>
                  </Tilt>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
