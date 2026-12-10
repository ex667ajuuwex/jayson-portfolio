import { useRef } from "react";
import { gsap, useGSAP } from "../lib/motion";
import { scramble } from "../lib/scramble";
import { whyMe } from "../data/resume";
import { Heading, SectionLabel, BigNumber } from "./ui";

export default function WhyMe() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.utils.toArray(".why-row").forEach((row) => {
        gsap.from(row.querySelectorAll(".why-anim"), {
          yPercent: 110,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: { trigger: row, start: "top 90%" },
        });
      });
    },
    { scope: root }
  );

  const onEnter = (e, title) => {
    const el = e.currentTarget.querySelector(".why-title");
    scramble(el, title, { duration: 0.6 });
  };

  return (
    <section ref={root} className="relative py-28 sm:py-40">
      <BigNumber n="07" className="top-6 right-0 sm:right-6" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionLabel index="07" label="Why hire me" />
        <Heading text="Why teams *pick* me" className="mt-8" />

        <div className="mt-16 border-t border-ink/15 dark:border-paper/15">
          {whyMe.map((w, i) => (
            <div
              key={w.title}
              onMouseEnter={(e) => onEnter(e, w.title)}
              className="why-row group relative overflow-hidden border-b border-ink/15 dark:border-paper/15"
            >
              <span className="absolute inset-0 translate-y-[102%] bg-accent transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
              <div className="relative grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 px-2 py-8 transition-colors duration-500 group-hover:text-on-accent sm:grid-cols-[64px_minmax(0,1fr)] sm:px-6 sm:py-10 lg:grid-cols-[72px_minmax(0,1fr)_minmax(0,0.62fr)] lg:gap-x-6">
                <span className="overflow-hidden">
                  <span className="why-anim block font-mono text-sm text-accent transition-colors duration-500 group-hover:text-on-accent">
                    0{i + 1}
                  </span>
                </span>
                <span className="overflow-hidden">
                  <span className="why-anim block">
                    <span className="why-title inline-block font-display text-[clamp(1.7rem,4.2vw,4.4rem)] leading-[1.05] font-bold tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-3 lg:whitespace-nowrap">
                      {w.title}
                    </span>
                  </span>
                </span>
                <span className="col-start-2 overflow-hidden lg:col-start-3 lg:justify-self-end">
                  <span className="why-anim block max-w-md text-ink/65 transition-colors duration-500 group-hover:text-on-accent dark:text-paper/60">
                    {w.text}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
