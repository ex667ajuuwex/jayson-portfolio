import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Moon, Sun, ArrowUpRight, Download } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger, getLenis } from "../lib/motion";
import { scrambleOnHover } from "../lib/scramble";
import { profile } from "../data/resume";
import LocalTime from "./LocalTime";
import { useResumeDownload } from "../lib/resume";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#expertise", label: "Expertise" },
  { href: "#services", label: "Services" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar({ ready }) {
  const root = useRef(null);
  const menu = useRef(null);
  const pill = useRef(null);
  const menuTl = useRef(null);
  const wasOpen = useRef(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(-1);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const resume = useResumeDownload();

  useGSAP(
    () => {
      ScrollTrigger.create({
        start: 80,
        end: "max",
        onToggle: (self) => setScrolled(self.isActive),
      });

      // which section is in view → move the highlight pill
      links.forEach((l, i) => {
        const target = document.querySelector(l.href);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: "top 50%",
          end: "bottom 50%",
          refreshPriority: -1, // refresh after pinned sections so positions are right
          onToggle: (self) => self.isActive && setActive(i),
          onLeaveBack: () => i === 0 && setActive(-1),
        });
      });

      menuTl.current = gsap
        .timeline({ paused: true })
        .to(menu.current, { clipPath: "circle(150% at 100% 0%)", duration: 0.9, ease: "power4.inOut" })
        .from(menu.current.querySelectorAll(".m-link"), { yPercent: 110, rotate: 4, duration: 0.7, stagger: 0.06, ease: "power4.out" }, "-=0.4")
        .from(menu.current.querySelectorAll(".m-foot"), { autoAlpha: 0, y: 10, duration: 0.4 }, "-=0.4");
    },
    { scope: root }
  );

  // slide the highlight to the active link
  useEffect(() => {
    const el = root.current?.querySelectorAll(".nav-link")[active];
    if (!pill.current) return;
    if (!el) {
      gsap.to(pill.current, { autoAlpha: 0, duration: 0.3 });
      return;
    }
    gsap.to(pill.current, {
      autoAlpha: 1,
      x: el.offsetLeft,
      width: el.offsetWidth,
      duration: 0.6,
      ease: "power4.out",
    });
  }, [active, scrolled]);

  useEffect(() => {
    if (ready)
      gsap.fromTo(
        root.current,
        { y: -60, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1.1, ease: "power4.out", delay: 0.6 }
      );
  }, [ready]);

  useEffect(() => {
    if (!menuTl.current) return;
    const lenis = getLenis();
    if (open) {
      wasOpen.current = true;
      menuTl.current.timeScale(1).play();
      lenis?.stop();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      menuTl.current.timeScale(1.6).reverse();
      lenis?.start();
    }
  }, [open]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch (e) {}
  };

  return (
    <header ref={root} className="invisible fixed inset-x-0 top-0 z-50">
      <div
        className={`relative z-[61] mx-auto transition-all duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${
          scrolled ? "mt-3 max-w-[1100px] px-3" : "mt-0 max-w-[1600px] px-0"
        }`}
      >
        <nav
          className={`flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${
            scrolled
              ? "h-16 rounded-full border border-ink/10 bg-paper/85 px-3 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md dark:border-paper/10 dark:bg-ink-2/80"
              : "h-20 border border-transparent px-5 sm:px-10"
          }`}
        >
          <a href="#top" className="group flex items-center gap-3 font-display font-bold tracking-tight">
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-accent text-sm font-extrabold text-on-accent">
              <span className="transition-transform duration-500 group-hover:-translate-y-10">{profile.initials}</span>
              <span className="absolute translate-y-10 transition-transform duration-500 group-hover:translate-y-0">↑</span>
            </span>
            <span className="hidden text-[15px] leading-tight whitespace-nowrap xl:block">{profile.name}</span>
          </a>

          <div className="relative hidden items-center lg:flex">
            <span
              ref={pill}
              className="invisible absolute top-0 left-0 h-full rounded-full bg-ink/[0.06] dark:bg-paper/[0.08]"
            />
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onMouseEnter={scrambleOnHover}
                className={`nav-link relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === i ? "text-accent" : "hover:text-accent"
                }`}
              >
                <span data-scramble>{l.label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 pr-2 font-mono text-[11px] tracking-wider text-ink/60 xl:flex dark:text-paper/50">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              PH <LocalTime />
            </span>
            {resume.configured && (
              <a
                href={resume.href}
                onClick={resume.onClick}
                aria-label="Download résumé"
                title="Download résumé"
                className="hidden h-10 items-center gap-2 rounded-full border border-ink/15 px-3.5 text-sm font-medium transition-colors duration-300 hover:border-accent hover:text-accent sm:flex dark:border-paper/15"
              >
                <Download size={15} />
                <span className="hidden lg:inline">Résumé</span>
              </a>
            )}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-ink/15 transition hover:border-accent hover:text-accent dark:border-paper/15"
            >
              <span className={`absolute transition-all duration-500 ${dark ? "translate-y-0 rotate-0" : "-translate-y-8 rotate-90"}`}>
                <Sun size={16} />
              </span>
              <span className={`absolute transition-all duration-500 ${dark ? "translate-y-8 -rotate-90" : "translate-y-0 rotate-0"}`}>
                <Moon size={16} />
              </span>
            </button>
            <a
              href="#contact"
              onMouseEnter={scrambleOnHover}
              className="hidden items-center gap-2 rounded-full bg-accent py-2 pr-2 pl-4 text-sm font-semibold whitespace-nowrap text-on-accent sm:flex"
            >
              <span data-scramble>Let's talk</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-accent">
                <ArrowUpRight size={14} />
              </span>
            </a>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full bg-ink text-paper lg:hidden dark:bg-paper dark:text-ink"
            >
              <span className={`h-[1.5px] w-4 bg-current transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-[1.5px] w-4 bg-current transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile / tablet full-screen menu. Rendered into <body> so the header's
          transform can't trap it inside the header bar. */}
      {createPortal(
      <div
        ref={menu}
        style={{ clipPath: "circle(0% at 100% 0%)" }}
        aria-hidden={!open}
        className={`fixed inset-0 z-[49] flex flex-col justify-between gap-8 overflow-y-auto bg-accent px-6 pt-28 pb-10 text-on-accent sm:px-10 lg:hidden ${open ? "" : "pointer-events-none"}`}
      >
        <nav className="flex flex-col">
          {[...links, { href: "#contact", label: "Contact" }].map((l) => (
            <span key={l.href} className="overflow-hidden">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="m-link block font-display text-[clamp(2.3rem,9vw,4.2rem)] leading-[1.08] font-bold tracking-[-0.04em]"
              >
                {l.label}
              </a>
            </span>
          ))}
        </nav>
        <div className="m-foot space-y-4">
          {resume.configured && (
            <a
              href={resume.href}
              onClick={(e) => {
                resume.onClick(e);
                setOpen(false);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper"
            >
              <Download size={15} /> Download Resume
            </a>
          )}
          <div className="space-y-1 font-mono text-xs tracking-wider uppercase">
          <p>{profile.email}</p>
          <p>{profile.location}</p>
          </div>
        </div>
      </div>,
      document.body
      )}
    </header>
  );
}
