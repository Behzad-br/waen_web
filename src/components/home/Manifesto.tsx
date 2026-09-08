import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/motion";

export function Manifesto() {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".world-manifesto-line").forEach((line) => {
        gsap.fromTo(
          line,
          { yPercent: 40, opacity: 0.12 },
          {
            yPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: line,
              start: "top 88%",
              end: "top 42%",
              scrub: 0.4,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section className="world-manifesto" id="manifesto" ref={ref}>
      <p className="world-manifesto-line">From Western Australia</p>
      <p className="world-manifesto-line">to</p>
      <p className="world-manifesto-line">the world.</p>
      <p className="world-manifesto-note">
        WAEN connects schools and learners with Western Australian curriculum
        pathways — Kindergarten to Year 12 — through published offices in
        Gujranwala, Lahore and Islamabad.
      </p>
    </section>
  );
}
