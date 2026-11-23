import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./WaceRecognitionSection.css";

type AcademicStage = "year10" | "wace" | "university";
type DestinationPlace = "australia" | "uk" | "northamerica" | "pakistan";

interface DestinationItem {
  id: DestinationPlace;
  code: string;
  name: string;
  shortName: string;
  img: string;
  alt: string;
}

const STAGE_DESCRIPTIONS: Record<AcademicStage, string> = {
  year10:
    "Year 10 students may explore further study options, subject to the applicable SSC equivalence and admissions criteria.",
  wace:
    "WACE subject selection is important for university prerequisites and any intended IBCC HSSC equivalence group.",
  university:
    "University admission depends on each institution’s qualification, subject, test and merit requirements.",
};

const DESTINATIONS: DestinationItem[] = [
  {
    id: "australia",
    code: "AU",
    name: "Australia",
    shortName: "Australia",
    img: "/assets/destinations/australia.webp",
    alt: "Sydney Opera House in Australia",
  },
  {
    id: "uk",
    code: "GB",
    name: "United Kingdom",
    shortName: "United Kingdom",
    img: "/assets/destinations/uk.webp",
    alt: "Westminster and Big Ben in London",
  },
  {
    id: "northamerica",
    code: "US",
    name: "USA & Canada",
    shortName: "USA & Canada",
    img: "/assets/destinations/northamerica.webp",
    alt: "North American skyline",
  },
  {
    id: "pakistan",
    code: "PK",
    name: "Pakistan",
    shortName: "Pakistan",
    img: "/assets/destinations/pakistan.webp",
    alt: "Faisal Mosque in Islamabad",
  },
];

const DESTINATION_DESCRIPTIONS: Record<DestinationPlace, string> = {
  australia:
    "Australia: Eligible WACE students can explore university admission using an ATAR or an accepted alternative, subject to course requirements.",
  uk:
    "United Kingdom: Universities assess international qualifications individually. Always check specific course entry requirements.",
  northamerica:
    "USA & Canada: Admission and scholarships depend on the institution, programme and applicant profile.",
  pakistan:
    "Pakistan: Eligible Year 10 and WACE students may seek relevant IBCC equivalence before applying to Pakistani institutions.",
};

export default function WaceRecognitionSection() {
  const [selectedStage, setSelectedStage] = useState<AcademicStage>("year10");
  const [selectedPlace, setSelectedPlace] = useState<DestinationPlace>("australia");
  const [isRotating, setIsRotating] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Synchronously auto-cycle the active destination and its caption note with the rotating circle
  useEffect(() => {
    if (!isRotating || isHovered) return;

    const interval = setInterval(() => {
      setSelectedPlace((prev) => {
        const order: DestinationPlace[] = ["australia", "uk", "northamerica", "pakistan"];
        const currentIndex = order.indexOf(prev);
        const nextIndex = (currentIndex + 1) % order.length;
        return order[nextIndex];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isRotating, isHovered]);

  const activeDest = DESTINATIONS.find((d) => d.id === selectedPlace) || DESTINATIONS[0];

  return (
    <section
      className="waen-op"
      id="waen-opportunities"
      aria-labelledby="waen-op-title"
    >
      <div className="waen-op__shell">
        {/* ── Section Header Matching User Reference ── */}
        <header className="waen-op__header">
          <h2 id="waen-op-title" className="waen-op__main-title waen-shine-title-wrap">
            <span className="waen-shine-blk">Global Education</span>{" "}
            <span className="waen-shine-pur">Opportunities</span>
          </h2>
        </header>

        {/* ── Modern 3-Column Floating Cards Grid ── */}
        <div className="waen-op__grid">
          {/* ════ Floating Card 1: Your Academic Pathway ════ */}
          <article
            className="waen-card waen-card--pathway"
            aria-labelledby="waen-op-path-title"
          >
            <div className="waen-card__glow-aura" aria-hidden="true" />
            <div className="waen-card__header">
              <div className="waen-card__icon-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <span className="waen-card__tag">EXPLORE YOUR OPTIONS</span>
                <h3 id="waen-op-path-title" className="waen-card__title">Your Academic Pathway</h3>
                <p className="waen-card__subtitle">
                  A clearer route from school learning to future study.
                </p>
              </div>
            </div>

            {/* Interactive Timeline Stepper */}
            <div className="waen-stepper" role="group" aria-label="Academic stages">
              <button
                type="button"
                className={`waen-step ${selectedStage === "year10" ? "is-active" : ""}`}
                onClick={() => setSelectedStage("year10")}
                aria-pressed={selectedStage === "year10"}
              >
                <div className="waen-step__badge">
                  <span>01</span>
                </div>
                <div className="waen-step__body">
                  <strong>After Year 10</strong>
                  <small>Explore WACE or eligible Pakistani intermediate pathways</small>
                </div>
                <span className="waen-step__arrow" aria-hidden="true">›</span>
              </button>

              <button
                type="button"
                className={`waen-step ${selectedStage === "wace" ? "is-active" : ""}`}
                onClick={() => setSelectedStage("wace")}
                aria-pressed={selectedStage === "wace"}
              >
                <div className="waen-step__badge">
                  <span>02</span>
                </div>
                <div className="waen-step__body">
                  <strong>Years 11–12 · WACE</strong>
                  <small>Choose subjects aligned with your future goals</small>
                </div>
                <span className="waen-step__arrow" aria-hidden="true">›</span>
              </button>

              <button
                type="button"
                className={`waen-step ${selectedStage === "university" ? "is-active" : ""}`}
                onClick={() => setSelectedStage("university")}
                aria-pressed={selectedStage === "university"}
              >
                <div className="waen-step__badge">
                  <span>03</span>
                </div>
                <div className="waen-step__body">
                  <strong>University Pathways</strong>
                  <small>Consider admissions in Pakistan and internationally</small>
                </div>
                <span className="waen-step__arrow" aria-hidden="true">›</span>
              </button>
            </div>

            {/* Dynamic Stage Note Pill */}
            <div className="waen-card__note" aria-live="polite">
              <span className="waen-card__note-marker" aria-hidden="true" />
              <p>{STAGE_DESCRIPTIONS[selectedStage]}</p>
            </div>
          </article>

          {/* ════ Floating Card 2: Study Destinations with Rotating Circle ════ */}
          <article
            className="waen-card waen-card--destinations"
            aria-labelledby="waen-op-dest-title"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="waen-card__glow-aura" aria-hidden="true" />
            <div className="waen-card__header">
              <div className="waen-card__icon-badge waen-card__icon-badge--pin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="waen-dest-header-text">
                <span className="waen-card__tag">STUDY &amp; PROGRESSION</span>
                <h3 id="waen-op-dest-title" className="waen-card__title">Study Destinations</h3>
                <p className="waen-card__subtitle">
                  Explore different qualification and university pathways.
                </p>
              </div>

              {/* Orbit rotation pause/play control button */}
              <button
                type="button"
                className="waen-orbit-toggle"
                onClick={() => setIsRotating((prev) => !prev)}
                title={isRotating ? "Pause circle rotation" : "Start circle rotation"}
                aria-label={isRotating ? "Pause circle rotation" : "Start circle rotation"}
              >
                <span className="waen-orbit-toggle__icon">{isRotating ? "⏸" : "▶"}</span>
              </button>
            </div>

            {/* ── Circular Rotating Orbit Stage ── */}
            <div className="waen-orbit-stage" role="group" aria-label="Rotating destinations orbit">
              <div className="waen-orbit-glow-field" aria-hidden="true" />

              {/* Center Hub Indicator */}
              <div className="waen-orbit-center" aria-live="polite">
                <span className="waen-orbit-center__code">{activeDest.code}</span>
                <strong className="waen-orbit-center__name">{activeDest.shortName}</strong>
                <span className="waen-orbit-center__sub">Pathway Hub</span>
              </div>

              {/* Rotating Ring with 4 Orbiting Pods */}
              <div
                className={`waen-orbit-ring ${isRotating && !isHovered ? "is-spinning" : "is-paused"}`}
              >
                {DESTINATIONS.map((dest, idx) => {
                  const isActive = selectedPlace === dest.id;
                  return (
                    <div
                      key={dest.id}
                      className={`waen-orbit-slot waen-orbit-slot--${idx}`}
                    >
                      <button
                        type="button"
                        className={`waen-orbit-pod ${isActive ? "is-active" : ""}`}
                        onClick={() => setSelectedPlace(dest.id)}
                        aria-pressed={isActive}
                        aria-label={`Select ${dest.name}`}
                      >
                        <img
                          src={dest.img}
                          alt={dest.alt}
                          loading="lazy"
                          decoding="async"
                          className="waen-orbit-pod__img"
                        />
                        <div className="waen-orbit-pod__overlay" />
                        <div className="waen-orbit-pod__info">
                          <span className="waen-orbit-pod__code">{dest.code}</span>
                          <span className="waen-orbit-pod__name">{dest.shortName}</span>
                        </div>
                        <span className="waen-orbit-pod__arrow" aria-hidden="true">↗</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Destination Caption Note */}
            <div className="waen-card__note" aria-live="polite">
              <span className="waen-card__note-marker" aria-hidden="true" />
              <p key={selectedPlace} className="waen-card__note-text">
                {DESTINATION_DESCRIPTIONS[selectedPlace]}
              </p>
            </div>
          </article>

          {/* ════ Floating Card 3: Why Explore With WAEN? (Official WAEN Logo Palette) ════ */}
          <article
            className="waen-card waen-card--why"
            aria-labelledby="waen-op-why-title"
          >
            <div className="waen-card__why-aurora" aria-hidden="true" />
            <img
              src="/assets/waen-logo.png"
              alt=""
              className="waen-card__why-watermark"
              aria-hidden="true"
            />

            <div className="waen-card__why-header">
              <div className="waen-card__logo-badge" aria-hidden="true">
                <img
                  src="/assets/waen-logo.png"
                  alt="WAEN Crest"
                  className="waen-card__logo-badge-img"
                />
              </div>
              <div>
                <span className="waen-card__why-tag">YOUR PATHWAY, PLANNED</span>
                <h3 id="waen-op-why-title" className="waen-card__why-title">Why Explore With WAEN?</h3>
                <p className="waen-card__why-subtitle">
                  Understand the steps behind informed education choices.
                </p>
              </div>
            </div>

            {/* Checklist with Frosted Floating Rows */}
            <ul className="waen-benefits-list">
              <li className="waen-benefit-row">
                <span className="waen-benefit-icon" aria-hidden="true">✓</span>
                <span>Explore Western Australian education pathways</span>
              </li>
              <li className="waen-benefit-row">
                <span className="waen-benefit-icon" aria-hidden="true">✓</span>
                <span>Understand IBCC equivalence requirements</span>
              </li>
              <li className="waen-benefit-row">
                <span className="waen-benefit-icon" aria-hidden="true">✓</span>
                <span>Plan subject choices around future goals</span>
              </li>
              <li className="waen-benefit-row">
                <span className="waen-benefit-icon" aria-hidden="true">✓</span>
                <span>Compare university admission requirements</span>
              </li>
              <li className="waen-benefit-row">
                <span className="waen-benefit-icon" aria-hidden="true">✓</span>
                <span>Review scholarship eligibility and options</span>
              </li>
            </ul>

            <Link to="/pathways" className="waen-card__why-action">
              <span>A PATHWAY FROM SCHOOL TO WHAT&apos;S NEXT</span>
              <span className="waen-card__action-arrow" aria-hidden="true">↗</span>
            </Link>
          </article>
        </div>

        {/* ════ Floating Bottom Banner: Scholarships & Support ════ */}
        <div className="waen-scholarship-card">
          <div className="waen-scholarship-card__glow" aria-hidden="true" />
          <div className="waen-scholarship-card__top">
            <div className="waen-scholarship-card__icon-wrap" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
              </svg>
            </div>

            <div className="waen-scholarship-card__content">
              <span className="waen-card__tag">FUNDING YOUR FUTURE</span>
              <h3 className="waen-scholarship-card__title">
                Scholarships <em>&amp; Support</em>
              </h3>
              <p className="waen-scholarship-card__desc">
                Explore merit scholarships, bursaries and tuition-fee support—subject to each university&apos;s criteria.
              </p>
            </div>

            <Link
              to="/pathways"
              className="waen-scholarship-card__btn"
              title="Explore Pathways"
            >
              <span>Explore Opportunities</span>
              <span className="waen-btn-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
