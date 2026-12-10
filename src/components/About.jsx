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

      // counters + a progress line that fills with the count, then a little "pop" at the end
      gsap.utils.toArray(".ab-count").forEach((el) => {
        const card = el.closest(".ab-stat");
        const bar = card.querySelector(".ab-bar");
        const num = card.querySelector(".ab-num");
        const suffix = card.querySelector(".ab-suffix");
        const end = Number(el.dataset.value);
        const start = end > 1000 ? end - 6 : 0;
        const obj = { v: start };
        el.textContent = start;
        if (suffix)
          gsap.set(suffix, { scale: 0, rotate: -120, display: "inline-block" });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
        tl.to(obj, {
          v: end,
          duration: 2.2,
          ease: "power3.out",
          onUpdate: () => (el.textContent = Math.round(obj.v)),
        })
          .to(bar, { scaleX: 1, duration: 2.2, ease: "power3.out" }, 0)
          .fromTo(
            num,
            { scale: 1.12 },
            {
              scale: 1,
              duration: 0.9,
              ease: "elastic.out(1, 0.45)",
              transformOrigin: "left bottom",
            },
            "-=0.25",
          );
        if (suffix)
          tl.to(
            suffix,
            { scale: 1, rotate: 0, duration: 0.7, ease: "back.out(3)" },
            "<",
          );
        // bar fades to a soft glow once it's full
        tl.to(bar, { opacity: 0.45, duration: 0.8 }, ">-0.2");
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

        <div className="mt-20 grid grid-cols-1 items-start gap-12 lg:mt-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <Tilt className="rounded-3xl" max={4}>
            <CodeCard />
          </Tilt>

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
                    <div className="beam h-full overflow-hidden rounded-3xl border border-ink/10 bg-paper-2/60 p-6 dark:border-paper/10 dark:bg-ink-2">
                      <p className="ab-num inline-block font-display text-5xl font-bold tracking-[-0.05em] sm:text-6xl">
                        <span
                          className="ab-count tabular-nums"
                          data-value={s.value}
                        >
                          {s.value}
                        </span>
                        {s.suffix && (
                          <span className="ab-suffix text-accent">
                            {s.suffix}
                          </span>
                        )}
                      </p>
                      <p className="mt-2 text-sm text-ink/55 dark:text-paper/50">
                        {s.label}
                      </p>
                      <span
                        aria-hidden="true"
                        className="ab-bar pointer-events-none absolute right-6 bottom-0 left-6 h-[2px] rounded-full bg-gradient-to-r from-accent via-accent-2 to-transparent"
                      />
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
