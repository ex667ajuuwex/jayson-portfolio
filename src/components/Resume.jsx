import { useRef } from "react";
import { Download, ExternalLink, FileText, Mail } from "lucide-react";
import { gsap, useGSAP } from "../lib/motion";
import { useResumeDownload, resumeMailto } from "../lib/resume";
import { profile, heroChips } from "../data/resume";
import { Heading, SectionLabel, BigNumber, Magnetic } from "./ui";

/** The big "Download Resume" button (also reused in the Contact section) */
export function ResumeButton({ size = "lg", className = "" }) {
  const { configured, status, href, onClick } = useResumeDownload();
  const big = size === "lg";
  return (
    <div className={className}>
      <a
        href={href}
        onClick={onClick}
        aria-busy={status === "checking"}
        className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent font-semibold tracking-tight text-on-accent shadow-[0_12px_40px_-12px_rgba(var(--accent-rgb),0.9)] transition-transform duration-300 hover:-translate-y-0.5 ${
          big ? "py-2.5 pr-2.5 pl-7 text-base" : "py-1.5 pr-1.5 pl-5 text-sm"
        }`}
      >
        <span className="absolute inset-0 translate-y-[101%] rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0 dark:bg-paper" />
        <span className="relative z-10 transition-colors duration-500 group-hover:text-paper dark:group-hover:text-ink">
          {configured ? (status === "checking" ? "Preparing…" : "Download Resume") : "Request my résumé"}
        </span>
        <span
          className={`relative z-10 flex items-center justify-center rounded-full bg-ink text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-on-accent ${
            big ? "h-11 w-11" : "h-8 w-8"
          }`}
        >
          {configured ? (
            <Download size={big ? 18 : 15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
          ) : (
            <Mail size={big ? 18 : 15} />
          )}
        </span>
      </a>
      {status === "missing" && (
        <p role="status" className="mt-3 text-sm text-ink/70 dark:text-paper/65">
          The PDF isn't uploaded yet, so{" "}
          <a href={resumeMailto} className="font-medium text-accent underline underline-offset-4">
            email me for a copy
          </a>
          .
        </p>
      )}
    </div>
  );
}

export default function Resume() {
  const root = useRef(null);
  const { configured } = useResumeDownload();

  useGSAP(
    () => {
      // one-time entrance - transform/opacity only
      gsap.from(".rs-doc", {
        y: 60,
        rotate: 6,
        autoAlpha: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: { trigger: ".rs-card", start: "top 75%" },
      });
    },
    { scope: root }
  );

  return (
    <section id="resume" ref={root} className="relative py-24 sm:py-32">
      <BigNumber n="09" className="top-0 right-0 sm:right-6" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        <SectionLabel index="09" label="Résumé" />

        <div className="rs-card relative mt-8 overflow-hidden rounded-[2.25rem] border border-ink/10 bg-paper-2/70 dark:border-paper/10 dark:bg-ink-2">
          {/* static glow (no animation = no cost) */}
          <div className="pointer-events-none absolute -top-1/3 -right-1/4 h-[90%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.22),transparent_65%)]" />
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />

          <div className="relative grid items-center gap-12 p-7 sm:p-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:p-16">
            <div>
              <Heading text="Want to know more about my *experience?*" className="text-[clamp(2.3rem,5.2vw,5rem)]!" />
              <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65 dark:text-paper/60">
                Grab a copy of my résumé with my skills, experience and education, all on one page.
              </p>

              <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.25}>
                  <ResumeButton />
                </Magnetic>
                {configured && (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm font-medium transition-colors duration-300 hover:border-accent hover:text-accent dark:border-paper/15"
                  >
                    View in browser <ExternalLink size={14} />
                  </a>
                )}
              </div>

              <div data-reveal className="mt-8 flex flex-wrap gap-2 font-mono text-[11px] tracking-wider text-ink/50 uppercase dark:text-paper/45">
                <span className="rounded-full border border-ink/10 px-3 py-1 dark:border-paper/10">PDF</span>
                <span className="rounded-full border border-ink/10 px-3 py-1 dark:border-paper/10">{profile.role}</span>
                <span className="rounded-full border border-ink/10 px-3 py-1 dark:border-paper/10">{profile.location}</span>
              </div>
            </div>

            {/* stylised document - real name/role/skills only, everything else is abstract lines */}
            <a
              href={configured ? profile.resumeUrl : resumeMailto}
              target={configured ? "_blank" : undefined}
              rel="noreferrer"
              data-cursor={configured ? "Open" : "Ask"}
              aria-label="Open résumé"
              className="rs-doc group relative mx-auto block w-full max-w-[340px]"
            >
              <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-2xl border border-ink/10 bg-paper/60 transition-transform duration-500 group-hover:translate-x-6 group-hover:rotate-6 dark:border-paper/10 dark:bg-ink-3/60" />
              <div className="relative aspect-[1/1.3] rounded-2xl border border-ink/10 bg-paper p-6 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-2 dark:border-paper/15">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display text-xl leading-none font-extrabold tracking-tight">{profile.name}</p>
                    <p className="mt-1 font-mono text-[9px] tracking-widest text-ink/55 uppercase">{profile.role}</p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[11px] font-extrabold text-on-accent">
                    {profile.initials}
                  </span>
                </div>
                <div className="mt-5 h-px bg-ink/10" />
                <div className="mt-4 space-y-2">
                  {["92%", "84%", "88%", "60%"].map((w, i) => (
                    <span key={i} className="block h-1.5 rounded-full bg-ink/10" style={{ width: w }} />
                  ))}
                </div>
                <p className="mt-5 font-mono text-[8px] font-bold tracking-widest text-accent uppercase">Skills</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {heroChips.slice(0, 7).map((c) => (
                    <span key={c} className="rounded bg-ink/[0.06] px-1.5 py-0.5 text-[8px] font-medium">
                      {c}
                    </span>
                  ))}
                </div>
                <p className="mt-4 font-mono text-[8px] font-bold tracking-widest text-accent uppercase">Experience</p>
                <div className="mt-2 space-y-1.5">
                  {["78%", "90%", "70%", "84%", "56%"].map((w, i) => (
                    <span key={i} className="block h-1.5 rounded-full bg-ink/10" style={{ width: w }} />
                  ))}
                </div>
                <div className="absolute right-5 bottom-5 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-accent transition-transform duration-500 group-hover:scale-110">
                  <FileText size={17} />
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
