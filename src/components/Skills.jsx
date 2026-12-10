import { useRef } from "react";
import { gsap, useGSAP } from "../lib/motion";
import { scramble } from "../lib/scramble";
import { showcase, sphereSkills } from "../data/resume";
import { Heading, SectionLabel, BigNumber } from "./ui";
import { Icon } from "./icons";
import SkillSphere from "./SkillSphere";

export default function Skills() {
  const sphereRef = useRef(null);
  const pinRef = useRef(null);

  // sphere intro
  useGSAP(
    () => {
      gsap.from(".sk-sphere", {
        scale: 0.4,
        autoAlpha: 0,
        rotate: -40,
        duration: 1.8,
        ease: "expo.out",
        scrollTrigger: { trigger: ".sk-sphere", start: "top 80%" },
      });

    },
    { scope: sphereRef }
  );

  // pinned showcase
  useGSAP(
    () => {
      const n = showcase.length;
      const names = gsap.utils.toArray(".sc-name");
      const descs = gsap.utils.toArray(".sc-desc");
      const icons = gsap.utils.toArray(".sc-icon");
      const dots = gsap.utils.toArray(".sc-dot");
      const counterEl = pinRef.current.querySelector(".sc-counter");
      let current = 0;

      gsap.set(names.slice(1), { yPercent: 110, rotateX: -70, autoAlpha: 0 });
      gsap.set(descs.slice(1), { y: 30, autoAlpha: 0 });
      gsap.set(icons.slice(1), { scale: 0.3, rotate: -90, autoAlpha: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut", duration: 1 },
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${(n - 1) * window.innerHeight * 0.75}`,
          pin: true,
          scrub: 0.8,
          snap: { snapTo: "labels", duration: { min: 0.2, max: 0.6 }, ease: "power2.inOut", delay: 0.05 },
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.round(self.progress * (n - 1));
            if (idx !== current) {
              current = idx;
              scramble(counterEl, String(idx + 1).padStart(2, "0"), { duration: 0.35 });
            }
          },
        },
      });

      tl.addLabel("s0");
      for (let i = 1; i < n; i++) {
        const at = `go${i}`;
        tl.addLabel(at)
          .to(names[i - 1], { yPercent: -110, rotateX: 70, autoAlpha: 0 }, at)
          .to(names[i], { yPercent: 0, rotateX: 0, autoAlpha: 1 }, at)
          .to(descs[i - 1], { y: -30, autoAlpha: 0, duration: 0.6 }, at)
          .to(descs[i], { y: 0, autoAlpha: 1, duration: 0.6 }, `${at}+=0.4`)
          .to(icons[i - 1], { scale: 1.8, rotate: 90, autoAlpha: 0 }, at)
          .to(icons[i], { scale: 1, rotate: 0, autoAlpha: 1 }, at)
          .to(dots[i], { scaleX: 1 }, at)
          .addLabel(`s${i}`);
      }
      // idle spin on the active icon backdrop

    },
    { scope: pinRef }
  );

  return (
    <section id="skills" className="relative">
      {/* --- sphere --- */}
      <div ref={sphereRef} className="relative py-28 sm:py-40">
        <BigNumber n="02" className="top-0 left-0 sm:left-6" />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-2">
          <div>
            <SectionLabel index="02" label="Skills" />
            <Heading text="My *toolkit*, in orbit" className="mt-8" />
            <p data-reveal className="mt-8 max-w-md text-lg leading-relaxed text-ink/65 dark:text-paper/60">
              {sphereSkills.length}+ technical and people skills I use every day. Move your mouse over the sphere, or grab it
              and give it a spin.
            </p>
            <div data-reveal className="mt-10 flex flex-wrap gap-6 font-mono text-xs tracking-wider text-ink/55 uppercase dark:text-paper/45">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(var(--accent-rgb),0.7)]" /> Front-facing = in focus
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full border border-current" /> Drag to rotate
              </span>
            </div>
          </div>
          <div className="sk-sphere mx-auto w-full max-w-[600px]">
            <SkillSphere />
          </div>
        </div>
      </div>

      {/* --- pinned showcase --- */}
      <div ref={pinRef} className="relative h-[100svh] overflow-hidden border-y border-ink/10 bg-paper-2/50 dark:border-paper/10 dark:bg-ink-2">
        <div className="bg-grid pointer-events-none absolute inset-0" />

        {/* giant icon backdrop */}
        <div className="pointer-events-none absolute top-[12%] right-[-14vw] h-[48vmin] w-[48vmin] opacity-30 sm:right-[-6vw] sm:h-[42vmin] sm:w-[42vmin] lg:top-1/2 lg:right-[2vw] lg:h-[70vmin] lg:w-[70vmin] lg:-translate-y-1/2 lg:opacity-100">
          <div className="sc-orbit loop-spin-30 absolute inset-[-12%] rounded-full border border-dashed border-accent/25" />
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.18),transparent_65%)]" />
          {showcase.map((s) => (
            <div key={s.name} className="sc-icon absolute inset-0 flex items-center justify-center text-accent/90">
              <Icon name={s.icon} size={260} className="h-[55%] w-[55%] drop-shadow-[0_0_60px_rgba(var(--accent-rgb),0.45)]" />
            </div>
          ))}
        </div>

        <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-center px-5 sm:px-10">
          <div className="flex items-center gap-4 font-mono text-xs tracking-[0.2em] text-ink/55 uppercase dark:text-paper/50">
            <span className="text-accent">Core stack</span>
            <span className="sc-counter inline-block w-[2ch] text-ink dark:text-paper">01</span>
            <span>/ {String(showcase.length).padStart(2, "0")}</span>
          </div>

          <div className="perspective relative mt-6 h-[clamp(4.5rem,15vw,14rem)]">
            {showcase.map((s) => (
              <h3
                key={s.name}
                className="sc-name absolute inset-0 origin-[50%_100%] font-display text-[clamp(3.8rem,13.5vw,13rem)] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap"
              >
                {s.name}
              </h3>
            ))}
          </div>

          <div className="relative mt-8 h-28 max-w-lg">
            {showcase.map((s) => (
              <p key={s.name} className="sc-desc absolute inset-0 text-xl leading-relaxed text-ink/70 sm:text-2xl dark:text-paper/65">
                {s.text}
              </p>
            ))}
          </div>

          <div className="mt-10 flex gap-2">
            {showcase.map((s, i) => (
              <span key={s.name} className="relative h-1 w-8 overflow-hidden rounded-full bg-ink/10 sm:w-12 dark:bg-paper/10">
                <span
                  className="sc-dot absolute inset-0 origin-left rounded-full bg-accent"
                  style={{ transform: `scaleX(${i === 0 ? 1 : 0})` }}
                />
              </span>
            ))}
          </div>
          <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-ink/40 uppercase dark:text-paper/35">Keep scrolling ↓</p>
        </div>
      </div>
    </section>
  );
}
