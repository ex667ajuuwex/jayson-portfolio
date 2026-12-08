// "Decoding" text effect: characters resolve from left to right.
//
// Layout-safe: while scrambling, the element's size is locked and overflow is
// clipped, and each random glyph is picked from the same family as the real
// character (lowercase → lowercase, UPPER → UPPER, digit → digit), so the text
// never jumps width, wraps, or pushes neighbours around.
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGIT = "0123456789";

const glyphFor = (ch) => {
  if (!ch || ch === " ") return ch;
  if (/[a-z]/.test(ch)) return LOWER[(Math.random() * 26) | 0];
  if (/[A-Z]/.test(ch)) return UPPER[(Math.random() * 26) | 0];
  if (/[0-9]/.test(ch)) return DIGIT[(Math.random() * 10) | 0];
  return ch; // keep punctuation & symbols as-is
};

const running = new WeakMap();

export function scramble(el, finalText, { duration = 0.6, lock = true } = {}) {
  if (!el) return () => {};
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = finalText;
    return () => {};
  }

  running.get(el)?.(); // stop a previous run on this element

  // lock the current box so nothing reflows while letters change
  const prev = {};
  if (lock) {
    const r = el.getBoundingClientRect();
    prev.width = el.style.width;
    prev.height = el.style.height;
    prev.ws = el.style.whiteSpace;
    prev.clip = el.style.clipPath;
    prev.display = el.style.display;
    // inline elements ignore width - make them inline-block (baseline stays put)
    if (getComputedStyle(el).display === "inline") el.style.display = "inline-block";
    el.style.width = `${r.width}px`;
    el.style.height = `${r.height}px`;
    el.style.whiteSpace = "nowrap";
    // clip-path clips without moving the text baseline (overflow:hidden would)
    el.style.clipPath = "inset(0 -1px)";
  }

  const chars = [...finalText];
  const frames = Math.max(8, Math.round(duration * 60));
  // each character resolves a little after the one before it
  const resolveAt = chars.map((_, i) => Math.round((i / chars.length) * frames * 0.7 + Math.random() * frames * 0.3));
  let frame = 0;
  let raf = 0;

  const finish = () => {
    cancelAnimationFrame(raf);
    el.textContent = finalText;
    if (lock) {
      el.style.width = prev.width;
      el.style.height = prev.height;
      el.style.whiteSpace = prev.ws;
      el.style.clipPath = prev.clip;
      el.style.display = prev.display;
    }
    running.delete(el);
  };

  const tick = () => {
    let out = "";
    for (let i = 0; i < chars.length; i++) {
      out += frame >= resolveAt[i] ? chars[i] : frame % 3 === 0 || frame < 2 ? glyphFor(chars[i]) : el.textContent[i] || chars[i];
    }
    el.textContent = out;
    if (frame++ < frames) raf = requestAnimationFrame(tick);
    else finish();
  };

  running.set(el, finish);
  tick();
  return finish;
}

// React helper: scramble a link's text on hover
export function scrambleOnHover(e) {
  const el = e.currentTarget.querySelector("[data-scramble]") || e.currentTarget;
  const text = el.dataset.text || el.textContent;
  el.dataset.text = text;
  scramble(el, text, { duration: 0.45 });
}
