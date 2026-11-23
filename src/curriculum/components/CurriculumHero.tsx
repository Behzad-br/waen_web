import { useRef } from "react";
import { ArrowDown, Compass, BookOpen, Sparkles } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { curriculumHeroData } from "../data/curriculumData";

interface CurriculumHeroProps {
  onExplore?: (targetId?: string) => void;
}

export default function CurriculumHero({ onExplore }: CurriculumHeroProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sculptureRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Entrance animation sequence (1.2 - 1.5s)
      tl.fromTo(
        ".hero-eyebrow-badge",
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.1 }
      )
        .fromTo(
          ".hero-title-line",
          { opacity: 0, y: 40, skewY: 2 },
          { opacity: 1, y: 0, skewY: 0, duration: 1, stagger: 0.15 },
          "-=0.6"
        )
        .fromTo(
          ".hero-tagline",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.7"
        )
        .fromTo(
          sculptureRef.current,
          { opacity: 0, scale: 0.85, rotationY: -35, rotationX: 15 },
          { opacity: 1, scale: 1, rotationY: 0, rotationX: 0, duration: 1.4, ease: "power2.out" },
          "-=1.1"
        )
        .fromTo(
          ".hero-desc-para",
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.9"
        )
        .fromTo(
          ".hero-cta-btn",
          { opacity: 0, scale: 0.92, y: 15 },
          { opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.12 },
          "-=0.7"
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.4"
        );

      // Scroll Exit: heading shifts slightly backward in Z-depth, sculpture scales gently
      gsap.to(contentRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        },
        y: 80,
        opacity: 0.35,
        scale: 0.96,
        transformPerspective: 1000
      });

      gsap.to(sculptureRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2
        },
        y: 120,
        rotationY: 45,
        scale: 0.9,
        opacity: 0.4
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="curriculum-hero"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-12 px-6 sm:px-10 lg:px-16 overflow-hidden bg-gradient-to-b from-[#FAF9FD] via-[#F4EEFB] to-[#FAF9FD]"
      style={{ perspective: "1200px" }}
    >
      {/* Ambient Atmospheric Glows */}
      <div className="cinematic-glow w-[600px] h-[600px] bg-[#EDE5FA]/70 top-10 -left-40" />
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#DFBE7A]/20 top-20 right-0" />
      <div className="cinematic-glow w-[700px] h-[700px] bg-[#7952C7]/15 -bottom-40 right-1/4" />

      {/* Main Grid: Left Editorial / Right 3D Learning Sculpture */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto">
        {/* Left Column: Editorial Heading & Context */}
        <div ref={contentRef} className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-6">
          {/* Eyebrow */}
          <div className="hero-eyebrow-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EDE5FA]/80 border border-[#7952C7]/20 shadow-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-[#7952C7] animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#432A73]">
              {curriculumHeroData.eyebrow}
            </span>
          </div>

          {/* Main Heading */}
          <h1
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold text-[#21182F] tracking-tight leading-[1.08] mb-6"
          >
            <span className="hero-title-line block">Western Australian</span>
            <span className="hero-title-line block bg-gradient-to-r from-[#7952C7] via-[#5A2775] to-[#432A73] bg-clip-text text-transparent">
              Curriculum
            </span>
          </h1>

          {/* Tagline */}
          <p className="hero-tagline text-xl sm:text-2xl font-semibold text-[#5A2775] mb-6 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#DFBE7A] shrink-0" />
            <span>{curriculumHeroData.tagline}</span>
          </p>

          {/* Description */}
          <div className="hero-desc-para space-y-3 text-base sm:text-lg text-[#605274] leading-relaxed max-w-2xl mb-8">
            <p>
              The Western Australian Curriculum is a government-established education framework developed for schools in Western Australia and delivered internationally through authorised programmes.
            </p>
            <p className="text-sm sm:text-base text-[#605274]/90">
              It provides a structured learning journey from Kindergarten to senior secondary education, developing knowledge, practical skills, critical thinking and readiness for future opportunities.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            <a
              href="#education-pathways"
              onClick={(e) => {
                if (onExplore) {
                  e.preventDefault();
                  onExplore("education-pathways");
                }
              }}
              className="hero-cta-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#7952C7] to-[#5A2775] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#7952C7]/25 hover:shadow-xl hover:shadow-[#7952C7]/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#DFBE7A]" />
              <span>Explore Education Pathways</span>
            </a>
            <a
              href="#learning-areas"
              onClick={(e) => {
                if (onExplore) {
                  e.preventDefault();
                  onExplore("learning-areas");
                }
              }}
              className="hero-cta-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white/90 text-[#432A73] font-semibold text-sm sm:text-base border border-[#7952C7]/20 shadow-sm hover:bg-[#EDE5FA]/70 hover:border-[#7952C7]/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#7952C7]" />
              <span>Discover Learning Areas</span>
            </a>
          </div>
        </div>

        {/* Right Column: 3D Educational Globe / Abstract Learning Sculpture */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <div
            ref={sculptureRef}
            className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full flex items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Outer Orbit Ring 1 */}
            <div
              className="absolute inset-0 rounded-full border-2 border-dashed border-[#7952C7]/30 animate-spin"
              style={{ animationDuration: "35s", transformStyle: "preserve-3d" }}
            />

            {/* Orbit Ring 2 with Angle */}
            <div
              className="absolute inset-4 rounded-full border border-[#DFBE7A]/50"
              style={{
                transform: "rotateX(65deg) rotateY(25deg)",
                transformStyle: "preserve-3d",
                boxShadow: "0 0 25px rgba(223, 190, 122, 0.2)"
              }}
            />

            {/* Orbit Ring 3 Counter Angle */}
            <div
              className="absolute inset-8 rounded-full border border-[#7952C7]/40"
              style={{
                transform: "rotateX(-55deg) rotateY(35deg)",
                transformStyle: "preserve-3d"
              }}
            />

            {/* Central Glowing Core Globe */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-[#361547] via-[#5A2775] to-[#7952C7] p-1 shadow-2xl shadow-[#5A2775]/50 flex items-center justify-center overflow-hidden animate-waen-float">
              {/* Inner Atmospheric Latitude / Longitude Overlay */}
              <div
                className="absolute inset-0 opacity-25 rounded-full"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6) 0%, transparent 60%), repeating-linear-gradient(0deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 18px), repeating-linear-gradient(90deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 18px)"
                }}
              />

              {/* Central Badge */}
              <div className="relative z-10 text-center px-4">
                <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-[#DFBE7A]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="text-white font-bold text-xs uppercase tracking-widest drop-shadow-sm">
                  SCSA Framework
                </div>
                <div className="text-[#EDE5FA] text-[11px] font-medium opacity-90 mt-0.5">
                  K to Senior Secondary
                </div>
              </div>
            </div>

            {/* Orbiting Satellite Milestone Badges */}
            <div
              className="absolute -top-3 right-6 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#7952C7]/20 shadow-md text-xs font-bold text-[#432A73] flex items-center gap-1.5"
              style={{ transform: "translateZ(30px)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              K–10 Standards
            </div>

            <div
              className="absolute bottom-6 -left-4 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#7952C7]/20 shadow-md text-xs font-bold text-[#432A73] flex items-center gap-1.5"
              style={{ transform: "translateZ(40px)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE7A]" />
              WACE & AUSMAT
            </div>

            <div
              className="absolute -bottom-2 right-12 px-3.5 py-1.5 rounded-full bg-[#432A73] text-white shadow-lg text-xs font-bold flex items-center gap-1.5"
              style={{ transform: "translateZ(20px)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
              IBCC Equivalence
            </div>
          </div>
        </div>
      </div>

      {/* Prominent Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="relative z-10 flex flex-col items-center justify-center mt-8 cursor-pointer select-none"
        onClick={() => {
          const el = document.getElementById("government-framework");
          el?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[11px] font-bold tracking-[0.25em] text-[#605274] uppercase mb-2">
          {curriculumHeroData.scrollLabel}
        </span>
        <div className="w-8 h-8 rounded-full border border-[#7952C7]/30 bg-white/80 flex items-center justify-center text-[#7952C7] shadow-xs animate-bounce">
          <ArrowDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
}
