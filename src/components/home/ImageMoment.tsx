import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/motion";

export function ImageMoment() {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".world-moment-frame",
        { clipPath: "inset(18% 22% 18% 22%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "top 10%",
            scrub: 0.5,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section className="world-moment" ref={ref} aria-hidden="true">
      <div className="world-moment-frame">
        <img src="/assets/au-kids-courtyard.png" alt="" />
      </div>
    </section>
  );
}
