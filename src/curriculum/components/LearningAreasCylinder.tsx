import { useRef, useState, useEffect } from "react";
import {
  BookOpen,
  Binary,
  Atom,
  Globe2,
  Cpu,
  Palette,
  HeartPulse,
  Languages,
  ChevronLeft,
  ChevronRight,
  Info,
  CheckCircle2
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import {
  eightLearningAreasData,
  pakistaniAdditionalSubjects,
  LearningAreaItem
} from "../data/curriculumData";

export default function LearningAreasCylinder() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalCards = eightLearningAreasData.length;
  const angleStep = 360 / totalCards; // 45 degrees
  const radius = 480; // Distance in 3D Z space for clean cylinder curvature

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 1024;
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (isMobile || isReduced) return;

      const ring = ringRef.current;
      if (!ring) return;

      // Pinned ScrollTrigger scrubbing the 360-degree cylindrical rotation
      const totalRotation = 360 - angleStep; // Rotates through all 8 subjects

      const pinTrigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=2200",
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
        onUpdate: (self) => {
          const rawProgress = self.progress;
          const currentRotation = rawProgress * totalRotation;
          gsap.set(ring, { rotationY: -currentRotation });

          const activeIdx = Math.round(currentRotation / angleStep) % totalCards;
          setActiveIndex(activeIdx);
        }
      });

      return () => {
        pinTrigger.kill();
      };
    },
    { scope: containerRef }
  );

  // Manual rotation helper when using previous/next buttons
  const rotateToCard = (targetIndex: number) => {
    const safeIndex = (targetIndex + totalCards) % totalCards;
    setActiveIndex(safeIndex);
    if (ringRef.current && window.innerWidth >= 1024) {
      gsap.to(ringRef.current, {
        rotationY: -(safeIndex * angleStep),
        duration: 0.8,
        ease: "power2.out"
      });
    }
  };

  const getAreaIcon = (iconName: string) => {
    switch (iconName) {
      case "BookOpen":
        return <BookOpen className="w-8 h-8 text-[#7952C7]" />;
      case "Binary":
        return <Binary className="w-8 h-8 text-[#5B3A9B]" />;
      case "Atom":
        return <Atom className="w-8 h-8 text-[#4B2875]" />;
      case "Globe2":
        return <Globe2 className="w-8 h-8 text-[#6E308F]" />;
      case "Cpu":
        return <Cpu className="w-8 h-8 text-[#7B439B]" />;
      case "Palette":
        return <Palette className="w-8 h-8 text-[#8A57A6]" />;
      case "HeartPulse":
        return <HeartPulse className="w-8 h-8 text-[#9B68B8]" />;
      case "Languages":
        return <Languages className="w-8 h-8 text-[#A77CC4]" />;
      default:
        return <BookOpen className="w-8 h-8 text-[#7952C7]" />;
    }
  };

  const currentSubject = eightLearningAreasData[activeIndex];

  return (
    <section
      ref={containerRef}
      id="learning-areas"
      className="relative min-h-screen py-20 px-6 sm:px-10 lg:px-16 bg-[#FAF9FD] overflow-hidden flex flex-col justify-center"
    >
      {/* Cinematic Ambient Glow */}
      <div className="cinematic-glow w-[650px] h-[650px] bg-[#EDE5FA]/70 top-1/4 -right-40" />
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#7952C7]/10 -bottom-20 left-10" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE5FA] text-[#432A73] text-xs font-bold uppercase tracking-wider mb-4 border border-[#7952C7]/20">
            <BookOpen className="w-3.5 h-3.5 text-[#7952C7]" />
            Foundational Knowledge
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21182F] tracking-tight mb-4">
            Broad Learning. Connected Knowledge. Real-World Application.
          </h2>
          <p className="text-base sm:text-lg text-[#605274] leading-relaxed">
            The Western Australian Curriculum provides a broad education through eight learning areas, enabling students to develop knowledge, practical skills and capabilities across different disciplines.
            Rather than focusing solely on individual subjects, the curriculum encourages students to make connections between learning areas, apply their understanding and develop a wider perspective of the world.
          </p>
        </div>

        {/* Desktop 3D Cylindrical Gallery Showcase */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-center min-h-[560px]">
          {/* Left Column: 3D Cylinder Scene (Puneet's Scroll-Rotate Geometry) */}
          <div className="col-span-7 flex justify-center items-center">
            <div className="cylinder-scene">
              <div
                ref={ringRef}
                className="cylinder-ring"
                style={{
                  transformStyle: "preserve-3d"
                }}
              >
                {eightLearningAreasData.map((area: LearningAreaItem, idx: number) => {
                  const cardAngle = idx * angleStep;
                  const isFrontFacing = activeIndex === idx;

                  return (
                    <div
                      key={area.id}
                      onClick={() => rotateToCard(idx)}
                      className={`cylinder-card p-6 flex flex-col justify-between select-none ${
                        isFrontFacing ? "is-active" : "opacity-75 hover:opacity-100"
                      }`}
                      style={{
                        transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                        transformStyle: "preserve-3d"
                      }}
                    >
                      {/* Top Info */}
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="w-8 h-8 rounded-full bg-[#EDE5FA] text-[#7952C7] font-mono font-bold text-xs flex items-center justify-center">
                            {area.number}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7952C7] bg-[#FAF9FD] px-2.5 py-1 rounded-full border border-[#7952C7]/20">
                            Core Area
                          </span>
                        </div>
                        <div className="w-14 h-14 rounded-2xl bg-[#F8F5FC] border border-[#7952C7]/15 flex items-center justify-center mb-4 shadow-xs">
                          {getAreaIcon(area.icon)}
                        </div>
                        <h4 className="text-xl font-bold text-[#21182F] mb-1">
                          {area.title}
                        </h4>
                        <p className="text-xs font-semibold text-[#7952C7] mb-3">
                          {area.tagline}
                        </p>
                        <p className="text-sm text-[#605274] leading-snug">
                          {area.description}
                        </p>
                      </div>

                      {/* Bottom Key Capability Chips */}
                      <div className="pt-3 border-t border-[#7952C7]/15">
                        <div className="text-[10px] uppercase font-bold text-[#432A73] tracking-wider mb-2">
                          Discipline Pillars
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {area.skills.slice(0, 2).map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="text-[10px] font-medium bg-[#EDE5FA] text-[#432A73] px-2 py-0.5 rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Active Subject Adjacent Detail Panel + Manual Navigation */}
          <div className="col-span-5 pl-4">
            <div className="waen-glass-panel p-8 rounded-3xl border-2 border-[#7952C7]/30 shadow-xl bg-white/95 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7952C7] bg-[#EDE5FA] px-3 py-1 rounded-full">
                  Currently Viewing · 0{activeIndex + 1} of 0{totalCards}
                </span>
                {/* Previous / Next Controls */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => rotateToCard(activeIndex - 1)}
                    className="w-9 h-9 rounded-full bg-[#EDE5FA] hover:bg-[#7952C7] hover:text-white text-[#432A73] flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs"
                    aria-label="Previous learning area"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => rotateToCard(activeIndex + 1)}
                    className="w-9 h-9 rounded-full bg-[#EDE5FA] hover:bg-[#7952C7] hover:text-white text-[#432A73] flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs"
                    aria-label="Next learning area"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-[#EDE5FA] flex items-center justify-center shrink-0">
                  {getAreaIcon(currentSubject.icon)}
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-[#21182F]">
                    {currentSubject.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#7952C7]">
                    {currentSubject.tagline}
                  </p>
                </div>
              </div>

              <p className="text-base text-[#605274] leading-relaxed mb-6">
                "{currentSubject.description}"
              </p>

              <div className="pt-4 border-t border-[#7952C7]/15">
                <h5 className="text-xs font-bold text-[#432A73] uppercase tracking-wider mb-3">
                  Core Skills & Capabilities Developed:
                </h5>
                <ul className="space-y-2">
                  {currentSubject.skills.map((skill, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-center gap-2.5 text-sm text-[#605274]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#7952C7]/10 flex items-center justify-between text-xs text-[#605274]">
                <span>Scroll down or use arrows to rotate the 3D cylinder</span>
                <span className="font-mono text-[#7952C7] font-bold">
                  {Math.round((activeIndex + 1) / totalCards * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Responsive Grid / Stacked Card Alternative */}
        <div className="lg:hidden flex flex-col gap-4 mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {eightLearningAreasData.map((area: LearningAreaItem) => (
              <div
                key={area.id}
                className="p-5 rounded-2xl bg-white border border-[#7952C7]/20 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EDE5FA] flex items-center justify-center">
                      {getAreaIcon(area.icon)}
                    </div>
                    <span className="text-xs font-mono font-bold text-[#7952C7]">
                      {area.number}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-[#21182F] mb-1">
                    {area.title}
                  </h4>
                  <p className="text-xs font-medium text-[#7952C7] mb-2">
                    {area.tagline}
                  </p>
                  <p className="text-sm text-[#605274] leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#7952C7]/10 flex flex-wrap gap-1">
                  {area.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-[#EDE5FA] text-[#432A73] px-2 py-0.5 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Subjects for Pakistani Students (Strictly Displayed Separately) */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-[#EDE5FA]/90 via-white to-[#EDE5FA]/90 border-2 border-[#7952C7]/25 shadow-md max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#432A73] text-white flex items-center justify-center">
              <Info className="w-5 h-5 text-[#DFBE7A]" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#7952C7]">
                Jurisdictional Continuity
              </span>
              <h4 className="text-xl font-bold text-[#21182F]">
                {pakistaniAdditionalSubjects.title}
              </h4>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#605274] leading-relaxed mb-6">
            "{pakistaniAdditionalSubjects.text}"
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pakistaniAdditionalSubjects.subjects.map((sub, sIdx) => (
              <div
                key={sIdx}
                className="p-4 rounded-xl bg-white border border-[#7952C7]/20 shadow-xs"
              >
                <div className="font-bold text-[#432A73] mb-1 text-sm sm:text-base">
                  {sub.name}
                </div>
                <div className="text-xs text-[#605274] leading-relaxed">
                  {sub.scope}
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[#605274]/80 italic mt-4 text-center">
            * Note: These two subjects are provided alongside the eight core areas to meet national and IBCC equivalence prerequisites without altering the eight Western Australian core learning areas.
          </p>
        </div>
      </div>
    </section>
  );
}
