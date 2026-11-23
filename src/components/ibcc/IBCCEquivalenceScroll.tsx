import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import AustraliaFlag from "./AustraliaFlag";
import PakistanFlag from "./PakistanFlag";
import EquivalenceCard from "./EquivalenceCard";
import EquivalencePathway from "./EquivalencePathway";
import "./IBCCEquivalenceScroll.css";

interface IBCCEquivalenceScrollProps {
  ctaUrl?: string;
}

export default function IBCCEquivalenceScroll({
  ctaUrl = "/curriculum#ibcc-equivalence",
}: IBCCEquivalenceScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Animation Target Refs
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  // Left Flag (Australia) Refs
  const auRigRef = useRef<HTMLDivElement>(null);
  const auWrapRef = useRef<HTMLDivElement>(null);
  const auBundleRef = useRef<HTMLDivElement>(null);
  const auFlagRef = useRef<HTMLDivElement>(null);

  // Right Flag (Pakistan) Refs
  const pkRigRef = useRef<HTMLDivElement>(null);
  const pkWrapRef = useRef<HTMLDivElement>(null);
  const pkBundleRef = useRef<HTMLDivElement>(null);
  const pkFlagRef = useRef<HTMLDivElement>(null);

  // Pathway, Cards & Footer Refs
  const pathwayWrapRef = useRef<HTMLDivElement>(null);
  const pathSvgRef = useRef<SVGPathElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const hoistPctRef = useRef<HTMLSpanElement>(null);

  // State to trigger waving animation once unfurled
  const [isWaving, setIsWaving] = useState(false);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // ── REDUCED MOTION FALLBACK ──
      if (isReduced) {
        if (auWrapRef.current) auWrapRef.current.style.transform = "translateY(0)";
        if (pkWrapRef.current) pkWrapRef.current.style.transform = "translateY(0)";
        if (auFlagRef.current) auFlagRef.current.style.clipPath = "inset(0 0% 0 0)";
        if (pkFlagRef.current) pkFlagRef.current.style.clipPath = "inset(0 0 0 0%)";
        if (auBundleRef.current) auBundleRef.current.style.opacity = "0";
        if (pkBundleRef.current) pkBundleRef.current.style.opacity = "0";
        if (headerRef.current) headerRef.current.style.opacity = "1";
        if (card1Ref.current) card1Ref.current.style.opacity = "1";
        if (card2Ref.current) card2Ref.current.style.opacity = "1";
        if (footerRef.current) footerRef.current.style.opacity = "1";
        if (labelsRef.current) labelsRef.current.style.opacity = "1";
        if (scrollCueRef.current) scrollCueRef.current.style.display = "none";
        setIsWaving(false);
        return;
      }

      // Calculate vertical hoist travel along the flagpole
      const rigH = auRigRef.current ? auRigRef.current.clientHeight : 320;
      const wrapH = auWrapRef.current ? auWrapRef.current.clientHeight : 90;
      const travel = Math.max(120, rigH - wrapH - 8);

      // Initial State
      gsap.set([auWrapRef.current, pkWrapRef.current], { y: travel });
      gsap.set(auFlagRef.current, { clipPath: "inset(0 100% 0 0)" });
      gsap.set(pkFlagRef.current, { clipPath: "inset(0 0 0 100%)" });
      gsap.set([auBundleRef.current, pkBundleRef.current], { opacity: 1, scaleX: 1 });
      gsap.set(headerRef.current, { opacity: 0.9, y: 0 });
      gsap.set(pathwayWrapRef.current, { opacity: 0 });
      if (pathSvgRef.current) {
        gsap.set(pathSvgRef.current, { strokeDasharray: 800, strokeDashoffset: 800 });
      }
      gsap.set(labelsRef.current, { opacity: 0, y: 10 });
      gsap.set(card1Ref.current, { opacity: 0, y: 30, scale: 0.96 });
      gsap.set(card2Ref.current, { opacity: 0, y: 30, scale: 0.96 });
      gsap.set(footerRef.current, { opacity: 0, y: 16 });
      gsap.set(scrollCueRef.current, { opacity: 1 });

      // ── MASTER PINNED SCRUB TIMELINE (LOCKED INSIDE ONE SECTION) ──
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1900", // Pinned hold distance
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;

            // Numeric percentage hoist indicator
            if (hoistPctRef.current) {
              const hoistProgress = Math.max(0, Math.min(1, (p - 0.08) / 0.32));
              hoistPctRef.current.textContent = `${Math.round(hoistProgress * 100)}%`;
            }

            // Activate waving animation once flags are unfurled
            if (p >= 0.50 && !isWaving) {
              setIsWaving(true);
            } else if (p < 0.46 && isWaving) {
              setIsWaving(false);
            }
          },
        },
      });

      // ── STAGE 1: INTRO HEADER (0.00 -> 0.08) ──
      tl.to(
        headerRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.08,
          ease: "power1.out",
        },
        0.0
      );

      // ── STAGE 2: DUAL FLAG HOISTING (0.08 -> 0.40) ──
      // Both national flags climb their poles simultaneously
      tl.to(
        auWrapRef.current,
        {
          y: 0,
          duration: 0.32,
          ease: "power2.inOut",
        },
        0.08
      );
      tl.to(
        pkWrapRef.current,
        {
          y: 0,
          duration: 0.32,
          ease: "power2.inOut",
        },
        0.08
      );

      // ── STAGE 3: FLAG UNFURLING (0.40 -> 0.54) ──
      // Australian flag unclips to the right from pole
      tl.to(
        auFlagRef.current,
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 0.14,
          ease: "power2.out",
        },
        0.40
      );
      tl.to(
        auBundleRef.current,
        {
          opacity: 0,
          scaleX: 0.2,
          duration: 0.1,
          ease: "power1.out",
        },
        0.40
      );

      // Pakistani flag unclips to the left from pole
      tl.to(
        pkFlagRef.current,
        {
          clipPath: "inset(0 0 0 0%)",
          duration: 0.14,
          ease: "power2.out",
        },
        0.40
      );
      tl.to(
        pkBundleRef.current,
        {
          opacity: 0,
          scaleX: 0.2,
          duration: 0.1,
          ease: "power1.out",
        },
        0.40
      );

      // ── STAGE 4: GOLDEN PATHWAY REVEAL (0.54 -> 0.66) ──
      tl.to(
        pathwayWrapRef.current,
        {
          opacity: 1,
          duration: 0.05,
        },
        0.54
      );
      if (pathSvgRef.current) {
        tl.to(
          pathSvgRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.12,
            ease: "power2.out",
          },
          0.54
        );
      }
      tl.to(
        labelsRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.09,
          ease: "power2.out",
        },
        0.57
      );

      // ── STAGE 5: FIRST EQUIVALENCE CARD (0.66 -> 0.76) ──
      tl.to(
        card1Ref.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.1,
          ease: "power2.out",
        },
        0.66
      );

      // ── STAGE 6: SECOND EQUIVALENCE CARD (0.76 -> 0.86) ──
      tl.to(
        card2Ref.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.1,
          ease: "power2.out",
        },
        0.76
      );

      // ── STAGE 7: DISCLAIMER & CTA REVEAL (0.86 -> 0.92) ──
      tl.to(
        footerRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.06,
          ease: "power2.out",
        },
        0.86
      );
      tl.to(
        scrollCueRef.current,
        {
          opacity: 0,
          duration: 0.05,
        },
        0.88
      );

      // ── STAGE 8: SETTLED LOCK PHASE (0.92 -> 1.00) ──
      // Everything remains stationary, readable, and waving before page unpins
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="ibcc"
      aria-label="IBCC Equivalence — Dual National Flag Hoisting"
      className="relative w-full h-screen overflow-hidden bg-[#FFFDF8] select-none"
    >
      {/* ── ARCHITECTURAL BACKGROUND ENVIRONMENT ── */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        {/* Subtle Classical Archways Photo Background */}
        <img
          src="/assets/ibcc-hall-bg.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover filter blur-[2px] scale-105 opacity-20"
        />

        {/* Warm Ivory Architectural Frosted Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 253, 248, 0.95) 0%, rgba(248, 245, 239, 0.92) 50%, rgba(255, 253, 248, 0.96) 100%)",
          }}
        />

        {/* Soft Sunlight Radial Aura */}
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[900px] h-[550px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(254, 240, 138, 0.28) 0%, rgba(187, 147, 85, 0.12) 40%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        {/* Fine Architectural Grid Motif */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "radial-gradient(#081D3A 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* ── SECTION CONTENT CONTAINER (FITS 100% INSIDE VIEWPORT) ── */}
      <div
        ref={containerRef}
        className="relative z-20 h-full w-full flex flex-col justify-between py-4 sm:py-6 lg:py-8 px-4 sm:px-8 max-w-[1360px] mx-auto"
      >
        {/* ═══════════════════════════════════════════════════════════════════
            TOP REGION: SECTION LABEL & MAIN HEADING
            ═══════════════════════════════════════════════════════════════════ */}
        <div
          ref={headerRef}
          className="text-center max-w-2xl mx-auto pt-1 sm:pt-2"
        >
          {/* Small Section Label */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#BB9355]/30 shadow-xs mb-2 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#BB9355] animate-pulse" />
            <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#081D3A]">
              IBCC EQUIVALENCE
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-xl sm:text-3xl lg:text-[40px] font-black tracking-tight text-[#081D3A] leading-[1.15] mb-1.5 sm:mb-2">
            International Education.{" "}
            <span className="text-[#BB9355]">Recognised in Pakistan.</span>
          </h2>

          {/* Introductory Paragraph */}
          <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed max-w-lg mx-auto font-medium">
            The Western Australian Curriculum offers pathways to SSC and HSSC
            equivalence through IBCC, subject to prescribed requirements.
          </p>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            MIDDLE REGION: DUAL FLAGPOLES & EQUIVALENCE STAGE
            ═══════════════════════════════════════════════════════════════════ */}
        <div className="flex-1 w-full flex items-center justify-between my-1 sm:my-2">
          {/* ── LEFT RIG: AUSTRALIA FLAGPOLE ── */}
          <div className="relative h-[min(46vh,360px)] flex items-end shrink-0 pl-1 sm:pl-3">
            <div
              ref={auRigRef}
              className="flag-rig-container relative h-full w-[calc(var(--fw)+12px)] flex items-end justify-start"
            >
              {/* Metallic Silver-Titanium Flagpole */}
              <div className="absolute left-0 top-0 bottom-0 w-2.5 rounded-full shadow-md z-10 bg-gradient-to-r from-[#64748B] via-[#F1F5F9] to-[#475569]">
                {/* Gold Finial Sphere at Top */}
                <span
                  className="absolute left-1/2 -top-3 w-4 h-4 -ml-2 rounded-full shadow-[0_0_10px_rgba(187,147,85,0.7)]"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #FFE89E, #BB9355 60%, #78531D)",
                  }}
                />

                {/* Flagpole Base at Floor */}
                <span
                  className="absolute left-1/2 -bottom-2 w-8 h-2.5 -ml-4 rounded-full"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 30%, #94A3B8, #081D3A 75%)",
                  }}
                />
              </div>

              {/* Hoisting Flag Wrapper (Climbs the pole) */}
              <div
                ref={auWrapRef}
                className="absolute left-3 top-0 w-[var(--fw)] h-[var(--fh)] will-change-transform z-20"
                style={{ transform: "translateY(0)" }}
              >
                {/* Folded Cloth Bundle (Initial state) */}
                <div
                  ref={auBundleRef}
                  className="absolute left-0 top-0 w-4 h-[var(--fh)] rounded-r-md shadow-md z-30 origin-left"
                  style={{
                    background:
                      "linear-gradient(180deg, #00247D 0 40%, #FFFFFF 40% 60%, #CF142B 60% 100%)",
                    borderLeft: "2px solid #BB9355",
                  }}
                />

                {/* Australian National Flag (Unfurls outward) */}
                <div
                  ref={auFlagRef}
                  className="absolute inset-0 w-full h-full overflow-hidden origin-left"
                >
                  <AustraliaFlag isWaving={isWaving} />
                </div>
              </div>
            </div>
          </div>

          {/* ── CENTER AREA: PATHWAY CONNECTOR & EQUIVALENCE CARDS ── */}
          <div className="flex-1 max-w-2xl mx-2 sm:mx-6 flex flex-col items-center justify-center">
            {/* Golden Pathway Line & Country Labels */}
            <EquivalencePathway
              pathwayRef={pathwayWrapRef}
              pathSvgRef={pathSvgRef}
              labelsRef={labelsRef}
            />

            {/* The Two Equivalence Cards (Side by Side on Desktop) */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 mt-1 sm:mt-2">
              {/* First Equivalence Card: Year 10 SSC */}
              <EquivalenceCard
                id="ssc-card"
                refCard={card1Ref}
                tag="YEAR 10"
                level="SSC"
                group="Science Group"
                description="For eligible students completing the prescribed SCSA Year 10 programme."
                accentColor="#214B82"
                badgeBg="#EFF6FF"
                badgeTextColor="#1E40AF"
              />

              {/* Second Equivalence Card: Years 11–12 WACE HSSC */}
              <EquivalenceCard
                id="hssc-card"
                refCard={card2Ref}
                tag="YEARS 11–12 · WACE"
                level="HSSC"
                group="Relevant Academic Group"
                description="Based on prescribed WACE subjects and assessment requirements."
                accentColor="#065F46"
                badgeBg="#ECFDF5"
                badgeTextColor="#065F46"
              />
            </div>
          </div>

          {/* ── RIGHT RIG: PAKISTAN FLAGPOLE ── */}
          <div className="relative h-[min(46vh,360px)] flex items-end shrink-0 pr-1 sm:pr-3">
            <div
              ref={pkRigRef}
              className="flag-rig-container relative h-full w-[calc(var(--fw)+12px)] flex items-end justify-end"
            >
              {/* Metallic Silver-Titanium Flagpole */}
              <div className="absolute right-0 top-0 bottom-0 w-2.5 rounded-full shadow-md z-10 bg-gradient-to-r from-[#64748B] via-[#F1F5F9] to-[#475569]">
                {/* Gold Finial Sphere at Top */}
                <span
                  className="absolute left-1/2 -top-3 w-4 h-4 -ml-2 rounded-full shadow-[0_0_10px_rgba(187,147,85,0.7)]"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #FFE89E, #BB9355 60%, #78531D)",
                  }}
                />

                {/* Flagpole Base at Floor */}
                <span
                  className="absolute left-1/2 -bottom-2 w-8 h-2.5 -ml-4 rounded-full"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 30%, #94A3B8, #081D3A 75%)",
                  }}
                />
              </div>

              {/* Hoisting Flag Wrapper (Climbs the pole) */}
              <div
                ref={pkWrapRef}
                className="absolute right-3 top-0 w-[var(--fw)] h-[var(--fh)] will-change-transform z-20"
                style={{ transform: "translateY(0)" }}
              >
                {/* Folded Cloth Bundle (Initial state) */}
                <div
                  ref={pkBundleRef}
                  className="absolute right-0 top-0 w-4 h-[var(--fh)] rounded-l-md shadow-md z-30 origin-right"
                  style={{
                    background:
                      "linear-gradient(180deg, #FFFFFF 0 35%, #065F46 35% 100%)",
                    borderRight: "2px solid #BB9355",
                  }}
                />

                {/* Pakistan National Flag (Unfurls outward) */}
                <div
                  ref={pkFlagRef}
                  className="absolute inset-0 w-full h-full overflow-hidden origin-right"
                >
                  <PakistanFlag isWaving={isWaving} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════
            LOWER REGION: MANDATORY DISCLAIMER & CTA BUTTON
            ═══════════════════════════════════════════════════════════════════ */}
        <div
          ref={footerRef}
          className="flex flex-col items-center justify-center text-center pb-1 sm:pb-2 max-w-xl mx-auto"
        >
          {/* Mandatory Educational Disclaimer */}
          <p className="text-[10.5px] sm:text-xs text-[#64748B] font-medium leading-relaxed max-w-md mx-auto mb-2">
            Equivalence is subject to IBCC criteria and is not automatically conferred.
          </p>

          {/* Primary Call to Action Button */}
          <Link
            to={ctaUrl}
            className="cta-gold-sweep inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wider uppercase bg-gradient-to-r from-[#081D3A] via-[#102A4E] to-[#081D3A] text-white border border-[#BB9355]/40 shadow-[0_8px_20px_rgba(8,29,58,0.22)] hover:shadow-[0_12px_28px_rgba(187,147,85,0.32)] hover:border-[#BB9355] transition-all group"
            style={{ color: "#FFFFFF" }}
          >
            <span className="text-white font-bold">EXPLORE IBCC EQUIVALENCE</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#BB9355] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ── MINIMAL SCROLL PROGRESS / HOIST INDICATOR ── */}
        <div
          ref={scrollCueRef}
          className="absolute left-1/2 bottom-2 sm:bottom-3 -translate-x-1/2 flex flex-col items-center gap-0.5 z-30 pointer-events-none"
        >
          <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono text-[#64748B] font-bold">
            <span
              ref={hoistPctRef}
              className="text-[#BB9355] font-black text-xs font-mono"
            >
              0%
            </span>
            <span className="uppercase tracking-widest text-[9px]">hoisted</span>
          </div>
          <div className="w-3.5 h-6 rounded-full border border-[#94A3B8]/60 flex justify-center pt-1">
            <span className="scroll-cue-dot w-1 h-1.5 rounded-full bg-[#BB9355]" />
          </div>
        </div>
      </div>
    </section>
  );
}
