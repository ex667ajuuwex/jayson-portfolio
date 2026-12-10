import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";
import { scramble } from "../lib/scramble";
import { projects } from "../data/resume";
import { Heading, SectionLabel, BigNumber } from "./ui";

const N = projects.length;
const AUTOPLAY = 4.5; // seconds each project stays in front
const pad = (n) => String(n).padStart(2, "0");
const wrap = (i) => ((i % N) + N) % N;

/** Card size and curve for the current screen width. */
function geometry(width) {
  const mobile = width < 640;
  const tablet = width < 1024;
  const cardW = mobile ? Math.min(width * 0.78, 340) : tablet ? width * 0.5 : Math.min(width * 0.36, 560);
  const R = cardW * (mobile ? 2.4 : 1.9); // radius of the (concave) wall the cards sit on
  const step = (cardW * (mobile ? 1.04 : 1.02)) / R; // angle between cards, in radians
  return { cardW, R, step, depth: mobile ? 0.35 : 0.55 };
}

export default function Projects() {
  const root = useRef(null);
  const stage = useRef(null);
  const cards = useRef([]);
  const st = useRef({ pos: 0 }); // fractional index of the card in the middle
  const geo = useRef(geometry(1200));
  const drag = useRef(null);
  const tween = useRef(null);
  const [active, setActive] = useState(0);
  const counter = useRef(null);
  const detail = useRef(null);
  const fills = useRef([]); // progress bar inside each dot
  // autoplay runs only when nothing is stopping it
  const auto = useRef({ tl: null, inView: false, hover: false, dragging: false });
  const restartAuto = useRef(() => {});

  // place every card on the curved wall for the current position
  const render = useCallback(() => {
    const { R, step, depth } = geo.current;
    const pos = st.current.pos;
    cards.current.forEach((el, i) => {
      if (!el) return;
      let o = wrap(i - pos);
      if (o > N / 2) o -= N; // shortest way round, so it loops forever
      const a = o * step;
      const abs = Math.abs(o);
      gsap.set(el, {
        x: Math.sin(a) * R,
        z: (1 - Math.cos(a)) * R * depth,
        rotationY: (-a * 180) / Math.PI,
        autoAlpha: abs > 2.6 ? 0 : 1,
        zIndex: 100 - Math.round(abs * 10),
      });
      el.style.setProperty("--dim", Math.min(abs, 1).toFixed(3));
    });
    const idx = wrap(Math.round(pos));
    setActive((prev) => (prev === idx ? prev : idx));
  }, []);

  const goTo = useCallback(
    (target, { instant = false } = {}) => {
      tween.current?.kill();
      auto.current.tl?.kill();
      if (instant || prefersReducedMotion()) {
        st.current.pos = target;
        render();
        restartAuto.current();
        return;
      }
      const dist = Math.abs(target - st.current.pos);
      tween.current = gsap.to(st.current, {
        pos: target,
        duration: Math.min(1.1, 0.55 + dist * 0.12),
        ease: "power3.out",
        onUpdate: render,
        onComplete: () => restartAuto.current(),
      });
    },
    [render]
  );

  const step = useCallback((dir) => goTo(Math.round(st.current.pos) + dir), [goTo]);

  // jump to a specific project the shortest way round
  const select = useCallback(
    (i) => {
      const cur = Math.round(st.current.pos);
      let diff = wrap(i - cur);
      if (diff > N / 2) diff -= N;
      goTo(cur + diff);
    },
    [goTo]
  );

  // size + resize
  useEffect(() => {
    const measure = () => {
      if (!stage.current) return;
      geo.current = geometry(stage.current.offsetWidth);
      stage.current.style.setProperty("--card-w", `${geo.current.cardW}px`);
      render();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage.current);
    return () => ro.disconnect();
  }, [render]);

  // drag / swipe with a flick
  useEffect(() => {
    const el = stage.current;
    const down = (e) => {
      if (e.button !== 0) return;
      tween.current?.kill();
      auto.current.tl?.pause();
      drag.current = { x: e.clientX, y: e.clientY, start: st.current.pos, last: e.clientX, t: performance.now(), v: 0, moved: false, id: e.pointerId };
    };
    const move = (e) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      if (!d.moved) {
        if (Math.abs(dx) < 6) return;
        if (Math.abs(e.clientY - d.y) > Math.abs(dx)) {
          drag.current = null; // vertical swipe: let the page scroll
          restartAuto.current.resume?.();
          return;
        }
        d.moved = true;
        auto.current.dragging = true;
        el.setPointerCapture?.(d.id);
        el.classList.add("is-dragging");
      }
      const now = performance.now();
      d.v = (e.clientX - d.last) / Math.max(1, now - d.t); // px per ms
      d.last = e.clientX;
      d.t = now;
      st.current.pos = d.start - dx / (geo.current.cardW * 0.9);
      render();
    };
    const up = () => {
      const d = drag.current;
      drag.current = null;
      el.classList.remove("is-dragging");
      auto.current.dragging = false;
      if (!d || !d.moved) {
        if (d) restartAuto.current.resume?.();
        return;
      }
      // a drag must not count as a click on the card under the pointer
      el.classList.add("was-dragged");
      setTimeout(() => el.classList.remove("was-dragged"), 60);
      const flick = -d.v * 2.2; // throw a little further on a fast swipe
      goTo(Math.round(st.current.pos + Math.max(-2, Math.min(2, flick))));
    };
    // trackpads: sideways two-finger scroll moves the carousel
    let wheelTimer;
    const wheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 2) return;
      e.preventDefault();
      tween.current?.kill();
      auto.current.tl?.kill();
      st.current.pos += e.deltaX / (geo.current.cardW * 1.4);
      render();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => goTo(Math.round(st.current.pos)), 140);
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
      clearTimeout(wheelTimer);
    };
  }, [render, goTo]);

  // ---- autoplay ----
  useEffect(() => {
    const a = auto.current;
    const reduced = prefersReducedMotion();
    const canPlay = () => !reduced && a.inView && !a.hover && !a.dragging && !document.hidden;

    // start a fresh countdown on the current project's dot
    const restart = () => {
      a.tl?.kill();
      fills.current.forEach((f) => f && gsap.set(f, { scaleX: 0 }));
      if (reduced) return;
      const fill = fills.current[wrap(Math.round(st.current.pos))];
      a.tl = gsap.fromTo(
        fill,
        { scaleX: 0 },
        { scaleX: 1, duration: AUTOPLAY, ease: "none", paused: !canPlay(), onComplete: () => goTo(Math.round(st.current.pos) + 1) }
      );
    };
    // continue the paused countdown (or start one) if nothing blocks it
    const resume = () => {
      if (!a.tl) return restart();
      if (!canPlay()) return a.tl.pause();
      if (a.tl.progress() < 1) a.tl.resume();
    };
    restart.resume = resume;
    restartAuto.current = restart;

    const io = new IntersectionObserver(([en]) => {
      a.inView = en.isIntersecting;
      resume();
    }, { threshold: 0.35 });
    io.observe(stage.current);

    const enter = (e) => {
      if (e.pointerType !== "mouse") return;
      a.hover = true;
      a.tl?.pause();
    };
    const leave = (e) => {
      if (e.pointerType !== "mouse") return;
      a.hover = false;
      resume();
    };
    const vis = () => resume();
    stage.current.addEventListener("pointerenter", enter);
    stage.current.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", vis);
    restart();

    const el = stage.current;
    return () => {
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", vis);
      a.tl?.kill();
    };
  }, [goTo]);

  // section intro: cards fly in from deep space, then settle onto the wall
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".pj-card-inner", {
        z: -900,
        rotationX: 25,
        autoAlpha: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: { each: 0.06, from: "center" },
        scrollTrigger: { trigger: stage.current, start: "top 80%" },
      });
      gsap.from(".pj-ui", {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: stage.current, start: "top 70%" },
      });
    },
    { scope: root }
  );

  // details panel + counter animate when the active project changes
  useEffect(() => {
    scramble(counter.current, pad(active + 1), { duration: 0.35 });
    if (!detail.current || prefersReducedMotion()) return;
    gsap.fromTo(
      detail.current.querySelectorAll(".pj-anim"),
      { y: 22, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out", stagger: 0.05, overwrite: true }
    );
  }, [active]);

  const onCardClick = (i, e) => {
    if (stage.current.classList.contains("was-dragged")) {
      e.preventDefault();
      return;
    }
    if (i !== active) {
      e.preventDefault();
      select(i);
    }
  };

  const onKey = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const p = projects[active];

  return (
    <section id="projects" ref={root} className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <BigNumber n="03" className="top-6 right-0 sm:right-6" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionLabel index="03" label="Projects" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Heading text="Things I've *built*" className="max-w-4xl" />
          <p data-reveal className="max-w-sm text-ink/60 dark:text-paper/55">
            {N} working demos, mostly React. Swipe or drag through them, and open any of them live.
          </p>
        </div>
      </div>

      {/* 3D carousel */}
      <div
        ref={stage}
        tabIndex={0}
        onKeyDown={onKey}
        data-cursor="Drag"
        aria-roledescription="carousel"
        aria-label="Projects"
        className="pj-stage relative mx-auto mt-10 w-full max-w-[1600px] touch-pan-y select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:mt-14"
        style={{ height: "calc(var(--card-w, 480px) * 0.625 + 70px)", perspective: "calc(var(--card-w, 480px) * 3)" }}
      >
        {projects.map((proj, i) => (
          <a
            key={proj.slug}
            ref={(el) => (cards.current[i] = el)}
            href={proj.demo}
            target="_blank"
            rel="noreferrer"
            draggable={false}
            onClick={(e) => onCardClick(i, e)}
            aria-label={i === active ? `Open ${proj.title} live demo` : `Show ${proj.title}`}
            data-cursor={i === active ? "Open" : "View"}
            className="pj-card absolute top-1/2 left-1/2 block will-change-transform [transform-style:preserve-3d]"
            style={{ width: "var(--card-w, 480px)", marginLeft: "calc(var(--card-w, 480px) / -2)", marginTop: "calc(var(--card-w, 480px) * -0.3125)" }}
          >
            <div
              className={`pj-card-inner relative aspect-[16/10] overflow-hidden rounded-[20px] border bg-ink-2 transition-[box-shadow,border-color] duration-500 sm:rounded-[26px] ${
                i === active
                  ? "border-accent/60 shadow-[0_40px_90px_-30px_rgba(var(--accent-rgb),0.65)]"
                  : "border-ink/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] dark:border-paper/10"
              }`}
            >
              <img
                src={proj.image}
                alt=""
                draggable={false}
                loading={i < 3 || i > N - 3 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              {/* side cards fade back */}
              <div className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: "calc(var(--dim, 1) * 0.55)" }} />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/75 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-paper sm:p-6">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-paper/70 uppercase sm:text-[11px]">
                    {pad(i + 1)} · {proj.type}
                  </p>
                  <p className="mt-1 truncate font-display text-xl font-bold tracking-[-0.03em] sm:text-3xl">{proj.title}</p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-all duration-500 sm:h-12 sm:w-12 ${
                    i === active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                >
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* controls + details */}
      <div className="relative mx-auto mt-8 max-w-[1400px] px-5 sm:mt-10 sm:px-10">
        <div className="pj-ui flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-ink/55 uppercase dark:text-paper/50">
            <span ref={counter} className="inline-block w-[2ch] text-ink dark:text-paper">
              01
            </span>
            <span>/ {pad(N)}</span>
          </div>
          <div className="flex flex-1 items-center justify-center gap-1.5 sm:gap-2" role="tablist" aria-label="Choose a project">
            {projects.map((proj, i) => (
              <button
                key={proj.slug}
                role="tab"
                aria-selected={i === active}
                aria-label={proj.title}
                onClick={() => select(i)}
                className="group flex h-8 items-center"
              >
                <span
                  className={`relative block h-1 overflow-hidden rounded-full transition-all duration-500 ${
                    i === active ? "w-8 bg-ink/20 sm:w-12 dark:bg-paper/20" : "w-2.5 bg-ink/20 group-hover:bg-ink/40 sm:w-4 dark:bg-paper/20 dark:group-hover:bg-paper/40"
                  }`}
                >
                  <span
                    ref={(el) => (fills.current[i] = el)}
                    className="absolute inset-0 origin-left rounded-full bg-accent"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => step(-1)}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent sm:h-12 sm:w-12 dark:border-paper/15"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent sm:h-12 sm:w-12 dark:border-paper/15"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={detail}
          className="pj-ui mt-8 grid gap-6 border-t border-ink/10 pt-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-12 dark:border-paper/10"
          aria-live="polite"
        >
          <div>
            <p className="pj-anim font-mono text-[11px] tracking-[0.22em] text-accent uppercase">{p.type}</p>
            <h3 className="pj-anim mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.95] font-bold tracking-[-0.04em]">{p.title}</h3>
            <p className="pj-anim mt-4 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg dark:text-paper/65">{p.summary}</p>
          </div>
          <div>
            <ul className="space-y-2.5">
              {p.highlights.map((h) => (
                <li key={h} className="pj-anim flex gap-3 text-[15px] leading-relaxed text-ink/70 dark:text-paper/60">
                  <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="pj-anim mt-6 flex flex-wrap items-center gap-2">
              {p.stack.map((t) => (
                <span key={t} className="rounded-full border border-ink/10 px-3 py-1 font-mono text-[11.5px] text-ink/70 dark:border-paper/15 dark:text-paper/65">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="pj-anim mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition-transform duration-300 hover:-translate-y-0.5"
            >
              Open live demo <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
