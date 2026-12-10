import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/motion";
import { faq } from "../data/resume";
import { Heading, SectionLabel, BigNumber } from "./ui";

export default function FAQ() {
  const root = useRef(null);
  const [open, setOpen] = useState(0);
  const { contextSafe } = useGSAP({ scope: root });

  const toggle = contextSafe((i) => {
    const next = open === i ? -1 : i;
    gsap.utils.toArray(".faq-body", root.current).forEach((el, idx) => {
      const opening = idx === next;
      gsap.to(el, {
        height: opening ? "auto" : 0,
        duration: 0.7,
        ease: "power4.inOut",
        onComplete: () => ScrollTrigger.refresh(),
      });
      if (opening) {
        gsap.fromTo(
          el.querySelectorAll(".faq-word"),
          { yPercent: 100, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.012, ease: "power3.out", delay: 0.15 }
        );
      }
    });
    setOpen(next);
  });

  return (
    <section id="faq" ref={root} className="relative py-28 sm:py-40">
      <BigNumber n="08" className="top-6 left-0 sm:left-6" />
      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel index="08" label="FAQ" />
          <Heading text="Questions, *answered*" className="mt-8" />
          <p data-reveal className="mt-6 max-w-sm text-ink/60 dark:text-paper/55">
            Something else on your mind? Send me a message. I'm happy to chat.
          </p>
        </div>

        <div className="border-t border-ink/15 dark:border-paper/15">
          {faq.map((f, i) => (
            <div key={f.q} data-reveal className="group border-b border-ink/15 dark:border-paper/15">
              <button
                onClick={() => toggle(i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 py-7 text-left"
              >
                <span className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  <span
                    className={`font-display text-xl font-semibold tracking-tight transition-colors duration-300 sm:text-2xl ${
                      open === i ? "text-accent" : "group-hover:text-accent"
                    }`}
                  >
                    {f.q}
                  </span>
                </span>
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                    open === i ? "rotate-[135deg] border-accent bg-accent text-on-accent" : "border-ink/20 group-hover:border-accent dark:border-paper/20"
                  }`}
                >
                  <Plus size={18} />
                </span>
              </button>
              <div className="faq-body overflow-hidden" style={{ height: i === 0 ? "auto" : 0 }}>
                <p className="max-w-2xl pb-8 pl-9 text-lg leading-relaxed text-ink/65 dark:text-paper/60">
                  {f.a.split(" ").map((w, wi) => (
                    <span key={wi} className="inline-block overflow-hidden align-bottom">
                      <span className="faq-word inline-block">{w}&nbsp;</span>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
