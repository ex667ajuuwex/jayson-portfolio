import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { sphereSkills } from "../data/resume";

/**
 * Interactive 3D sphere of skill tags.
 * Spins on its own, leans toward the mouse, and can be dragged with inertia.
 */
export default function SkillSphere() {
  const wrap = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    const tags = [...el.querySelectorAll(".sp-tag")];
    const n = tags.length;
    let R = 200;

    // Fibonacci sphere points
    const pts = tags.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
    });

    const resize = () => {
      R = Math.min(el.clientWidth, el.clientHeight) * 0.4;
    };
    resize();
    window.addEventListener("resize", resize);

    let ax = 0.0025; // spin speed around x
    let ay = 0.004; // spin speed around y
    const base = { ax: 0.0012, ay: 0.0035 };
    let rotX = 0, rotY = 0;
    let dragging = false, lastX = 0, lastY = 0;
    let visible = true;

    // last written values per tag - we only touch the DOM when something changes
    const lastZ = new Int16Array(n).fill(-1);
    const lastBand = new Int8Array(n).fill(-1);

    const render = () => {
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      for (let i = 0; i < n; i++) {
        const p = pts[i];
        // rotate around Y then X
        const x = p.x * cy + p.z * sy;
        let z = -p.x * sy + p.z * cy;
        const y = p.y * cx - z * sx;
        z = p.y * sx + z * cx;
        const depth = (z + 1) / 2; // 0 back → 1 front
        const scale = 0.55 + depth * 0.7;
        const st = tags[i].style;
        // transform + opacity are GPU-only (no layout, no repaint)
        st.transform = `translate3d(${(x * R).toFixed(1)}px, ${(y * R).toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        st.opacity = (0.18 + depth * 0.82).toFixed(2);
        // stacking order: only rewrite when it actually changes
        const zi = Math.round(depth * 30);
        if (zi !== lastZ[i]) {
          lastZ[i] = zi;
          st.zIndex = zi;
        }
        // 0 = back (soft blur), 1 = middle, 2 = front (highlighted) - class swaps only on band change
        const band = depth < 0.3 ? 0 : depth > 0.82 ? 2 : 1;
        if (band !== lastBand[i]) {
          lastBand[i] = band;
          tags[i].classList.toggle("sp-back", band === 0);
          tags[i].classList.toggle("sp-front", band === 2);
        }
      }
    };

    // touch devices: update every other frame with a doubled step (same speed, half the work)
    const skip = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    let frame = 0;
    const tick = () => {
      if (!visible || document.hidden) return;
      if (skip && frame++ % 2) return;
      const step = skip ? 2 : 1;
      if (!dragging) {
        ax += (base.ax - ax) * 0.02;
        ay += (base.ay - ay) * 0.02;
      }
      rotX += ax * step;
      rotY += ay * step;
      render();
    };

    const reduce = prefersReducedMotion();
    if (reduce) render();
    else gsap.ticker.add(tick);

    // mouse leans the spin
    const onMove = (e) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        ay = dx * 0.004;
        ax = -dy * 0.004;
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      base.ay = 0.0035 + px * 0.012;
      base.ax = 0.0012 - py * 0.012;
    };
    const onLeave = () => {
      base.ax = 0.0012;
      base.ay = 0.0035;
    };
    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture?.(e.pointerId);
    };
    const onUp = () => (dragging = false);

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", resize);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrap}
      data-cursor="Drag"
      className="relative aspect-square w-full touch-none select-none"
    >
      {/* glow core + rings */}
      <div className="pointer-events-none absolute inset-[22%] rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.35),rgba(var(--accent-rgb),0.05)_55%,transparent_70%)] blur-xl" />
      <div className="sp-ring loop-spin-60 pointer-events-none absolute inset-[9%] rounded-full border border-dashed border-ink/15 dark:border-paper/10" />
      <div className="sp-ring2 loop-spin-90 pointer-events-none absolute inset-[2%] rounded-full border border-ink/10 dark:border-paper/[0.06]" />
      <div className="absolute top-1/2 left-1/2">
        {sphereSkills.map((s) => (
          <span
            key={s}
            className="sp-tag absolute top-0 left-0 rounded-full border border-ink/10 bg-paper/95 px-3.5 py-1.5 font-mono text-[13px] whitespace-nowrap text-ink/80 transition-[color,border-color,box-shadow] duration-300 will-change-transform dark:border-paper/10 dark:bg-ink-2/95 dark:text-paper/80 [&.sp-back]:blur-[1.5px] [&.sp-front]:border-accent/60 [&.sp-front]:text-accent [&.sp-front]:shadow-[0_0_24px_-4px_rgba(var(--accent-rgb),0.7)]"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
