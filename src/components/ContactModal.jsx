import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, Mail, Phone, X } from "lucide-react";
import { gsap, getLenis, prefersReducedMotion } from "../lib/motion";
import { profile } from "../data/resume";

// "Get in touch" window. A plain mailto: link opens a blank tab on computers
// without a mail app, so this offers ways that always work: Gmail / Outlook in
// the browser, the visitor's own mail app, copy the address, or call.
export default function ContactModal({ open, onClose }) {
  const overlay = useRef(null);
  const panel = useRef(null);
  const firstField = useRef(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(open);

  // keep it in the page while the closing animation plays
  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useEffect(() => {
    if (!mounted) return;
    const lenis = getLenis();
    const reduced = prefersReducedMotion();
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      gsap.fromTo(overlay.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0 : 0.3 });
      gsap.fromTo(
        panel.current,
        { y: 40, scale: 0.96, autoAlpha: 0 },
        { y: 0, scale: 1, autoAlpha: 1, duration: reduced ? 0 : 0.5, ease: "power3.out" }
      );
      gsap.fromTo(
        panel.current.querySelectorAll(".cm-anim"),
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: reduced ? 0 : 0.45, stagger: 0.05, delay: 0.12, ease: "power3.out" }
      );
      const t = setTimeout(() => firstField.current?.focus({ preventScroll: true }), 300);
      const onKey = (e) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      return () => {
        clearTimeout(t);
        window.removeEventListener("keydown", onKey);
      };
    }
    // closing
    gsap.to(panel.current, { y: 30, autoAlpha: 0, duration: reduced ? 0 : 0.25, ease: "power2.in" });
    gsap.to(overlay.current, {
      autoAlpha: 0,
      duration: reduced ? 0 : 0.3,
      onComplete: () => {
        setMounted(false);
        document.documentElement.style.overflow = "";
        lenis?.start();
      },
    });
  }, [open, mounted, onClose]);

  if (!mounted) return null;

  const subject = name.trim() ? `Hello Jayson, from ${name.trim()}` : "Hello Jayson";
  const body = message.trim() ? `${message.trim()}\n\n${name.trim()}` : "";
  const enc = encodeURIComponent;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(profile.email)}&su=${enc(subject)}&body=${enc(body)}`;
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(profile.email)}&subject=${enc(subject)}&body=${enc(body)}`;
  const mailto = `mailto:${profile.email}?subject=${enc(subject)}&body=${enc(body)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // older browsers: fall back to a hidden text box
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const field =
    "w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-ink placeholder:text-ink/40 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 dark:border-paper/10 dark:bg-ink dark:text-paper dark:placeholder:text-paper/35";
  const option =
    "cm-anim flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5";

  return createPortal(
    <div
      ref={overlay}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      data-lenis-prevent
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cm-title"
        className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-[28px] border border-ink/10 bg-paper-2 p-6 text-ink shadow-[0_40px_120px_-30px_rgba(var(--accent-rgb),0.5)] sm:rounded-[28px] sm:p-8 dark:border-paper/10 dark:bg-ink-2 dark:text-paper"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 transition hover:border-accent hover:text-accent dark:border-paper/15"
        >
          <X size={18} />
        </button>

        <p className="cm-anim font-mono text-[11px] tracking-[0.22em] text-accent uppercase">Get in touch</p>
        <h2 id="cm-title" className="cm-anim mt-3 pr-10 font-display text-[clamp(1.9rem,6vw,2.6rem)] leading-[1] font-bold tracking-[-0.04em]">
          Let's work together
        </h2>
        <p className="cm-anim mt-3 text-ink/65 dark:text-paper/60">
          Write a quick note (optional), then send it with whichever email you use.
        </p>

        <div className="mt-6 space-y-3">
          <input
            ref={firstField}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or company"
            className={`cm-anim ${field}`}
            aria-label="Your name or company"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            placeholder="Hi Jayson, we're looking for a web developer to..."
            className={`cm-anim resize-none ${field}`}
            aria-label="Message"
          />
        </div>

        <p className="cm-anim mt-6 font-mono text-[10px] tracking-[0.2em] text-ink/45 uppercase dark:text-paper/40">Send with</p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <a href={gmail} target="_blank" rel="noreferrer" onClick={onClose} className={`${option} bg-accent text-on-accent`}>
            Gmail
          </a>
          <a href={outlook} target="_blank" rel="noreferrer" onClick={onClose} className={`${option} bg-ink text-paper dark:bg-paper dark:text-ink`}>
            Outlook
          </a>
          <a href={mailto} onClick={onClose} className={`${option} border border-ink/15 dark:border-paper/20`}>
            <Mail size={16} /> Mail app
          </a>
        </div>

        <div className="cm-anim mt-6 grid gap-2 border-t border-ink/10 pt-6 sm:grid-cols-2 dark:border-paper/10">
          <button
            onClick={copy}
            className="flex items-center justify-between gap-3 rounded-2xl border border-ink/10 px-4 py-3 text-left transition hover:border-accent dark:border-paper/10"
          >
            <span className="min-w-0">
              <span className="block font-mono text-[10px] tracking-[0.2em] text-ink/45 uppercase dark:text-paper/40">
                {copied ? "Copied!" : "Copy email"}
              </span>
              <span className="block truncate text-sm font-medium">{profile.email}</span>
            </span>
            {copied ? <Check size={16} className="shrink-0 text-accent" /> : <Copy size={16} className="shrink-0" />}
          </button>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="flex items-center justify-between gap-3 rounded-2xl border border-ink/10 px-4 py-3 transition hover:border-accent dark:border-paper/10"
          >
            <span>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-ink/45 uppercase dark:text-paper/40">Call or text</span>
              <span className="block text-sm font-medium">{profile.phone}</span>
            </span>
            <Phone size={16} className="shrink-0" />
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
