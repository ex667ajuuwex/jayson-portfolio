import { useMemo, useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { codeCard } from "../data/resume";

// Tiny syntax highlighter for the JS object
const RX =
  /("(?:[^"\\]|\\.)*")|(\b(?:const|export|default)\b)|(\b[A-Za-z_]+\b)(?=\s*:)|([{}[\](),;:=.→])|(\s+)|([^\s"{}[\](),;:=.]+)/g;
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
    const type = m[1]
      ? "str"
      : m[2]
        ? "kw"
        : m[3]
          ? "key"
          : m[4]
            ? "punc"
            : m[5]
              ? "ws"
              : "id";
    out.push({ text: m[0], type });
  }
  return out;
}

export default function CodeCard() {
  const root = useRef(null);
  const caret = useRef(null);
  const statusDot = useRef(null);
  const statusText = useRef(null);
  const statusPos = useRef(null);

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
      const chars = [...el.querySelectorAll(".cc")];
      const lineEls = [...el.querySelectorAll(".cl")];

      // which line / column each character sits on (for the active line + "Ln, Col" readout)
      const lineOf = [];
      const colOf = [];
      lineEls.forEach((ln, li) => {
        ln.querySelectorAll(".cc").forEach((_, ci) => {
          lineOf.push(li);
          colOf.push(ci + 1);
        });
      });

      let shown = 0;
      let activeLine = -1;

      // put the caret right after the last visible character
      const placeCaret = () => {
        const c = caret.current;
        if (!c || !chars.length) return;
        const ref = chars[Math.max(shown - 1, 0)];
        const left =
          shown === 0 ? ref.offsetLeft : ref.offsetLeft + ref.offsetWidth;
        c.style.transform = `translate(${left}px, ${ref.offsetTop}px)`;
        c.style.height = `${ref.offsetHeight}px`;
      };

      const setActive = (li) => {
        if (li === activeLine) return;
        lineEls[activeLine]?.classList.remove("is-active");
        lineEls[li]?.classList.add("is-active");
        activeLine = li;
      };

      let lastState = "";
      const setStatus = (state) => {
        if (state === lastState) return;
        lastState = state;
        const done = state === "done";
        statusDot.current.className = `h-2 w-2 rounded-full transition-colors duration-500 ${
          done
            ? "bg-[#28c840] shadow-[0_0_10px_#28c840]"
            : state === "typing"
              ? "bg-accent-2 animate-pulse"
              : "bg-ink/25 dark:bg-paper/25"
        }`;
        statusText.current.textContent = done
          ? "Compiled successfully"
          : state === "typing"
            ? "Typing…"
            : "Ready";
      };

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        lineEls[activeLine]?.classList.remove("is-active");
        activeLine = -1;
        el.classList.add("cc-done");
        setStatus("done");
        statusPos.current.textContent = `${lineEls.length} lines · 0 errors`;
        gsap.fromTo(
          statusText.current,
          { y: 8, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out" },
        );
        // quick glow pulse when the "build" finishes
        gsap.fromTo(
          el,
          {
            boxShadow:
              "0 0 0 1px rgba(40,200,64,0.55), 0 40px 120px -40px rgba(255,90,31,0.35)",
          },
          {
            boxShadow:
              "0 0 0 1px rgba(40,200,64,0), 0 40px 120px -40px rgba(255,90,31,0.35)",
            duration: 1.4,
            ease: "power2.out",
            clearProps: "boxShadow",
          },
        );
      };
      const unfinish = () => {
        if (!done) return;
        done = false;
        el.classList.remove("cc-done");
      };

      // keep the caret in the right spot when fonts load or the card resizes
      document.fonts?.ready.then(placeCaret);
      const ro = new ResizeObserver(placeCaret);
      ro.observe(el);

      if (prefersReducedMotion()) {
        shown = chars.length;
        placeCaret();
        finish();
        return () => ro.disconnect();
      }

      gsap.set(chars, { opacity: 0 });
      setStatus("ready");
      placeCaret();

      // caret stays solid while you scroll, starts blinking again once you stop
      let idle;
      const caretBusy = () => {
        caret.current?.classList.remove("animate-blink");
        clearTimeout(idle);
        idle = setTimeout(
          () => caret.current?.classList.add("animate-blink"),
          450,
        );
      };

      // Typing is tied to the scroll: scroll down = type, scroll up = erase.
      // Each update only touches the characters that changed.
      const typed = { n: 0 };
      gsap.to(typed, {
        n: chars.length,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 80%", // starts typing when the card's top is 80% down the screen
          end: "bottom 45%", // fully typed when its bottom reaches 45% of the screen
          scrub: 0.4,
        },
        onUpdate: () => {
          const target = Math.round(typed.n);
          if (target === shown) return;
          if (target > shown) {
            for (let i = shown; i < target; i++) chars[i].style.opacity = "1";
          } else {
            for (let i = target; i < shown; i++) chars[i].style.opacity = "0";
          }
          shown = target;
          caretBusy();
          placeCaret();

          if (shown >= chars.length) return finish();
          unfinish();
          if (shown === 0) {
            setActive(-1);
            setStatus("ready");
            statusPos.current.textContent = "Ln 1, Col 1";
            return;
          }
          setActive(lineOf[shown - 1]);
          setStatus("typing");
          statusPos.current.textContent = `Ln ${lineOf[shown - 1] + 1}, Col ${colOf[shown - 1] + 1}`;
        },
      });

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

      return () => {
        ro.disconnect();
        clearTimeout(idle);
      };
    },
    { scope: root },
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
        <span className="ml-auto font-mono text-[10px] tracking-widest text-ink/40 uppercase dark:text-paper/35">
          JS
        </span>
      </div>

      <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.9] sm:p-7 sm:text-sm">
        <code className="relative block">
          {lines.map((line, li) => (
            <div key={li} className="cl -mx-5 flex px-5 sm:-mx-7 sm:px-7">
              <span className="cl-num mr-6 w-5 shrink-0 text-right text-ink/25 select-none dark:text-paper/20">
                {li + 1}
              </span>
              <span className="whitespace-pre">
                {line.map((tok, ti) =>
                  [...tok.text].map((c, ci) => (
                    <span
                      key={`${ti}-${ci}`}
                      className={`cc ${COLORS[tok.type]}`}
                    >
                      {c}
                    </span>
                  )),
                )}
              </span>
            </div>
          ))}
          {/* caret that follows the typing */}
          <span
            ref={caret}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-[0.55em] animate-blink bg-accent will-change-transform"
          />
        </code>
      </pre>

      {/* editor-style status bar */}
      <div className="flex items-center gap-2.5 border-t border-ink/10 px-5 py-3 font-mono text-[11px] text-ink/50 dark:border-paper/10 dark:text-paper/45">
        <span
          ref={statusDot}
          className="h-2 w-2 rounded-full bg-ink/25 dark:bg-paper/25"
        />
        <span ref={statusText}>Ready</span>
        <span ref={statusPos} className="ml-auto tabular-nums">
          Ln 1, Col 1
        </span>
        <span className="hidden sm:inline">· UTF-8 · JavaScript</span>
      </div>
    </div>
  );
}
