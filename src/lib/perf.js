// Performance helpers: only run looping animations while they're on screen.
import { ScrollTrigger } from "./motion";

/**
 * Pause GSAP tweens/timelines while `trigger` is off-screen, resume when it's back.
 * Call inside useGSAP so the ScrollTrigger is cleaned up automatically.
 */
export function playWhileVisible(trigger, animations) {
  const list = Array.isArray(animations) ? animations : [animations];
  return ScrollTrigger.create({
    trigger,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => list.forEach((a) => (self.isActive ? a.resume() : a.pause())),
  });
}

/**
 * Pause CSS animations (text shine, rotating border beams) on elements that are
 * off-screen by toggling the `anim-paused` class. Returns a cleanup function.
 */
export function pauseCssAnimationsOffscreen(selector = ".text-gradient, .beam-on, .anim-auto-pause, [class*='loop-']") {
  const els = document.querySelectorAll(selector);
  if (!("IntersectionObserver" in window) || !els.length) return () => {};
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle("anim-paused", !e.isIntersecting)),
    { rootMargin: "100px" }
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
