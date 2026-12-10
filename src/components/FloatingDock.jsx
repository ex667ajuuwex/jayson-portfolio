import { useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/motion";
import { profile } from "../data/resume";

// Floating buttons: "Available - let's talk" (left) and back-to-top with a progress ring (right)
export default function FloatingDock() {
  const root = useRef(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray(".fd-item");
      gsap.set(items, { y: 120, autoAlpha: 0 });
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.8,
        end: "max",
        onToggle: (self) =>
          gsap.to(items, {
            y: self.isActive ? 0 : 120,
            autoAlpha: self.isActive ? 1 : 0,
            duration: 0.7,
            stagger: 0.08,
            ease: self.isActive ? "back.out(1.6)" : "power3.in",
          }),
      });
      gsap.fromTo(
        ".fd-ring",
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } }
      );
    },
    { scope: root }
  );

  return (
    <div ref={root} className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex items-end justify-between px-5 sm:bottom-6 sm:px-6">
      <a
        href="#contact"
        className="fd-item group pointer-events-auto flex items-center gap-3 rounded-full border border-ink/10 bg-paper/85 py-2 pr-2 pl-4 text-sm font-medium shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md dark:border-paper/10 dark:bg-ink-2/85"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span>{profile.availability}</span>
        <span className="grid grid-cols-[0fr] transition-all duration-500 group-hover:grid-cols-[1fr]">
          <span className="overflow-hidden whitespace-nowrap text-accent">, let's talk</span>
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight size={15} />
        </span>
      </a>

      <a
        href="#top"
        aria-label="Back to top"
        className="fd-item group pointer-events-auto relative flex h-14 w-14 items-center justify-center rounded-full border border-ink/10 bg-paper/85 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md dark:border-paper/10 dark:bg-ink-2/85"
      >
        <svg viewBox="0 0 56 56" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="28" cy="28" r="26" fill="none" strokeWidth="2" className="stroke-ink/10 dark:stroke-paper/10" />
          <circle
            className="fd-ring stroke-accent"
            cx="28"
            cy="28"
            r="26"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
          />
        </svg>
        <ArrowUp size={18} className="transition-transform duration-500 group-hover:-translate-y-1" />
      </a>
    </div>
  );
}
