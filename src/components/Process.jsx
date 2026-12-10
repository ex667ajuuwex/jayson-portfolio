import { useRef } from "react";
import { gsap, useGSAP } from "../lib/motion";
import { process } from "../data/resume";
import { SplitText } from "./ui";

const PATH =
  "M0,50 C60,10 120,10 180,50 S300,90 360,50 S480,10 540,50 S660,90 720,50 S840,10 900,50 S980,80 1000,50";

/**
 * "How I work"
 * Desktop: the accent panel grows to full screen (transform only), then the section
 * pins and the steps scroll sideways - ONE ScrollTrigger drives the movement, the
 * path reveal and the progress bar together.
 * Tablet / mobile: a natural vertical list.
 */
export default function Process() {
  const root = useRef(null);
  const wrap = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Panel grows from a rounded card to full-bleed. Only transform changes (GPU),
      // unlike animating clip-path which repaints the whole section every frame.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pr-bg",
          { scaleX: 0.8, scaleY: 0.82 },
          {
            scaleX: 1,
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "top top", scrub: true },
          }
        );

        // simple one-time entrance for the cards
        gsap.from(".pr-card", {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: wrap.current, start: "top 60%" },
        });
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => Math.max(0, track.current.scrollWidth - window.innerWidth);
        const reveal = wrap.current.querySelector(".pr-reveal");
        const revealInner = wrap.current.querySelector(".pr-reveal-inner");
        const setOuter = gsap.quickSetter(reveal, "scaleX");
        const setInner = gsap.quickSetter(revealInner, "scaleX");

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // path "draws" by un-clipping it: outer scales up, inner counter-scales
              const p = Math.max(0.001, self.progress);
              setOuter(p);
              setInner(1 / p);
            },
          },
        });
        tl.to(track.current, { x: () => -distance() }, 0).to(".pr-progress", { scaleX: 1 }, 0);
        setOuter(0.001);
        setInner(1000);
      });
    },
    { scope: root }
  );

  return (
    <section id="process" ref={root} className="relative">
      <div ref={wrap} className="relative overflow-hidden text-on-accent">
        {/* accent panel (scaled, never clip-pathed) */}
        <div className="pr-bg pointer-events-none absolute -inset-[5vw] rounded-[64px] bg-accent will-change-transform">
          <div className="absolute inset-0 rounded-[64px] bg-[radial-gradient(circle_at_25%_35%,rgba(255,255,255,0.28),transparent_50%)]" />
        </div>

        <div className="relative flex min-h-screen flex-col justify-center py-24 lg:h-screen lg:py-0">
          <div
            ref={track}
            className="flex flex-col gap-6 px-5 sm:px-10 lg:w-max lg:flex-row lg:items-center lg:gap-0 lg:will-change-transform"
          >
            {/* intro */}
            <div className="flex flex-col justify-center pb-6 lg:w-[40vw] lg:pr-16 lg:pb-0">
              <p className="font-mono text-[11px] tracking-[0.22em] uppercase">● 06 / How I work</p>
              <h2 className="split-heading perspective mt-6 font-display text-[clamp(2.8rem,6.6vw,7rem)] leading-[0.92] font-extrabold tracking-[-0.05em] [&_.text-accent]:text-ink [&_.text-accent]:[text-shadow:none]">
                <SplitText text="From brief to *live* site" />
              </h2>
              <p className="mt-6 max-w-md text-lg text-on-accent/80">
                A simple, transparent process, so you always know what's happening and what comes next.
              </p>
              <p className="mt-10 hidden font-mono text-xs tracking-[0.2em] uppercase lg:block">Scroll →</p>
            </div>

            {/* steps + path */}
            <div className="pr-row relative grid gap-5 sm:grid-cols-2 lg:flex lg:items-center lg:gap-10 lg:pr-[10vw]">
              {/* faint full path + dark path revealed with a transform (no per-frame SVG repaint) */}
              <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={PATH} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="pr-reveal pointer-events-none absolute inset-0 hidden origin-left overflow-hidden lg:block" aria-hidden="true">
                <div className="pr-reveal-inner h-full w-full origin-left">
                  <svg className="h-full w-full" viewBox="0 0 1000 100" preserveAspectRatio="none">
                    <path d={PATH} fill="none" stroke="#0a0d14" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
              </div>

              {process.map((p, i) => (
                <div key={p.step} className={`relative ${i % 2 ? "lg:translate-y-16" : "lg:-translate-y-16"}`}>
                  <span className="absolute -top-3 left-10 z-10 hidden h-6 w-6 items-center justify-center rounded-full bg-ink lg:flex">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <article className="pr-card relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-7 text-paper shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:p-8 lg:h-[clamp(340px,54vh,520px)] lg:w-[clamp(300px,26vw,440px)] lg:p-9">
                    {/* oversized outlined number - fully inside the card */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 right-5 font-display text-[clamp(5.5rem,8vw,9.5rem)] leading-[0.85] font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(232,235,242,0.22)] select-none"
                    >
                      {p.step}
                    </span>
                    <span className="relative font-mono text-xs tracking-widest text-accent">STEP {p.step}</span>
                    <div className="relative mt-16">
                      <h3 className="font-display text-[clamp(2rem,2.9vw,3rem)] leading-[1.02] font-bold tracking-[-0.03em]">{p.title}</h3>
                      <p className="mt-4 max-w-xs leading-relaxed text-paper/65">{p.text}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute inset-x-10 bottom-10 hidden h-[2px] bg-white/25 lg:block">
          <div className="pr-progress h-full origin-left scale-x-0 bg-ink" />
        </div>
      </div>
    </section>
  );
}
