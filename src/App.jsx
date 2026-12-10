import { useState } from "react";
import {
  gsap,
  useGSAP,
  ScrollTrigger,
  prefersReducedMotion,
  restoreSavedScroll,
} from "./lib/motion";
import { pauseCssAnimationsOffscreen } from "./lib/perf";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import FloatingDock from "./components/FloatingDock";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Expertise from "./components/Expertise";
import Services from "./components/Services";
import Process from "./components/Process";
import WhyMe from "./components/WhyMe";
import FAQ from "./components/FAQ";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

export default function App() {
  const [ready, setReady] = useState(false);

  // Site-wide scroll effects (runs after every section has mounted)
  useGSAP(() => {
    // anything with data-reveal fades up
    gsap.utils.toArray("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 40,
        autoAlpha: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });

    // section headings: words rise out of their masks (transform only - no blur, no 3D)
    gsap.utils.toArray(".split-heading").forEach((h) => {
      const words = h.querySelectorAll(".word-in");
      gsap.from(words.length ? words : h.querySelectorAll(".char"), {
        yPercent: 110,
        rotate: 3,
        duration: 1,
        stagger: words.length ? 0.07 : 0.02,
        ease: "power4.out",
        scrollTrigger: { trigger: h, start: "top 85%" },
      });
    });

    if (!prefersReducedMotion()) {
      // giant outlined section numbers drift
      gsap.utils.toArray(".big-num").forEach((n) => {
        gsap.fromTo(
          n,
          { yPercent: 30 },
          {
            yPercent: -40,
            ease: "none",
            scrollTrigger: {
              trigger: n.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }

    // recalc positions once web fonts are in
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // pause CSS loops (gradient shine, border beams) while they're off-screen
    return pauseCssAnimationsOffscreen();
  });

  return (
    <>
      <Preloader
        onDone={() => {
          setReady(true);
          ScrollTrigger.refresh();
          restoreSavedScroll();
        }}
      />
      <Cursor />
      <Navbar ready={ready} />
      <FloatingDock />
      <main className="relative">
        <Hero ready={ready} />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Expertise />
        <Services />
        <Process />
        <WhyMe />
        <FAQ />
        <Resume />
      </main>
      <Contact />
    </>
  );
}
