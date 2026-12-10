import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, ArrowUp } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { scrambleOnHover } from "../lib/scramble";
import { profile } from "../data/resume";
import { Magnetic } from "./ui";
import LocalTime from "./LocalTime";
import { ResumeButton } from "./Resume";
import ContactModal from "./ContactModal";

const LINES = ["Let's build", "something", "great."];

export default function Contact() {
  const root = useRef(null);
  const headRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const closeContact = useCallback(() => setContactOpen(false), []);

  useGSAP(
    () => {
      gsap.from(".ct-ball", {
        scale: 0,
        rotate: -180,
        duration: 1.6,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: { trigger: ".ct-ball", start: "top 92%" },
      });

      gsap.from(".ct-info", {
        y: 40,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: { trigger: ".ct-infos", start: "top 92%" },
      });

      // footer name: chars rise + a light sweep
      gsap.from(".ft-char", {
        yPercent: 110,
        rotate: 10,
        duration: 1.3,
        stagger: 0.04,
        ease: "power4.out",
        scrollTrigger: { trigger: ".ft-name", start: "top 98%" },
      });

    },
    { scope: root }
  );

  // Letters thicken + glow when the mouse gets close (variable font weight)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const head = headRef.current;
    const chars = [...head.querySelectorAll(".px-char")];
    let rects = [];
    const measure = () => (rects = chars.map((c) => c.getBoundingClientRect()));
    // at most once per frame, and only write a letter's style when its weight step changes
    const lastW = new Array(chars.length).fill(300);
    let raf = 0, mx = 0, my = 0;
    const apply = () => {
      raf = 0;
      if (!rects.length) measure();
      chars.forEach((c, i) => {
        const r = rects[i];
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / 260);
        const wght = 300 + Math.round((k * 500) / 50) * 50;
        if (wght === lastW[i]) return;
        lastW[i] = wght;
        c.style.fontVariationSettings = wght === 300 ? "" : `"wght" ${wght}`;
        c.style.color = k > 0.35 ? "var(--color-accent)" : "";
      });
    };
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const reset = () => {
      lastW.fill(300);
      chars.forEach((c) => {
        c.style.fontVariationSettings = "";
        c.style.color = "";
      });
      rects = [];
    };
    head.addEventListener("mouseenter", measure);
    head.addEventListener("mousemove", move);
    head.addEventListener("mouseleave", reset);
    const invalidate = () => (rects = []);
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate);
    return () => {
      cancelAnimationFrame(raf);
      head.removeEventListener("mouseenter", measure);
      head.removeEventListener("mousemove", move);
      head.removeEventListener("mouseleave", reset);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {}
  };

  const socials = Object.entries(profile.socials).filter(([, url]) => url);
  const band = ["Available for work", "On-site · Hybrid · Remote", "Botolan, Zambales, PH", "Let's build together"];

  return (
    <footer id="contact" ref={root} className="relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.16),transparent_60%)]" />

      {/* moving band */}
      <div className="relative -rotate-1 overflow-hidden bg-accent py-4 text-on-accent">
        <div className="ct-band-row loop-band flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {[...band, ...band].map((b, i) => (
                <span key={i} className="flex items-center font-display text-2xl font-bold tracking-tight uppercase sm:text-3xl">
                  <span className="px-8">{b}</span>
                  <span className="text-xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 pt-28 sm:px-10 sm:pt-36">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-paper/50 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_2px_rgba(var(--accent-rgb),0.7)]" />
          <span className="text-accent">10</span> / Contact
        </div>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          <h2
            ref={headRef}
            className="split-heading perspective font-display text-[clamp(3.4rem,10vw,10.5rem)] leading-[0.86] tracking-[-0.05em]"
            style={{ fontVariationSettings: '"wght" 300' }}
          >
            {LINES.map((line, li) => (
              <span key={li} className={`block ${li === 2 ? "text-accent" : ""}`}>
                {line.split(" ").map((w, wi, arr) => (
                  <span key={wi} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
                    {[...w].map((c, ci) => (
                      <span
                        key={ci}
                        className="char px-char transition-[font-variation-settings,color] duration-300"
                      >
                        {c}
                      </span>
                    ))}
                    {wi < arr.length - 1 && <span className="char">&nbsp;</span>}
                  </span>
                ))}
              </span>
            ))}
          </h2>

          <Magnetic strength={0.45} className="justify-self-start lg:justify-self-end">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              data-cursor="Say hi"
              className="ct-ball group relative flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-on-accent shadow-[0_0_80px_-10px_rgba(var(--accent-rgb),0.8)] sm:h-60 sm:w-60"
              aria-label="Get in touch"
              aria-haspopup="dialog"
            >
              <svg viewBox="0 0 200 200" className="ct-ball-text loop-spin-14 absolute inset-0 h-full w-full p-3">
                <defs>
                  <path id="circlePath" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text className="fill-current font-mono text-[12.5px] font-bold tracking-[0.3em] uppercase">
                  <textPath href="#circlePath">Say hello • Get in touch • Say hello • Get in touch •</textPath>
                </text>
              </svg>
              <span className="absolute inset-[28%] rounded-full bg-ink transition-transform duration-500 group-hover:scale-110" />
              <ArrowUpRight size={40} className="relative text-accent transition-transform duration-500 group-hover:rotate-45" />
            </button>
          </Magnetic>
        </div>

        <div className="ct-infos mt-20 grid gap-px overflow-hidden rounded-3xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="ct-info bg-ink p-7">
            <p className="font-mono text-[10px] tracking-[0.2em] text-paper/40 uppercase">Email</p>
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="text-left text-lg font-medium break-all transition-colors hover:text-accent"
              >
                {profile.email}
              </button>
              <button
                onClick={copy}
                aria-label="Copy email"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-paper/20 transition hover:border-accent hover:text-accent"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>
            <p className={`mt-1 font-mono text-[11px] text-accent transition-opacity ${copied ? "opacity-100" : "opacity-0"}`}>Copied!</p>
          </div>
          <div className="ct-info bg-ink p-7">
            <p className="font-mono text-[10px] tracking-[0.2em] text-paper/40 uppercase">Phone</p>
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="mt-3 block text-lg font-medium transition-colors hover:text-accent">
              {profile.phone}
            </a>
          </div>
          <div className="ct-info bg-ink p-7">
            <p className="font-mono text-[10px] tracking-[0.2em] text-paper/40 uppercase">Based in</p>
            <p className="mt-3 text-lg font-medium">{profile.location}</p>
          </div>
          <div className="ct-info bg-ink p-7">
            <p className="font-mono text-[10px] tracking-[0.2em] text-paper/40 uppercase">Local time</p>
            <p className="mt-3 text-lg font-medium">
              <LocalTime /> <span className="text-paper/40">UTC+8</span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {profile.resumeUrl && <ResumeButton size="sm" />}
          {socials.map(([name, url]) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={scrambleOnHover}
              className="rounded-full border border-paper/20 px-5 py-2.5 text-sm capitalize transition hover:border-accent hover:text-accent"
            >
              <span data-scramble>{name}</span> ↗
            </a>
          ))}
        </div>
      </div>

      {/* giant name */}
      <div className="ft-name relative mt-24 overflow-hidden px-3 select-none" aria-hidden="true">
        <p className="text-center font-display text-[15vw] leading-[0.8] font-extrabold tracking-[-0.065em] whitespace-nowrap uppercase">
          {[...profile.name].map((c, i) => (
            <span key={i} className={`ft-char inline-block ${i > profile.firstName.length ? "text-gradient" : ""}`}>
              {c === " " ? " " : c}
            </span>
          ))}
        </p>
      </div>

      <div className="relative mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-paper/10 px-5 py-6 font-mono text-[11px] tracking-wider text-paper/50 uppercase sm:px-10">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="hidden sm:inline">Built with React · Tailwind · GSAP · Lenis</span>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
          Back to top <ArrowUp size={13} />
        </a>
      </div>
      <ContactModal open={contactOpen} onClose={closeContact} />
    </footer>
  );
}
