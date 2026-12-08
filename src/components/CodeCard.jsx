import { useMemo, useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { codeCard } from "../data/resume";

// Tiny syntax highlighter for the JS object
const RX = /("(?:[^"\\]|\\.)*")|(\b(?:const|export|default)\b)|(\b[A-Za-z_]+\b)(?=\s*:)|([{}[\](),;:=.→])|(\s+)|([^\s"{}[\](),;:=.]+)/g;
const COLORS = {
  str: "text-[#b45309] dark:text-accent-3",
  kw: "text-accent italic",
  key: "text-ink/85 dark:text-paper/85",
  punc: "text-ink/35 dark:text-paper/35",
  ws: "",
  id: "text-[#c2410c] dark:text-accent-2",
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

  // Typing plays ONCE when the card scrolls into view (instead of being re-driven on
  // every scroll frame). Each frame only reveals the few new characters.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const chars = root.current.querySelectorAll(".cc");
      gsap.set(chars, { opacity: 0 });
      let shown = 0;
      const typed = { n: 0 };
      gsap.to(typed, {
        n: chars.length,
        duration: 2.6,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
        onUpdate: () => {
          const target = Math.floor(typed.n);
          for (let i = shown; i < target; i++) chars[i].style.opacity = "1";
          shown = Math.max(shown, target);
        },
      });
      gsap.from(root.current, {
        rotateX: 18,
        rotateY: -12,
        y: 60,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power4.out",
        transformPerspective: 1200,
        clearProps: "transform",
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="beam beam-on overflow-hidden rounded-3xl border border-ink/10 bg-paper-2/95 shadow-[0_40px_120px_-40px_rgba(255,90,31,0.35)] dark:border-paper/10 dark:bg-ink-2/95"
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
        <code>
          {lines.map((line, li) => (
            <div key={li} className="flex">
              <span className="mr-6 w-5 shrink-0 text-right text-ink/25 select-none dark:text-paper/20">{li + 1}</span>
              <span className="whitespace-pre">
                {line.map((tok, ti) =>
                  [...tok.text].map((c, ci) => (
                    <span key={`${ti}-${ci}`} className={`cc ${COLORS[tok.type]}`}>
                      {c}
                    </span>
                  ))
                )}
                {li === lines.length - 1 && (
                  <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-blink bg-accent" />
                )}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
