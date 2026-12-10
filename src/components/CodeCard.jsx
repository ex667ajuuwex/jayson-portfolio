import { useMemo, useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { codeCard } from "../data/resume";

// Tiny syntax highlighter for the JS object
const RX = /("(?:[^"\\]|\\.)*")|(\b(?:const|export|default)\b)|(\b[A-Za-z_]+\b)(?=\s*:)|([{}[\](),;:=.→])|(\s+)|([^\s"{}[\](),;:=.]+)/g;
const COLORS = {
  str: "text-[#a3541b] dark:text-accent-3",
  kw: "text-accent italic",
  key: "text-ink/85 dark:text-paper/85",
  punc: "text-ink/35 dark:text-paper/35",
  ws: "",
  id: "text-[#2f44a8] dark:text-accent-2",
};

function tokenize(code) {
  const out = [];
  let m;
  RX.lastIndex = 0;
  while ((m = RX.exec(code))) {
    const type = m[1] ? "str" : m[2] ? "kw" : m[3] ? "key" : m[4] ? "punc" : m[5] ? "ws" : "id";
    out.push({ text: m[0], type });
  }
  return out;
}

export default function CodeCard() {
  const root = useRef(null);
  const caret = useRef(null);

  // split into lines of tokens
  const lines = useMemo(() => {
    const ls = [[]];
    tokenize(codeCard.code).forEach((tok) => {
      const parts = tok.text.split("\n");
      parts.forEach((p, i) => {
        if (i > 0) ls.push([]);
        if (p) ls[ls.length - 1].push({ ...tok, text: p });
      });
    });
    return ls;
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      const chars = el.querySelectorAll(".cc");

      // caret sits after the last character (no typing animation)
      const placeCaret = () => {
        const c = caret.current;
        const last = chars[chars.length - 1];
        if (!c || !last) return;
        c.style.transform = `translate(${last.offsetLeft + last.offsetWidth}px, ${last.offsetTop}px)`;
        c.style.height = `${last.offsetHeight}px`;
      };
      placeCaret();
      document.fonts?.ready.then(placeCaret);
      const ro = new ResizeObserver(placeCaret);
      ro.observe(el);

      // gentle entrance when the card first scrolls into view
      if (!prefersReducedMotion()) {
        gsap.from(el, {
          rotateX: 18,
          rotateY: -12,
          y: 60,
          autoAlpha: 0,
          duration: 1.2,
          ease: "power4.out",
          transformPerspective: 1200,
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      }

      return () => ro.disconnect();
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="cc-done beam beam-on overflow-hidden rounded-3xl border border-ink/10 bg-paper-2/95 shadow-[0_40px_120px_-40px_rgba(var(--accent-rgb),0.35)] dark:border-paper/10 dark:bg-ink-2/95"
    >
      <div className="flex items-center gap-2 border-b border-ink/10 px-5 py-4 dark:border-paper/10">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-4 rounded-md bg-ink/5 px-3 py-1 font-mono text-xs text-ink/60 dark:bg-paper/5 dark:text-paper/60">
          {codeCard.filename}
        </span>
        <span className="ml-auto font-mono text-[10px] tracking-widest text-ink/40 uppercase dark:text-paper/35">JS</span>
      </div>

      <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.9] sm:p-7 sm:text-sm">
        <code className="relative block">
          {lines.map((line, li) => (
            <div key={li} className="cl -mx-5 flex px-5 sm:-mx-7 sm:px-7">
              <span className="cl-num mr-6 w-5 shrink-0 text-right text-ink/25 select-none dark:text-paper/20">{li + 1}</span>
              <span className="whitespace-pre">
                {line.map((tok, ti) =>
                  [...tok.text].map((c, ci) => (
                    <span key={`${ti}-${ci}`} className={`cc ${COLORS[tok.type]}`}>
                      {c}
                    </span>
                  ))
                )}
              </span>
            </div>
          ))}
          {/* blinking caret at the end of the code */}
          <span
            ref={caret}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-[0.55em] animate-blink bg-accent will-change-transform"
          />
        </code>
      </pre>

      {/* editor-style status bar */}
      <div className="flex items-center gap-2.5 border-t border-ink/10 px-5 py-3 font-mono text-[11px] text-ink/50 dark:border-paper/10 dark:text-paper/45">
        <span className="h-2 w-2 rounded-full bg-[#28c840] shadow-[0_0_10px_#28c840]" />
        <span>Compiled successfully</span>
        <span className="ml-auto tabular-nums">{lines.length} lines · 0 errors</span>
        <span className="hidden sm:inline">· UTF-8 · JavaScript</span>
      </div>
    </div>
  );
}
