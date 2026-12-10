import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/motion";

/**
 * Flowing "silk ribbon" made of many thin lines, drawn on a <canvas>.
 * Lines twist, pinch and spread over time and bend toward the mouse.
 *
 * Performance notes:
 * - All the expensive sin/cos/exp work is computed ONCE per column per frame
 *   and shared by every line (lines only differ by an offset).
 * - Resolution is capped, the gradient is cached, and drawing stops when the
 *   canvas is off-screen or the tab is hidden.
 */
export default function Ribbon({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    const reduce = prefersReducedMotion();
    const small = window.innerWidth < 768;

    const LINES = small ? 40 : 72;
    const STEPS = small ? 48 : 90;
    const DPR_CAP = small ? 1.25 : 1.5;

    let w = 0, h = 0, raf = 0, visible = true;
    let t = Math.random() * 100;
    let dark = document.documentElement.classList.contains("dark");
    let grad = null;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, power: 0, target: 0 };

    // per-column buffers (reused every frame - no garbage)
    const xs = new Float32Array(STEPS + 1);
    const base = new Float32Array(STEPS + 1);
    const twist = new Float32Array(STEPS + 1);
    const dS = new Float32Array(STEPS + 1);
    const dC = new Float32Array(STEPS + 1);
    const pull = new Float32Array(STEPS + 1);

    // per-line constants
    const lineK = new Float32Array(LINES);
    const lineSin = new Float32Array(LINES);
    const lineCos = new Float32Array(LINES);
    const lineAlpha = new Float32Array(LINES);
    for (let i = 0; i < LINES; i++) {
      const k = i / (LINES - 1) - 0.5;
      lineK[i] = k;
      lineSin[i] = Math.sin(i * 0.12);
      lineCos[i] = Math.cos(i * 0.12);
      lineAlpha[i] = 1 - Math.abs(k) * 2;
    }

    const buildGradient = () => {
      grad = ctx.createLinearGradient(0, 0, w, 0);
      const cs = getComputedStyle(document.documentElement);
      const a = cs.getPropertyValue("--accent-rgb").trim() || "76,110,245";
      const b = cs.getPropertyValue("--accent-2-rgb").trim() || a;
      if (dark) {
        grad.addColorStop(0, `rgba(${a},0.12)`);
        grad.addColorStop(0.25, `rgba(${a},0.9)`);
        grad.addColorStop(0.5, `rgba(${b},0.9)`);
        grad.addColorStop(0.75, `rgba(${a},0.9)`);
        grad.addColorStop(1, `rgba(${a},0.12)`);
      } else {
        grad.addColorStop(0, `rgba(${a},0.1)`);
        grad.addColorStop(0.3, `rgba(${a},0.85)`);
        grad.addColorStop(0.6, `rgba(${b},0.85)`);
        grad.addColorStop(1, `rgba(${a},0.1)`);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (let s = 0; s <= STEPS; s++) xs[s] = (s / STEPS) * (w + 200) - 100;
      buildGradient();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
      ctx.strokeStyle = grad;

      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      mouse.power += (mouse.target - mouse.power) * 0.05;

      const baseY = h * 0.6;
      const amp = h * 0.18;
      const spread = h * 0.34;
      const usePull = mouse.power > 0.01;
      const inv2s2 = 1 / (2 * 170 * 170);

      // shared column math
      for (let s = 0; s <= STEPS; s++) {
        const nx = xs[s] / w;
        base[s] = baseY + Math.sin(nx * 3.1 + t * 0.55) * amp * 0.9 + Math.sin(nx * 6.3 - t * 0.35 + 1.3) * amp * 0.35;
        twist[s] = (Math.cos(nx * 4.2 + t * 0.42) + Math.sin(nx * 1.7 - t * 0.2) * 0.6) * spread;
        const a = nx * 9 + t * 0.9;
        dS[s] = Math.sin(a) * 3;
        dC[s] = Math.cos(a) * 3;
        if (usePull) {
          const dx = xs[s] - mouse.x;
          pull[s] = Math.exp(-dx * dx * inv2s2) * 0.55 * mouse.power;
        }
      }

      const aBase = dark ? 0.08 : 0.08;
      const aMid = dark ? 0.3 : 0.28;
      for (let i = 0; i < LINES; i++) {
        const k = lineK[i], si = lineSin[i], ci = lineCos[i];
        ctx.globalAlpha = aBase + lineAlpha[i] * aMid;
        ctx.lineWidth = i % 9 === 0 ? 1.2 : 0.6;
        ctx.beginPath();
        for (let s = 0; s <= STEPS; s++) {
          // sin(a + i*0.12) expanded so no trig is needed per point
          let y = base[s] + k * twist[s] + dS[s] * ci + dC[s] * si;
          if (usePull) y += (mouse.y - y) * pull[s];
          if (s === 0) ctx.moveTo(xs[s], y);
          else ctx.lineTo(xs[s], y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    // phones: draw every other frame (≈30fps) with a double time step - same speed, half the work
    const skip = small || window.matchMedia("(pointer: coarse)").matches;
    let frame = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (skip && frame++ % 2) return;
      t += skip ? 0.016 : 0.008;
      draw();
    };

    const onMove = (e) => {
      if (!visible) return;
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
      mouse.target = e.clientY > r.top && e.clientY < r.bottom ? 1 : 0;
      if (mouse.x < -1000) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
    };
    const onLeave = () => (mouse.target = 0);

    resize();
    let resizeId;
    const onResize = () => {
      clearTimeout(resizeId);
      resizeId = setTimeout(() => {
        resize();
        if (reduce) draw();
      }, 150);
    };
    window.addEventListener("resize", onResize);

    if (reduce) {
      draw();
    } else {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);
      raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    // theme change → rebuild the cached gradient
    const mo = new MutationObserver(() => {
      const d = document.documentElement.classList.contains("dark");
      if (d !== dark) {
        dark = d;
        buildGradient();
        if (reduce) draw();
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={`h-full w-full ${className}`} />;
}
