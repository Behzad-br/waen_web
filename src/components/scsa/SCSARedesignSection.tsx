import React, { useEffect, useRef } from "react";
import "./SCSARedesignSection.css";

export default function SCSARedesignSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const path = pathRef.current;
    const cards = cardsRef.current.filter((c): c is HTMLElement => c !== null);

    if (!section || !stage || !cards.length) return;

    stage.classList.add("has-js");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stacked = window.matchMedia("(max-width: 1050px)");

    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const ease = (value: number) => {
      const v = clamp(value);
      return v * v * (3 - 2 * v);
    };

    let pathLength = 950;
    try {
      if (path && typeof path.getTotalLength === "function") {
        pathLength = path.getTotalLength();
      }
    } catch {
      pathLength = 950;
    }

    if (path) {
      path.style.strokeDasharray = `${pathLength}`;
      stage.style.setProperty("--line-offset", String(pathLength));
    }

    let nextFrame = 0;

    const update = () => {
      nextFrame = 0;
      if (reduceMotion.matches || stacked.matches) {
        cards.forEach((card) => {
          card.style.setProperty("--card-opacity", "1");
          card.style.setProperty("--card-y", "0px");
          card.style.setProperty("--card-scale", "1");
          card.style.setProperty("--card-tilt", "0deg");
          card.style.setProperty("--card-saturation", "1");
          card.classList.remove("is-active");
        });
        stage.style.setProperty("--line-offset", "0");
        return;
      }

      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / distance);

      stage.style.setProperty(
        "--line-offset",
        String(pathLength * (1 - ease(progress)))
      );

      cards.forEach((card, index) => {
        const focus = index / (cards.length - 1);
        const distanceFromFocus = Math.abs(progress - focus);
        const intensity = clamp(1 - distanceFromFocus * 2.4);
        const revealed = ease((progress - index * 0.17) / 0.38);
        const baseOpacity = 0.88 + 0.12 * Math.max(intensity, revealed * 0.65);

        card.style.setProperty("--card-opacity", baseOpacity.toFixed(3));
        card.style.setProperty("--card-y", `${(1 - revealed) * 14}px`);
        card.style.setProperty(
          "--card-scale",
          String(0.985 + 0.015 * intensity)
        );
        card.style.setProperty(
          "--card-tilt",
          `${(1 - revealed) * 2.2}deg`
        );
        card.style.setProperty(
          "--card-saturation",
          String(0.9 + 0.1 * intensity)
        );
        card.classList.toggle("is-active", intensity > 0.65);
      });
    };

    const schedule = () => {
      if (!nextFrame) {
        nextFrame = requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduceMotion.addEventListener?.("change", schedule);
    stacked.addEventListener?.("change", schedule);

    return () => {
      if (nextFrame) cancelAnimationFrame(nextFrame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduceMotion.removeEventListener?.("change", schedule);
      stacked.removeEventListener?.("change", schedule);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scsa-scroll"
      id="scsa"
      aria-labelledby="scsa-title"
    >
      <div ref={stageRef} className="scsa-stage" id="scsa-stage">
        <div className="ambient ambient-left" aria-hidden="true" />
        <div className="ambient ambient-right" aria-hidden="true" />

        <div className="scsa-content">
          {/* Editorial Left Side */}
          <div className="scsa-editorial">
            <h2 id="scsa-title">
              <span className="heading-line">
                <span className="scsa-flash-dark">School Curriculum</span>
              </span>
              <span className="heading-line">
                <span className="amp">&amp;</span>{" "}
                <span className="scsa-flash-purple">Standards Authority</span>
              </span>
            </h2>
            <div className="scsa-description-block">
              <p className="scsa-description">
                The School Curriculum and Standards Authority (SCSA) is an
                independent statutory authority of Western Australia, responsible
                for curriculum, assessment, achievement standards and certification
                from Kindergarten to Year 12.
              </p>
            </div>

            <div className="scsa-reach">
              <span className="reach-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="16" cy="16" r="12" />
                  <path d="M4 16h24M16 4c-4.5 4-6 8-6 12s1.5 8 6 12M16 4c4.5 4 6 8 6 12s-1.5 8-6 12M7 9h18M7 23h18" />
                </svg>
              </span>
              <div>
                <strong>International Reach</strong>
                <p>
                  SCSA licenses eligible international schools to deliver
                  Western Australian curriculum programs.
                </p>
              </div>
            </div>

            <a
              className="scsa-button"
              href="https://www.scsa.wa.edu.au/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Discover SCSA <span aria-hidden="true">↗</span>
            </a>
          </div>

          {/* Flow Visual on Right Side */}
          <div className="scsa-flow" aria-label="SCSA responsibilities">
            <div className="scsa-brand-logo" aria-label="SCSA International">
              <img
                src="/images/scsa-international-logo.png"
                alt="School Curriculum and Standards Authority - SCSA International"
                className="scsa-logo-img"
              />
            </div>

            <svg
              className="scsa-path"
              viewBox="0 0 650 640"
              preserveAspectRatio="none"
              aria-hidden="true"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="scsaPathGradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop stopColor="#DFBE7A" />
                  <stop offset="0.5" stopColor="#9333EA" />
                  <stop offset="1" stopColor="#5B3490" />
                </linearGradient>
              </defs>
              <path
                className="scsa-path-ghost"
                d="M150 100 C510 60 200 260 515 258 S300 435 500 516"
                stroke="#DDD0E8"
                strokeWidth="2"
                strokeDasharray="4 10"
              />
              <path
                ref={pathRef}
                className="scsa-path-active"
                id="scsa-draw-path"
                d="M150 100 C510 60 200 260 515 258 S300 435 500 516"
                stroke="url(#scsaPathGradient)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle
                className="scsa-path-dot"
                cx="150"
                cy="100"
                r="8"
                fill="#DFBE7A"
                stroke="#fff"
                strokeWidth="5"
              />
            </svg>

            {/* Card 1: Curriculum */}
            <article
              ref={(el) => (cardsRef.current[0] = el)}
              className="capability capability-one"
              data-capability
            >
              <div className="capability-head">
                <div className="capability-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 7c-5-3-9-3-12-2v20c3-1 7-1 12 2 5-3 9-3 12-2V5c-3-1-7-1-12 2ZM16 7v20M7 10c3-.5 5.5.2 7 1M7 15c3-.5 5.5.2 7 1M18 11c2-1 4-1.5 7-1M18 16c2-1 4-1.5 7-1" />
                  </svg>
                </div>
                <h3>Curriculum</h3>
              </div>
              <p>Develops and accredits school curriculum.</p>
            </article>

            {/* Card 2: Assessment */}
            <article
              ref={(el) => (cardsRef.current[1] = el)}
              className="capability capability-two"
              data-capability
            >
              <div className="capability-head">
                <div className="capability-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5h12a3 3 0 0 1 3 3v19H8V8a3 3 0 0 1 3-3h1M13 5v5M18 5v5M13 4h5M12 15l2 2 4-4M12 22l2 2 4-4M21 15h3M21 22h3" />
                  </svg>
                </div>
                <h3>Assessment</h3>
              </div>
              <p>Oversees assessment and examinations.</p>
            </article>

            {/* Card 3: Standards */}
            <article
              ref={(el) => (cardsRef.current[2] = el)}
              className="capability capability-three"
              data-capability
            >
              <div className="capability-head">
                <div className="capability-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 3 27 8v8c0 7-5 11-11 13C10 27 5 23 5 16V8l11-5Z" />
                    <path d="m11 16 3 3 7-7" />
                  </svg>
                </div>
                <h3>Standards</h3>
              </div>
              <p>Sets standards of student achievement.</p>
            </article>

            {/* Card 4: Certification */}
            <article
              ref={(el) => (cardsRef.current[3] = el)}
              className="capability capability-four"
              data-capability
            >
              <div className="capability-head">
                <div className="capability-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="5" y="5" width="22" height="17" rx="2" />
                    <path d="M11 11h10M11 15h7M16 22l-5 7 5-2 5 2-5-7Z" />
                  </svg>
                </div>
                <h3>Certification</h3>
              </div>
              <p>Certifies senior secondary achievement, including the WACE.</p>
            </article>

            <div className="flow-accent accent-a" aria-hidden="true" />
            <div className="flow-accent accent-b" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

