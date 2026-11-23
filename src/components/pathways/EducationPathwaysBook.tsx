import React, { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronRight, ChevronLeft, ArrowDown } from "lucide-react";
import { gsap } from "../../lib/motion";
import {
  COVER_Z_CLOSED,
  COVER_Z_OPEN,
  coverOpenAngle,
  currentSpread,
  faceFolio,
  folioLabel,
  restAngle,
  RUNWAY_VH_PER_UNIT,
  SHEETS,
  sheetFlipStart,
  SPREADS,
  SPREAD_TITLES,
  tocTargetUnits,
  totalUnits,
  zFlipped,
  zStacked,
} from "./bookTimeline";
import "./EducationPathwaysBook.css";

const folioStyle = (n: number): CSSProperties => ({
  ["--folio" as string]: n,
});

interface EducationPathwaysBookProps {
  flat?: boolean;
}

export default function EducationPathwaysBook({ flat: initialFlat }: EducationPathwaysBookProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const [spread, setSpread] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth < 900);
    };
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const isFlat = initialFlat || isMobile;

  const scrollToSpread = (targetSpread: number) => {
    if (isFlat) {
      const el = document.getElementById(`pw-spread-${targetSpread}`);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const runway = runwayRef.current;
    if (!runway) return;
    const maxScroll = runway.offsetHeight - window.innerHeight;
    const targetY = runway.offsetTop + (tocTargetUnits(targetSpread) / totalUnits()) * maxScroll;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const nextPage = () => {
    if (spread < SPREADS) {
      scrollToSpread(spread + 1);
    }
  };

  const prevPage = () => {
    if (spread > 0) {
      scrollToSpread(spread - 1);
    }
  };

  useEffect(() => {
    if (isFlat) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const book = bookRef.current;
      const runway = runwayRef.current;
      if (!book || !runway) return;

      const cover = book.querySelector<HTMLElement>(".pw-leaf.cover");
      const sheets = gsap.utils.toArray<HTMLElement>(".pw-leaf.sheet", book);
      const baseDevelop = book.querySelector<HTMLElement>(".pw-leaf.base-right .pw-develop");

      if (!cover) return;

      // Closed state: book shifted -25% to perfectly center the right-half cover
      gsap.set(book, { xPercent: -25 });
      gsap.set(cover, { zIndex: COVER_Z_CLOSED });
      sheets.forEach((el, i) => gsap.set(el, { zIndex: zStacked(i + 1) }));
      gsap.set(book.querySelectorAll(".pw-leaf.sheet .pw-develop"), { opacity: 0.35 });
      if (baseDevelop) gsap.set(baseDevelop, { opacity: 0.35 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.1,
          onUpdate: (self) => {
            const s = currentSpread(self.progress * totalUnits());
            setSpread((prev) => (prev === s ? prev : s));
          },
        },
      });

      // Cover opening: book shifts from -25% to 0 (centers spine), cover swings to -179deg
      tl.to(book, { xPercent: 0, duration: 1 }, 0);
      tl.to(cover, { rotationY: coverOpenAngle(), duration: 1 }, 0);

      if (sheets[0]) {
        const dev0 = sheets[0].querySelector(".pw-develop");
        if (dev0) tl.to(dev0, { opacity: 0, duration: 0.4, ease: "power1.out" }, 0.4);
      }

      tl.to(".pw-spine", { opacity: 1, duration: 0.2 }, 0.9);
      tl.set(cover, { zIndex: COVER_Z_OPEN }, 1.05);
      tl.to(".pw-ribbon", { scaleY: 1, duration: totalUnits() - 1.4, ease: "none" }, 1);
      tl.to(".pw-ribbon", { opacity: 0, duration: 0.35, ease: "power1.in" }, totalUnits() - 0.4);
      tl.to(".pw-page-edges", { scaleX: 0, duration: totalUnits() - 1.15, ease: "none" }, 1.15);

      // Sheets page flipping
      sheets.forEach((el, i) => {
        const k = i + 1;
        const at = sheetFlipStart(k);
        const shade = el.querySelector(".pw-sheet-shade");
        const nextDevelop =
          k < SHEETS ? sheets[k]?.querySelector(".pw-develop") : baseDevelop;

        tl.set(el, { zIndex: zFlipped(k), willChange: "transform" }, at);
        tl.to(el, { rotationY: restAngle(k), duration: 1 }, at);
        tl.set(el, { willChange: "auto" }, at + 1);

        if (shade) {
          tl.to(shade, { opacity: 0.35, duration: 0.5, ease: "power1.in" }, at);
          tl.to(shade, { opacity: 0, duration: 0.5, ease: "power1.out" }, at + 0.5);
        }

        if (nextDevelop) {
          tl.to(nextDevelop, { opacity: 0, duration: 0.4, ease: "power1.out" }, at + 0.3);
        }
      });

      return () => setSpread(0);
    });

    return () => mm.revert();
  }, [isFlat]);

  return (
    <div className={`pw-book-root ${isFlat ? "book-flat" : ""}`}>
      {/* ── Background Ambient Light ── */}
      <div className="pw-atm" aria-hidden="true">
        <div className="pw-atm-glow" />
      </div>

      {/* ── Scroll Runway Track ── */}
      <div
        ref={runwayRef}
        className="pw-runway"
        style={{
          height: isFlat ? "auto" : `${totalUnits() * RUNWAY_VH_PER_UNIT}vh`,
        }}
      >
        <div className="pw-book-stage">
          {/* ── STAGE TOP BAR ── */}
          {!isFlat && (
            <div className={`pw-stage-top ${spread === 0 ? "is-cover-top" : ""}`}>
              <div className="pw-stage-pill">
                <span className="pw-stage-dot" />
                <span className="font-extrabold text-xs uppercase tracking-wider text-[#4c1d95]">
                  {SPREAD_TITLES[spread] ?? "EDUCATION PATHWAYS"}
                </span>
              </div>
              {spread > 0 && (
                <div className="pw-stage-folio font-mono text-xs font-bold text-[#6b38fb]">
                  {folioLabel(spread)}
                </div>
              )}
            </div>
          )}

          {/* ── 3D BOOK STAGE ── */}
          <div className="pw-book-persp">
            <div ref={bookRef} className={`pw-book ${spread === 0 ? "book-is-closed" : "book-is-open"}`}>

              {/* ══════════════════════════════════════════════════════
                  LEAF 0: FRONT COVER & SPREAD 1 LEFT (OVERVIEW)
                  ══════════════════════════════════════════════════════ */}
              <div className="pw-leaf cover" style={{ zIndex: COVER_Z_CLOSED }}>
                {/* ── FRONT COVER FACE ── */}
                <div
                  className="pw-face front pw-leather"
                  style={folioStyle(faceFolio("coverFront", 0))}
                  id="pw-spread-0"
                >
                  <div className="pw-cover-pad">
                    {/* Header Crest */}
                    <div className="flex flex-col items-center gap-2">
                      <img
                        src="/assets/waen-crest.png"
                        alt="WAEN Crest"
                        className="h-14 sm:h-16 w-auto drop-shadow-md"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                      <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] text-[#dfaf47]">
                        Western Australia Education Network
                      </span>
                    </div>

                    {/* Main Title Foil */}
                    <div className="my-auto py-2 text-center">
                      <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[#dfaf47] block mb-2">
                        OFFICIAL CURRICULUM CODEX
                      </span>
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight pw-foil-gold mb-2">
                        EDUCATION
                        <br />
                        PATHWAYS
                      </h1>
                      <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-[#dfaf47] to-transparent mx-auto my-2" />
                      <p className="text-base sm:text-lg font-bold text-[#fef08a] tracking-wide max-w-xs mx-auto leading-snug">
                        One Education Framework.
                        <br />
                        Multiple Pathways.
                      </p>
                    </div>

                    {/* Bottom Prompt Button */}
                    <div className="flex flex-col items-center gap-1.5 pt-2">
                      <button
                        type="button"
                        onClick={() => scrollToSpread(1)}
                        className="group flex items-center gap-2 rounded-full border border-[#dfaf47] bg-[#dfaf47]/25 px-6 py-2 text-xs font-black uppercase tracking-wider text-[#fef08a] transition-all hover:bg-[#dfaf47]/40 hover:scale-105 shadow-md cursor-pointer"
                      >
                        <span>Open Education Codex</span>
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                      <span className="text-[10px] text-gray-300 font-medium">
                        Scroll down to turn pages
                      </span>
                    </div>
                  </div>
                </div>

                {/* ── SPREAD 1 LEFT: OVERVIEW (EXACT USER CONTENT + CAMPUS IMAGE) ── */}
                <div
                  className="pw-face pw-back pw-paper pw-left-page"
                  style={{
                    ...folioStyle(faceFolio("coverBack", 0)),
                    ...(spread === 0 ? { display: "none", opacity: 0, pointerEvents: "none" } : {}),
                  }}
                  id="pw-spread-1-left"
                >
                  <div className="pw-page-pad justify-between">
                    <div>
                      {/* Top Header */}
                      <div className="pw-header-row">
                        <span className="pw-tag-kicker">2- EDUCATION PATHWAYS</span>
                        <span className="pw-folio-number">PAGE 01</span>
                      </div>

                      {/* Editorial Image Banner */}
                      <div className="pw-page-img-wrap">
                        <img
                          src="/assets/scsa-modern-campus-bg.jpg"
                          alt="Western Australian Education Campus"
                          className="pw-page-img"
                        />
                        <span className="pw-page-img-badge">Western Australian Curriculum</span>
                      </div>

                      {/* Heading */}
                      <h2 className="pw-page-heading">
                        One Education Framework.
                        <br />
                        <span className="pw-foil">Multiple Pathways.</span>
                      </h2>

                      {/* Paragraph 1 */}
                      <p className="pw-body-text mb-2.5">
                        Western Australian education offers a structured progression from
                        Kindergarten through senior secondary schooling, with clearly defined
                        learning expectations at each stage.
                      </p>

                      {/* Paragraph 2 */}
                      <p className="pw-body-text">
                        Students build essential knowledge and capabilities before progressing
                        towards recognised qualifications, higher education and future career
                        opportunities.
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="pw-footer-row">
                      <span>WESTERN AUSTRALIA EDUCATION NETWORK</span>
                      <span className="text-[#6b38fb] font-mono">01 / 06</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ══════════════════════════════════════════════════════
                  SHEET 1:
                  FRONT = SPREAD 1 RIGHT: 01 | KINDERGARTEN–YEAR 8
                  BACK  = SPREAD 2 LEFT:  02 | YEARS 9–10
                  ══════════════════════════════════════════════════════ */}
              <div
                className="pw-leaf sheet"
                style={{
                  zIndex: zStacked(1),
                  ...(spread === 0 ? { display: "none", opacity: 0, pointerEvents: "none" } : {}),
                }}
              >
                {/* ── SPREAD 1 RIGHT: 01 | KINDERGARTEN–YEAR 8 ── */}
                <div
                  className="pw-face front pw-paper pw-right-page"
                  style={folioStyle(faceFolio("sheetFront", 1))}
                  id="pw-spread-1"
                >
                  <div className="pw-page-pad justify-between">
                    <div>
                      {/* Top Header */}
                      <div className="pw-header-row">
                        <span className="pw-tag-kicker">STAGE 01</span>
                        <span className="pw-folio-number">PAGE 02</span>
                      </div>

                      {/* Editorial Image Banner */}
                      <div className="pw-page-img-wrap">
                        <img
                          src="/assets/au-kids-classroom.png"
                          alt="Early and Middle Years Primary Learning"
                          className="pw-page-img"
                        />
                        <span className="pw-page-img-badge">Early & Middle Years</span>
                      </div>

                      {/* Stage Title */}
                      <h2 className="pw-page-heading">
                        01 | KINDERGARTEN–YEAR 8
                      </h2>

                      {/* Stage Subhead */}
                      <p className="pw-stage-subhead">
                        Building Strong Foundations.
                      </p>

                      {/* Paragraph 1 */}
                      <p className="pw-body-text mb-2">
                        The early and middle years focus on developing literacy, numeracy, subject
                        knowledge, creativity and critical thinking across a broad curriculum.
                      </p>

                      {/* Paragraph 2 */}
                      <p className="pw-body-text">
                        Students progressively develop the skills to investigate, communicate,
                        collaborate and apply their learning in different contexts.
                      </p>
                    </div>

                    {/* Key Focus Box */}
                    <div className="pw-focus-box">
                      <span className="pw-focus-title">Key Focus:</span>
                      <p className="pw-focus-text">
                        Foundational Learning | Broad Knowledge | Essential Capabilities
                      </p>
                    </div>
                  </div>
                  <div className="pw-develop" />
                </div>

                {/* ── SPREAD 2 LEFT: 02 | YEARS 9–10 ── */}
                <div
                  className="pw-face pw-back pw-paper pw-left-page"
                  style={folioStyle(faceFolio("sheetBack", 1))}
                  id="pw-spread-2-left"
                >
                  <div className="pw-page-pad justify-between">
                    <div>
                      {/* Top Header */}
                      <div className="pw-header-row">
                        <span className="pw-tag-kicker">STAGE 02</span>
                        <span className="pw-folio-number">PAGE 03</span>
                      </div>

                      {/* Editorial Image Banner */}
                      <div className="pw-page-img-wrap">
                        <img
                          src="/assets/hero-study.webp"
                          alt="Secondary Years Collaborative Study"
                          className="pw-page-img"
                        />
                        <span className="pw-page-img-badge">Secondary Preparation · SSC Equivalence</span>
                      </div>

                      {/* Stage Title */}
                      <h2 className="pw-page-heading">
                        02 | YEARS 9–10
                      </h2>

                      {/* Stage Subhead */}
                      <p className="pw-stage-subhead">
                        Exploring Interests. Preparing for the Future.
                      </p>

                      {/* Paragraph 1 */}
                      <p className="pw-body-text mb-2">
                        Students deepen their understanding across learning areas while developing
                        greater independence, analytical thinking and academic confidence.
                      </p>

                      {/* Paragraph 2 */}
                      <p className="pw-body-text">
                        For Pakistani students, successful completion of the prescribed requirements
                        may support eligibility for Secondary School Certificate (SSC) equivalence
                        through IBCC.
                      </p>
                    </div>

                    {/* Key Focus Box */}
                    <div className="pw-focus-box">
                      <span className="pw-focus-title">Key Focus:</span>
                      <p className="pw-focus-text">
                        Academic Development | Subject Exploration | SSC Equivalence Pathway
                      </p>
                    </div>
                  </div>
                  <div className="pw-sheet-shade" />
                </div>
              </div>

              {/* ══════════════════════════════════════════════════════
                  SHEET 2:
                  FRONT = SPREAD 2 RIGHT: 03 | YEARS 11–12 — WACE
                  BACK  = SPREAD 3 LEFT:  04 | AUSMAT — YEAR 12
                  ══════════════════════════════════════════════════════ */}
              <div
                className="pw-leaf sheet"
                style={{
                  zIndex: zStacked(2),
                  ...(spread === 0 ? { display: "none", opacity: 0, pointerEvents: "none" } : {}),
                }}
              >
                {/* ── SPREAD 2 RIGHT: 03 | YEARS 11–12 — WACE ── */}
                <div
                  className="pw-face front pw-paper pw-right-page"
                  style={folioStyle(faceFolio("sheetFront", 2))}
                  id="pw-spread-2"
                >
                  <div className="pw-page-pad justify-between">
                    <div>
                      {/* Top Header */}
                      <div className="pw-header-row">
                        <span className="pw-tag-kicker">STAGE 03</span>
                        <span className="pw-folio-number">PAGE 04</span>
                      </div>

                      {/* Editorial Image Banner */}
                      <div className="pw-page-img-wrap">
                        <img
                          src="/assets/slide-wace-students.png"
                          alt="Senior Secondary WACE Students"
                          className="pw-page-img"
                        />
                        <span className="pw-page-img-badge">Senior Secondary · HSSC Equivalence</span>
                      </div>

                      {/* Stage Title */}
                      <h2 className="pw-page-heading">
                        03 | YEARS 11–12 — WACE
                      </h2>

                      {/* Stage Subhead */}
                      <p className="pw-stage-subhead">
                        A Recognised Qualification. Multiple Future Pathways.
                      </p>

                      {/* Paragraph 1 */}
                      <p className="pw-body-text mb-1.5">
                        The Western Australian Certificate of Education (WACE) is the senior
                        secondary qualification awarded to students who successfully meet the
                        prescribed requirements.
                      </p>

                      {/* Paragraph 2 */}
                      <p className="pw-body-text mb-1.5">
                        Students select courses aligned with their interests and future goals, with
                        pathways towards university, vocational education and employment.
                      </p>

                      {/* Paragraph 3 */}
                      <p className="pw-body-text">
                        Eligible students may also pursue Higher Secondary School Certificate (HSSC)
                        equivalence in Pakistan, subject to IBCC requirements.
                      </p>
                    </div>

                    {/* Key Focus Box */}
                    <div className="pw-focus-box">
                      <span className="pw-focus-title">Key Focus:</span>
                      <p className="pw-focus-text">
                        Senior Secondary Qualification | University Preparation | HSSC Equivalence Pathway
                      </p>
                    </div>
                  </div>
                  <div className="pw-develop" />
                </div>

                {/* ── SPREAD 3 LEFT: 04 | AUSMAT — YEAR 12 ── */}
                <div
                  className="pw-face pw-back pw-paper pw-left-page"
                  style={folioStyle(faceFolio("sheetBack", 2))}
                  id="pw-spread-3-left"
                >
                  <div className="pw-page-pad justify-between">
                    <div>
                      {/* Top Header */}
                      <div className="pw-header-row">
                        <span className="pw-tag-kicker">STAGE 04</span>
                        <span className="pw-folio-number">PAGE 05</span>
                      </div>

                      {/* Editorial Image Banner */}
                      <div className="pw-page-img-wrap">
                        <img
                          src="/assets/career-campus.png"
                          alt="AUSMAT University Route and Campus"
                          className="pw-page-img"
                        />
                        <span className="pw-page-img-badge">Accelerated Higher Education Route</span>
                      </div>

                      {/* Stage Title */}
                      <h2 className="pw-page-heading">
                        04 | AUSMAT — YEAR 12
                      </h2>

                      {/* Stage Subhead */}
                      <p className="pw-stage-subhead">
                        An Accelerated Pathway to Higher Education.
                      </p>

                      {/* Paragraph 1 */}
                      <p className="pw-body-text mb-1.5">
                        The Australian Matriculation (AUSMAT) programme offers eligible students a
                        one-year senior secondary pathway based on Western Australian Year 12
                        courses.
                      </p>

                      {/* Paragraph 2 */}
                      <p className="pw-body-text mb-1.5">
                        Students undertake an intensive programme of study that may lead to WACE
                        certification, subject to satisfying the applicable requirements.
                      </p>

                      {/* Paragraph 3 */}
                      <p className="pw-body-text">
                        AUSMAT provides an alternative route towards university admission in
                        Australia and internationally.
                      </p>
                    </div>

                    {/* Key Focus Box */}
                    <div className="pw-focus-box">
                      <span className="pw-focus-title">Key Focus:</span>
                      <p className="pw-focus-text">
                        One-Year Programme | WACE Pathway | University Preparation
                      </p>
                    </div>
                  </div>
                  <div className="pw-sheet-shade" />
                </div>
              </div>

              {/* ══════════════════════════════════════════════════════
                  BASE LEAF (RIGHT): SPREAD 3 RIGHT (SUMMARY)
                  ══════════════════════════════════════════════════════ */}
              <div
                className="pw-leaf base-right"
                style={{
                  zIndex: 0,
                  ...(spread === 0 ? { display: "none", opacity: 0, pointerEvents: "none" } : {}),
                }}
              >
                <div
                  className="pw-face front pw-paper pw-right-page"
                  style={folioStyle(faceFolio("base", 0))}
                  id="pw-spread-3"
                >
                  <div className="pw-page-pad justify-between">
                    <div>
                      {/* Top Header */}
                      <div className="pw-header-row">
                        <span className="pw-tag-kicker">EDUCATION PATHWAYS OVERVIEW</span>
                        <span className="pw-folio-number">PAGE 06</span>
                      </div>

                      {/* Editorial Image Banner */}
                      <div className="pw-page-img-wrap">
                        <img
                          src="/assets/career-graduates.png"
                          alt="Western Australian Education Graduates"
                          className="pw-page-img"
                        />
                        <span className="pw-page-img-badge">Recognised Australian Qualifications</span>
                      </div>

                      <h2 className="pw-page-heading mb-2">
                        One Education Framework.
                        <br />
                        <span className="pw-foil">Multiple Pathways.</span>
                      </h2>

                      {/* Exact Summary Matrix of the 4 Stages */}
                      <div className="pw-summary-grid">
                        <div className="pw-summary-item">
                          <span className="pw-summary-num">01</span>
                          <div>
                            <strong className="pw-summary-title">KINDERGARTEN–YEAR 8</strong>
                            <p className="pw-summary-desc">Building Strong Foundations · Foundational Learning</p>
                          </div>
                        </div>

                        <div className="pw-summary-item">
                          <span className="pw-summary-num">02</span>
                          <div>
                            <strong className="pw-summary-title">YEARS 9–10</strong>
                            <p className="pw-summary-desc">Exploring Interests · SSC Equivalence Pathway</p>
                          </div>
                        </div>

                        <div className="pw-summary-item">
                          <span className="pw-summary-num">03</span>
                          <div>
                            <strong className="pw-summary-title">YEARS 11–12 — WACE</strong>
                            <p className="pw-summary-desc">Senior Secondary Qualification · HSSC Equivalence Pathway</p>
                          </div>
                        </div>

                        <div className="pw-summary-item">
                          <span className="pw-summary-num">04</span>
                          <div>
                            <strong className="pw-summary-title">AUSMAT — YEAR 12</strong>
                            <p className="pw-summary-desc">One-Year Accelerated Programme · University Preparation</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer Institutional Seal */}
                    <div className="pw-footer-row">
                      <div className="flex items-center gap-2">
                        <img
                          src="/assets/waen-crest.png"
                          alt="WAEN Seal"
                          className="h-5 w-auto opacity-80"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                        <span className="text-[11px] font-bold tracking-wider text-gray-600">
                          WESTERN AUSTRALIA EDUCATION NETWORK
                        </span>
                      </div>
                      <span className="text-[#6b38fb] font-mono font-bold">06 / 06</span>
                    </div>
                  </div>
                  <div className="pw-develop" />
                </div>
              </div>

              {/* ── Book Spine, Edges & Ribbon ── */}
              <div className="pw-spine" aria-hidden="true" />
              <div className="pw-page-edges" aria-hidden="true" />
              <div className="pw-ribbon" aria-hidden="true" />
            </div>
          </div>

          {/* ── STAGE BOTTOM CONTROLS ── */}
          {!isFlat && (
            <div className="pw-stage-bottom">
              <div className="pw-stage-controls">
                <button
                  type="button"
                  onClick={prevPage}
                  disabled={spread <= 0}
                  className="pw-hud-btn"
                  title="Previous Page"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                <div className="pw-hud-badge">
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#6b38fb]" />
                  <span className="text-gray-600 font-semibold text-xs">
                    {spread === 0
                      ? "Scroll down or click 'Open Education Codex' to begin"
                      : "Scroll down or click buttons to turn pages"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={nextPage}
                  disabled={spread >= SPREADS}
                  className="pw-hud-btn primary"
                  title="Next Page"
                >
                  <span>Next Page</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
