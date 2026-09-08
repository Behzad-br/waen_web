import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, SplitText, useGSAP } from "../../lib/motion";
import { HeroField } from "../webgl/HeroField";

export function CinematicHero() {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const title = ref.current?.querySelector(".world-hero-title");
      if (!title) return;
      SplitText.create(title, {
        type: "lines,words",
        linesClass: "world-hero-line",
        wordsClass: "world-hero-word",
        aria: "auto",
        onSplit(self) {
          return gsap.from(self.words, {
            yPercent: 120,
            opacity: 0,
            stagger: 0.05,
            duration: 1.05,
            ease: "power3.out",
            delay: 0.12,
          });
        },
      });
      gsap.from(".world-hero-copy > *:not(.world-hero-title)", {
        opacity: 0,
        y: 18,
        stagger: 0.08,
        duration: 0.7,
        delay: 0.7,
        ease: "power2.out",
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.to(".world-hero-title", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      gsap.to(".world-hero-field, .world-hero-fallback", {
        opacity: 0.15,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    },
    { scope: ref },
  );

  return (
    <section className="world-hero" ref={ref} aria-labelledby="hero-title">
      <HeroField />
      <div className="world-hero-copy">
        <p className="world-kicker">Western Australian Education Network</p>
        <h1 className="world-hero-title" id="hero-title">
          Education
          <br />
          without
          <br />
          boundaries.
        </h1>
        <p className="world-hero-lead">
          Western Australian education. Connected to a world of possibilities.
        </p>
        <div className="world-hero-actions">
          <a className="world-btn world-btn--solid" href="#journey" data-magnetic data-cursor="EXPLORE">
            Explore WAEN
          </a>
          <Link className="world-btn" to="/eoi-form/" data-magnetic data-cursor="OPEN">
            Start your journey
          </Link>
        </div>
      </div>
      <a className="world-scroll" href="#manifesto">
        <i />
        Scroll
      </a>
    </section>
  );
}
