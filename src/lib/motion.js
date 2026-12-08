// Shared GSAP + Lenis setup.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);
// Don't recalculate everything when the mobile address bar shows/hides
ScrollTrigger.config({ ignoreMobileResize: true });

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis = null;

let linksBound = false;

// Make every in-page link (#about, #top …) glide instead of jumping.
// Bound even when smooth scrolling is off (e.g. "reduce motion" is on in the OS settings).
function bindAnchorLinks() {
  if (linksBound) return;
  linksBound = true;
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (id.length < 2 && id !== "#") return;
    e.preventDefault();
    scrollToTarget(id === "#" || id === "#top" ? 0 : id);
  });
}

export function initSmoothScroll() {
  bindAnchorLinks();
  if (lenis || prefersReducedMotion()) return lenis;

  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis && lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

export function scrollToTarget(target) {
  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    return;
  }
  // No Lenis: animate the native scroll with GSAP so it still glides
  const el = typeof target === "string" ? document.querySelector(target) : null;
  const y = el
    ? el.getBoundingClientRect().top + window.scrollY
    : typeof target === "number"
      ? target
      : 0;
  const pos = { y: window.scrollY };
  gsap.killTweensOf(pos);
  gsap.to(pos, {
    y,
    duration: 1.1,
    ease: "power3.inOut",
    onUpdate: () => window.scrollTo(0, pos.y),
  });
}

export const getLenis = () => lenis;

// ---- Keep the scroll position on refresh ----
// The browser tries to restore it before the page has finished building (pinned sections,
// preloader), so we save it ourselves and put it back once everything is laid out.
const SCROLL_KEY = "jr-scroll";

export function rememberScrollOnLeave() {
  window.addEventListener("pagehide", () => {
    try {
      sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)));
    } catch (e) {}
  });
}

export function restoreSavedScroll() {
  const nav = performance.getEntriesByType?.("navigation")[0];
  if (!nav || (nav.type !== "reload" && nav.type !== "back_forward")) return;
  let y = 0;
  try {
    y = Number(sessionStorage.getItem(SCROLL_KEY)) || 0;
  } catch (e) {}
  if (y <= 0 || Math.abs(window.scrollY - y) < 5) return;
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
}

export { gsap, ScrollTrigger, useGSAP };
