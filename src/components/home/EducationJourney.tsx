import { useRef } from "react";
import { Link } from "react-router-dom";
import { curriculumStages } from "../../data/content";
import { gsap, useGSAP } from "../../lib/motion";

export function EducationJourney() {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        "(min-width: 980px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = ref.current?.querySelector<HTMLElement>(
            ".world-journey-track",
          );
          if (!track) return;
          gsap.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth + 80),
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              pin: true,
              scrub: 0.7,
              start: "top top",
              end: () => `+=${track.scrollWidth}`,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        },
      );
      return () => media.revert();
    },
    { scope: ref },
  );

  return (
    <section className="world-journey" id="journey" ref={ref}>
      <div className="world-journey-intro">
        <p className="world-kicker">Educational journey</p>
        <h2>
          One learner.
          <br />
          Five becoming.
        </h2>
      </div>
      <div className="world-journey-track">
        {curriculumStages.map((stage, index) => (
          <article className="world-stage" key={stage.id}>
            <span>
              {String(index + 1).padStart(2, "0")} / 0
              {curriculumStages.length}
            </span>
            <img src={stage.image} alt="" />
            <p>
              {stage.years} · {stage.label}
            </p>
            <h3>{stage.title}</h3>
            <p>{stage.summary}</p>
            <Link to={stage.href} data-cursor="EXPLORE">
              Explore {stage.years}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
