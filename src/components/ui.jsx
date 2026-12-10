import { Fragment, useEffect, useRef } from "react";
import { gsap } from "../lib/motion";
import { scrambleOnHover } from "../lib/scramble";

/**
 * Splits text into masked words for GSAP reveals (word-level: far fewer animated
 * elements than letter-by-letter, same "rising" look).
 * Wrap a word in *stars* to make it the accent: "What I can *do*"
 */
export function SplitText({ text, accentClass = "font-serif italic font-normal text-accent pr-[0.06em] [text-shadow:0_0_40px_rgba(var(--accent-rgb),0.45)]" }) {
  const words = text.split(" ");
  return words.map((w, i) => {
    const m = w.match(/^\*(.+)\*([.,!?;:]*)$/);
    const em = !!m;
    const clean = em ? m[1] + m[2] : w;
    return (
      <Fragment key={i}>
        <span className="word-mask inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
          <span className={`word-in inline-block ${em ? accentClass : ""}`}>{clean}</span>
        </span>
        {i < words.length - 1 ? " " : ""}
      </Fragment>
    );
  });
}

/** Big section heading - words rise into view on scroll (wired up in App.jsx) */
export function Heading({ text, className = "" }) {
  return (
    <h2
      className={`split-heading perspective font-display text-[clamp(2.7rem,7.2vw,7rem)] leading-[0.92] font-bold tracking-[-0.045em] ${className}`}
    >
      <SplitText text={text} />
    </h2>
  );
}

export function SectionLabel({ index, label, className = "" }) {
  return (
    <div
      data-reveal
      className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-ink/60 uppercase dark:text-paper/50 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_2px_rgba(var(--accent-rgb),0.7)]" />
      <span className="text-accent">{index}</span>
      <span>/</span>
      {label}
    </div>
  );
}

/** Huge outlined section number that drifts on scroll (wired up in App.jsx) */
export function BigNumber({ n, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`big-num pointer-events-none absolute font-display text-[clamp(7rem,20vw,20rem)] leading-none font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(10,13,20,0.13)] select-none dark:[-webkit-text-stroke:1.5px_rgba(232,235,242,0.13)] ${className}`}
    >
      {n}
    </span>
  );
}

/** Element gently follows the mouse while hovered */
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.35)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.35)" });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [strength]);
  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/** Pill button: fill rises on hover + label scrambles */
export function FillButton({ href, children, icon, variant = "solid", className = "", ...rest }) {
  const base =
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full py-2 pr-2 pl-6 text-sm font-semibold tracking-tight transition-colors duration-500";
  const styles =
    variant === "solid"
      ? "bg-accent text-on-accent shadow-[0_10px_40px_-10px_rgba(var(--accent-rgb),0.8)]"
      : "border border-ink/15 bg-paper/75 text-ink dark:border-paper/15 dark:bg-ink-2/75 dark:text-paper";
  const fill = variant === "solid" ? "bg-ink dark:bg-paper" : "bg-accent";
  const hoverText = variant === "solid" ? "group-hover:text-paper dark:group-hover:text-ink" : "group-hover:text-on-accent";
  const iconBg =
    variant === "solid"
      ? "bg-ink text-accent group-hover:bg-accent group-hover:text-on-accent dark:bg-ink"
      : "bg-ink text-paper group-hover:bg-ink dark:bg-paper dark:text-ink dark:group-hover:bg-ink dark:group-hover:text-paper";
  return (
    <a href={href} onMouseEnter={scrambleOnHover} className={`${base} ${styles} ${className}`} {...rest}>
      <span
        className={`absolute inset-0 translate-y-[101%] rounded-full ${fill} transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0`}
      />
      <span data-scramble className={`relative z-10 transition-colors duration-500 ${hoverText}`}>
        {children}
      </span>
      {icon && (
        <span
          className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-500 group-hover:rotate-45 ${iconBg}`}
        >
          {icon}
        </span>
      )}
    </a>
  );
}

/** 3D tilt that follows the mouse, with a moving glare */
export function Tilt({ children, className = "", max = 10 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
    gsap.set(el, { transformPerspective: 900 });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - 0.5) * max * 2);
      rx(-(py - 0.5) * max * 2);
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [max]);
  return (
    <div ref={ref} className={`group/tilt relative ${className}`}>
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        style={{ background: "radial-gradient(400px circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,0.09), transparent 45%)" }}
      />
    </div>
  );
}
