import { useEffect, useRef } from "react";
import { gsap } from "../lib/motion";

// Custom cursor: dot + lagging ring + soft glow trail.
// Links/buttons grow the ring; elements with data-cursor="Text" show a label.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const glow = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    const els = [dot.current, ring.current, glow.current];
    gsap.set(els, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const q = (el, d) => [gsap.quickTo(el, "x", { duration: d, ease: "power3" }), gsap.quickTo(el, "y", { duration: d, ease: "power3" })];
    const [dx, dy] = q(dot.current, 0.1);
    const [rx, ry] = q(ring.current, 0.45);
    const [gx, gy] = q(glow.current, 1.1);

    let current = null;
    let shown = false;

    const move = (e) => {
      if (!shown) {
        gsap.to(els, { autoAlpha: 1, duration: 0.3 });
        shown = true;
      }
      dx(e.clientX); dy(e.clientY);
      rx(e.clientX); ry(e.clientY);
      gx(e.clientX); gy(e.clientY);
    };

    const css = () => getComputedStyle(document.documentElement);
    const accent = () => css().getPropertyValue("--color-accent").trim();
    const accentRgb = () => css().getPropertyValue("--accent-rgb").trim();

    const setState = (t) => {
      const text = t?.dataset?.cursor;
      if (text) {
        label.current.textContent = text;
        gsap.to(ring.current, { width: 100, height: 100, backgroundColor: accent(), borderColor: accent(), duration: 0.45, ease: "power3" });
        gsap.to(label.current, { autoAlpha: 1, scale: 1, duration: 0.3 });
        gsap.to(dot.current, { scale: 0, duration: 0.2 });
      } else if (t) {
        gsap.to(ring.current, { width: 60, height: 60, backgroundColor: `rgba(${accentRgb()},0.1)`, borderColor: accent(), duration: 0.45, ease: "power3" });
        gsap.to(label.current, { autoAlpha: 0, scale: 0.6, duration: 0.2 });
        gsap.to(dot.current, { scale: 0, duration: 0.2 });
      } else {
        gsap.to(ring.current, { width: 34, height: 34, backgroundColor: "rgba(0,0,0,0)", borderColor: "currentColor", duration: 0.45, ease: "power3" });
        gsap.to(label.current, { autoAlpha: 0, scale: 0.6, duration: 0.2 });
        gsap.to(dot.current, { scale: 1, duration: 0.2 });
      }
    };

    const over = (e) => {
      const t = e.target.closest("a, button, [data-cursor]");
      if (t === current) return;
      current = t;
      setState(t);
    };

    const leave = () => {
      gsap.to(els, { autoAlpha: 0, duration: 0.3 });
      shown = false;
    };
    const down = () => gsap.to(ring.current, { scale: 0.75, duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.4, ease: "back.out(3)" });

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  return (
    <>
      <div
        ref={glow}
        className="pointer-events-none fixed top-0 left-0 z-[1] hidden h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.10),transparent_65%)] [@media(pointer:fine)]:block"
      />
      <div
        ref={ring}
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden h-[34px] w-[34px] items-center justify-center rounded-full border border-current text-ink/50 [@media(pointer:fine)]:flex dark:text-paper/50"
      >
        <span
          ref={label}
          className="invisible scale-50 font-mono text-[11px] font-bold tracking-wider text-on-accent uppercase opacity-0"
        />
      </div>
      <div
        ref={dot}
        className="pointer-events-none fixed top-0 left-0 z-[91] hidden h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(var(--accent-rgb),0.8)] [@media(pointer:fine)]:block"
      />
    </>
  );
}
