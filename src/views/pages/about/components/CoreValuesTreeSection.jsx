import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  ShieldCheck,
  Sparkles,
  Handshake,
  UserCheck,
  TrendingUp,
  Globe,
  Compass,
  CheckCircle2,
  ChevronRight,
  X,
  GraduationCap,
  Scale,
  Scroll,
  Lightbulb,
  BarChart3,
} from "lucide-react";
import waenEmblem from "../assets/waen-emblem.png";
import majesticTreeImg from "../assets/waen-tree-transparent.webp";

// 7 Core Values mapped to the Tree Diagram in WAEN Color Palette
// Prominent symmetrical layout: 1 Top Center, 3 Left Column, 3 Right Column
const treeValues = [
  {
    id: "academic",
    title: "Academic Standards",
    badge: "Excellence",
    icon: GraduationCap,
    accentColor: "#DFBE7A",
    iconBg: "bg-gradient-to-tr from-[#361547] to-[#6E308F]",
    desc: "Upholding the highest standards of teaching, learning, and academic achievement benchmarked to the Western Australian Curriculum.",
    details: [
      "Rigorous quality assurance across partner institutions",
      "Standardized Western Australian assessment protocols",
      "Teacher pedagogical certification and oversight",
    ],
    // Desktop layout position (Top Center)
    desktopPos: "top-[4px] left-1/2 -translate-x-1/2 w-[270px] sm:w-[280px]",
    branchTarget: { x: 600, y: 95 },
    emoji: "🎓",
  },
  {
    id: "curriculum",
    title: "Curriculum Delivery",
    badge: "Collaboration",
    icon: Scroll,
    accentColor: "#DFBE7A",
    iconBg: "bg-gradient-to-tr from-[#2E113C] to-[#7B439B]",
    desc: "Working closely with schools, educators, and international partners to foster mutual success and pedagogical integrity.",
    details: [
      "Full syllabus alignment and lesson plan guidance",
      "Teacher-to-teacher international exchange networks",
      "Continuous pedagogical resource updates",
    ],
    // Left Column: Top
    desktopPos: "top-[20px] left-[10px] xl:left-[24px] w-[260px] xl:w-[280px]",
    branchTarget: { x: 360, y: 90 },
    emoji: "📜",
  },
  {
    id: "integrity",
    title: "Integrity",
    badge: "Governance",
    icon: Scale,
    accentColor: "#DFBE7A",
    iconBg: "bg-gradient-to-tr from-[#361547] to-[#B8873D]",
    desc: "Operating with transparency, ethical standards, and accountability in all educational endeavors and institutional partnerships.",
    details: [
      "Ethical audit and institutional accountability",
      "Transparent accreditation criteria for partner schools",
      "Fairness, equity, and student-first governance",
    ],
    // Right Column: Top
    desktopPos: "top-[20px] right-[10px] xl:right-[24px] w-[260px] xl:w-[280px]",
    branchTarget: { x: 840, y: 90 },
    emoji: "⚖️",
  },
  {
    id: "student",
    title: "Student-Centred Learning",
    badge: "Empowerment",
    icon: UserCheck,
    accentColor: "#DFBE7A",
    iconBg: "bg-gradient-to-tr from-[#361547] to-[#8A57A6]",
    desc: "Placing the needs, development, and well-being of students at the heart of our international educational framework.",
    details: [
      "Holistic emotional, social, and academic nurturing",
      "Personalized learning pathways for diverse abilities",
      "Global university matriculation readiness",
    ],
    // Left Column: Middle
    desktopPos: "top-[195px] left-[10px] xl:left-[24px] w-[260px] xl:w-[280px]",
    branchTarget: { x: 340, y: 260 },
    emoji: "👨‍🎓",
  },
  {
    id: "innovation",
    title: "Innovation",
    badge: "Discovery",
    icon: Lightbulb,
    accentColor: "#DFBE7A",
    iconBg: "bg-gradient-to-tr from-[#6E308F] to-[#DFBE7A]",
    desc: "Embracing creative and modern pedagogical solutions, digital tools, and active inquiry to accelerate student learning outcomes.",
    details: [
      "Technology-integrated blended classroom models",
      "STEM/STEAM inquiry and problem-solving modules",
      "Next-generation digital examination systems",
    ],
    // Right Column: Middle
    desktopPos: "top-[195px] right-[10px] xl:right-[24px] w-[260px] xl:w-[280px]",
    branchTarget: { x: 860, y: 260 },
    emoji: "💡",
  },
  {
    id: "global",
    title: "Global Perspective",
    badge: "Worldwide",
    icon: Globe,
    accentColor: "#DFBE7A",
    iconBg: "bg-gradient-to-tr from-[#2E113C] to-[#6E308F]",
    desc: "Preparing students to become confident, capable global citizens in an interconnected world with international recognition.",
    details: [
      "Western Australian Certificate of Education (WACE) pathway",
      "Cross-cultural global citizenship competencies",
      "Recognition by leading universities across the world",
    ],
    // Left Column: Bottom
    desktopPos: "top-[370px] left-[10px] xl:left-[24px] w-[260px] xl:w-[280px]",
    branchTarget: { x: 360, y: 430 },
    emoji: "🌐",
  },
  {
    id: "improvement",
    title: "Continuous Improvement",
    badge: "Growth",
    icon: BarChart3,
    accentColor: "#DFBE7A",
    iconBg: "bg-gradient-to-tr from-[#361547] to-[#B8873D]",
    desc: "Striving for ongoing improvement in curriculum delivery, teacher training, and institutional performance benchmark cycles.",
    details: [
      "Quarterly performance & learning outcome benchmarking",
      "Accredited professional development (CPD) modules",
      "Institutional feedback loops and curriculum audits",
    ],
    // Right Column: Bottom
    desktopPos: "top-[370px] right-[10px] xl:right-[24px] w-[260px] xl:w-[280px]",
    branchTarget: { x: 840, y: 430 },
    emoji: "📈",
  },
];

// Floating Tree Artifacts (Golden open books, graduation caps, scrolls, wisdom lanterns)
const floatingArtifacts = [
  {
    id: "art-cap-crown",
    emoji: "🎓",
    label: "Academic Standards",
    pos: "top-[16%] left-[50%] -translate-x-1/2",
    size: "text-lg sm:text-xl",
    glow: "shadow-[0_0_20px_rgba(223,190,122,0.9)]",
    animDuration: 4.2,
    animDelay: 0,
    targetVal: "academic",
  },
  {
    id: "art-book-curriculum",
    emoji: "📖",
    label: "Curriculum Delivery",
    pos: "top-[27%] left-[27%]",
    size: "text-base sm:text-lg",
    glow: "shadow-[0_0_18px_rgba(253,230,138,0.9)]",
    animDuration: 4.8,
    animDelay: 0.6,
    targetVal: "curriculum",
  },
  {
    id: "art-scales-integrity",
    emoji: "⚖️",
    label: "Integrity",
    pos: "top-[27%] right-[27%]",
    size: "text-base sm:text-lg",
    glow: "shadow-[0_0_18px_rgba(223,190,122,0.85)]",
    animDuration: 5.2,
    animDelay: 1.2,
    targetVal: "integrity",
  },
  {
    id: "art-diploma-student",
    emoji: "📜",
    label: "Student-Centred Learning",
    pos: "top-[43%] left-[28%]",
    size: "text-base sm:text-lg",
    glow: "shadow-[0_0_18px_rgba(253,230,138,0.85)]",
    animDuration: 4.5,
    animDelay: 0.3,
    targetVal: "student",
  },
  {
    id: "art-light-innovation",
    emoji: "💡",
    label: "Innovation",
    pos: "top-[43%] right-[28%]",
    size: "text-base sm:text-lg",
    glow: "shadow-[0_0_18px_rgba(253,230,138,0.95)]",
    animDuration: 4.9,
    animDelay: 0.9,
    targetVal: "innovation",
  },
  // Ambient mini-books tucked in foliage leaves
  {
    id: "art-ambient-book-1",
    emoji: "📖",
    label: "Open Book of Knowledge",
    pos: "top-[35%] left-[39%]",
    size: "text-sm sm:text-base",
    glow: "shadow-[0_0_14px_rgba(253,230,138,0.8)]",
    animDuration: 3.8,
    animDelay: 0.4,
    targetVal: "curriculum",
  },
  {
    id: "art-ambient-cap-2",
    emoji: "🎓",
    label: "Graduate Scholar",
    pos: "top-[35%] right-[39%]",
    size: "text-sm sm:text-base",
    glow: "shadow-[0_0_14px_rgba(223,190,122,0.8)]",
    animDuration: 4.4,
    animDelay: 1.1,
    targetVal: "academic",
  },
];

// Falling Leaves Animation Data — Distributed across the ENTIRE section width in graceful slow-motion
const fallingLeaves = [
  { id: "leaf-1", x: "3%", delay: 0.2, duration: 18.5, size: 22, color: "#DFBE7A", drift: 45 },
  { id: "leaf-2", x: "8%", delay: 4.5, duration: 22.0, size: 17, color: "#FDE68A", drift: -35 },
  { id: "leaf-3", x: "14%", delay: 1.8, duration: 19.5, size: 24, color: "#C99E5C", drift: 50 },
  { id: "leaf-4", x: "19%", delay: 7.2, duration: 24.0, size: 16, color: "#8A57A6", drift: -40 },
  { id: "leaf-5", x: "25%", delay: 2.6, duration: 20.5, size: 20, color: "#DFBE7A", drift: 35 },
  { id: "leaf-6", x: "31%", delay: 9.0, duration: 23.0, size: 25, color: "#6E308F", drift: -45 },
  { id: "leaf-7", x: "36%", delay: 0.5, duration: 17.5, size: 18, color: "#FDE68A", drift: 40 },
  { id: "leaf-8", x: "42%", delay: 5.8, duration: 21.0, size: 22, color: "#DFBE7A", drift: -30 },
  { id: "leaf-9", x: "47%", delay: 11.2, duration: 25.0, size: 15, color: "#9333EA", drift: 35 },
  { id: "leaf-10", x: "53%", delay: 3.4, duration: 18.0, size: 26, color: "#DFBE7A", drift: -40 },
  { id: "leaf-11", x: "58%", delay: 8.5, duration: 22.5, size: 19, color: "#FDE68A", drift: 50 },
  { id: "leaf-12", x: "64%", delay: 1.2, duration: 19.0, size: 21, color: "#C99E5C", drift: -35 },
  { id: "leaf-13", x: "69%", delay: 6.7, duration: 23.5, size: 17, color: "#8A57A6", drift: 40 },
  { id: "leaf-14", x: "75%", delay: 10.0, duration: 20.0, size: 23, color: "#DFBE7A", drift: -45 },
  { id: "leaf-15", x: "81%", delay: 2.1, duration: 21.5, size: 16, color: "#FDE68A", drift: 35 },
  { id: "leaf-16", x: "86%", delay: 7.8, duration: 24.5, size: 25, color: "#6E308F", drift: -50 },
  { id: "leaf-17", x: "91%", delay: 4.0, duration: 19.8, size: 20, color: "#DFBE7A", drift: 40 },
  { id: "leaf-18", x: "96%", delay: 11.8, duration: 22.0, size: 18, color: "#FDE68A", drift: -30 },
];

export default function CoreValuesTreeSection() {
  const [activeValue, setActiveValue] = useState(null);
  const [hoveredValue, setHoveredValue] = useState(null);

  return (
    <section className="py-5 sm:py-6 lg:py-8 relative overflow-hidden bg-gradient-to-b from-[#FAF7FD] via-[#FFFFFF] to-[#FAF7FD] border-t border-b border-[rgba(181,151,197,0.25)]">
      {/* ── Background Celestial Radiance & Full-Width Slow-Motion Leaves ── */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Soft Lavender / Plum Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(110,48,143,0.08)_0%,rgba(223,190,122,0.06)_40%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(54,21,71,0.06)_0%,transparent_70%)] blur-2xl" />

        {/* Sacred Geometry Astrolabe Rings in Brand Gold & Purple */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[920px] opacity-25">
          <svg className="w-full h-full animate-spin-slow" viewBox="0 0 880 880" fill="none" style={{ animationDuration: "160s" }}>
            <circle cx="440" cy="440" r="410" stroke="#DFBE7A" strokeWidth="1" strokeDasharray="6 8" />
            <circle cx="440" cy="440" r="340" stroke="#8A57A6" strokeWidth="1" strokeDasharray="4 6" opacity="0.6" />
            <circle cx="440" cy="440" r="260" stroke="#DFBE7A" strokeWidth="1.2" opacity="0.4" />
            <circle cx="440" cy="440" r="180" stroke="#6E308F" strokeWidth="0.8" opacity="0.5" />
            <line x1="440" y1="30" x2="440" y2="850" stroke="#DFBE7A" strokeWidth="0.7" strokeDasharray="4 6" opacity="0.3" />
            <line x1="30" y1="440" x2="850" y2="440" stroke="#DFBE7A" strokeWidth="0.7" strokeDasharray="4 6" opacity="0.3" />
          </svg>
        </div>

        {/* Shimmering Golden Starlight Flares */}
        {[
          { top: "12%", left: "14%", size: "w-2 h-2", delay: "0s" },
          { top: "20%", left: "84%", size: "w-2.5 h-2.5", delay: "1.2s" },
          { top: "45%", left: "8%", size: "w-2 h-2", delay: "2.4s" },
          { top: "60%", left: "91%", size: "w-2.5 h-2.5", delay: "0.8s" },
          { top: "82%", left: "16%", size: "w-2 h-2", delay: "1.8s" },
          { top: "86%", left: "84%", size: "w-2.5 h-2.5", delay: "2.8s" },
        ].map((star, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-gradient-to-tr from-amber-200 to-white shadow-[0_0_12px_#FDE68A] animate-pulse ${star.size}`}
            style={{ top: star.top, left: star.left, animationDelay: star.delay, animationDuration: "3.2s" }}
          />
        ))}

        {/* ── Falling Golden & Violet Leaves (Poore Section Me Slow Motion Drift) ── */}
        {fallingLeaves.map((leaf) => (
          <motion.div
            key={leaf.id}
            className="absolute pointer-events-none select-none z-15"
            style={{ left: leaf.x, top: "-50px" }}
            animate={{
              y: ["-50px", "1180px"],
              x: [0, leaf.drift, -leaf.drift * 0.7, leaf.drift * 0.5, 0],
              rotate: [0, 80, 190, 290, 360],
              opacity: [0, 0.95, 0.95, 0.85, 0],
            }}
            transition={{
              duration: leaf.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: leaf.delay,
            }}
          >
            <svg
              width={leaf.size}
              height={leaf.size * 1.5}
              viewBox="0 0 24 36"
              fill="none"
              style={{ filter: "drop-shadow(0 2px 6px rgba(223,190,122,0.5))" }}
            >
              <path
                d="M 12 0 C 22 10, 22 26, 12 36 C 2 26, 2 10, 12 0 Z"
                fill={leaf.color}
                opacity="0.85"
              />
              <path
                d="M 12 4 L 12 32"
                stroke="#FFFFFF"
                strokeWidth="0.8"
                opacity="0.6"
              />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ── Section Header (Our Core Values) ── */}
        <div className="text-center max-w-3xl mx-auto mb-3 sm:mb-4">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl sm:text-2xl lg:text-3xl font-black text-[#2E113C] tracking-tight flex items-center justify-center flex-wrap gap-2 sm:gap-2.5 leading-tight"
          >
            <span>Our Core</span>
            <span className="px-3.5 sm:px-4 py-0.5 sm:py-1 rounded-xl bg-[#6E308F] text-white shadow-[0_6px_16px_rgba(110,48,143,0.3)] border border-[#8A57A6]/40 text-lg sm:text-xl lg:text-2xl inline-block">
              Values
            </span>
          </motion.h2>
        </div>

        {/* ══════════════════════════════════════════════════════════════════════
            DESKTOP REAL MAJESTIC TREE OF KNOWLEDGE SHOWCASE
            Real 3D twisted sculptural trunk, lush golden-purple canopy leaves,
            animated golden sap pulses, central WAEN nexus, and 7 floating cards!
        ══════════════════════════════════════════════════════════════════════ */}
        <div className="hidden lg:block relative max-w-[1340px] mx-auto min-h-[540px] h-[540px]">
          {/* ── 1. The Central Majestic 3D Tree Visual ── */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative w-[480px] h-[480px] flex items-center justify-center"
            >
              {/* Backlight Aurora Halo */}
              <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#6E308F]/15 via-[#DFBE7A]/20 to-transparent blur-3xl pointer-events-none" />

              {/* The Real Transparent PNG Tree of Wisdom */}
              <img
                src={majesticTreeImg}
                alt="WAEN Majestic Tree of Knowledge"
                className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(54,21,71,0.22)]"
              />
            </motion.div>
          </div>

          {/* ── 2. Master Interactive SVG Conduits & Energy Pulses ── */}
          <svg
            className="w-full h-full absolute inset-0 pointer-events-none z-20"
            viewBox="0 0 1200 540"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="goldPulseGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base Holographic Dais Rings */}
            <g id="tree-base-dais">
              <ellipse cx="600" cy="505" rx="160" ry="16" fill="#FAF7FD" stroke="#DFBE7A" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.8" />
              <ellipse cx="600" cy="500" rx="120" ry="12" fill="#F5EFFB" stroke="#8A57A6" strokeWidth="1.2" opacity="0.75" />
              <ellipse cx="600" cy="495" rx="85" ry="9" fill="#FFFFFF" stroke="#C99E5C" strokeWidth="1.5" />
              {/* Vertical light pins */}
              {[-100, -70, -45, -20, 0, 20, 45, 70, 100].map((dx, i) => (
                <line
                  key={`pin-${i}`}
                  x1={600 + dx}
                  y1={500}
                  x2={600 + dx}
                  y2={485 - Math.abs(dx) * 0.08}
                  stroke="#DFBE7A"
                  strokeWidth="1.2"
                  opacity="0.65"
                >
                  <animate
                    attributeName="opacity"
                    values="0.3;0.85;0.3"
                    dur={`${2 + (i % 3) * 0.4}s`}
                    repeatCount="indefinite"
                  />
                </line>
              ))}
            </g>

            {/* Trunk Rising Energy Conduits */}
            <path
              id="trunkPulse1"
              d="M 580 490 C 585 430, 585 360, 600 290"
              stroke="#DFBE7A"
              strokeWidth="2"
              strokeDasharray="5 5"
              fill="none"
              opacity="0.85"
            />
            <circle r="3.5" fill="#FDE68A" filter="url(#goldPulseGlow)">
              <animateMotion repeatCount="indefinite" dur="2.4s">
                <mpath href="#trunkPulse1" />
              </animateMotion>
            </circle>

            <path
              id="trunkPulse2"
              d="M 620 490 C 615 430, 615 360, 600 290"
              stroke="#DFBE7A"
              strokeWidth="2"
              strokeDasharray="5 5"
              fill="none"
              opacity="0.85"
            />
            <circle r="3.5" fill="#FDE68A" filter="url(#goldPulseGlow)">
              <animateMotion repeatCount="indefinite" dur="2.6s" begin="0.8s">
                <mpath href="#trunkPulse2" />
              </animateMotion>
            </circle>

            {/* Branch Energy Pulses to All 7 Cards */}
            {treeValues.map((val) => {
              const isHovered = hoveredValue === val.id;
              const pathId = `branchEnergy-${val.id}`;

              let curveD = `M 600 290 C 600 220, 600 150, 600 95`;
              if (val.id === "curriculum") {
                curveD = `M 600 290 C 520 200, 430 130, 360 90`;
              } else if (val.id === "integrity") {
                curveD = `M 600 290 C 680 200, 770 130, 840 90`;
              } else if (val.id === "student") {
                curveD = `M 600 290 C 500 290, 420 270, 340 260`;
              } else if (val.id === "innovation") {
                curveD = `M 600 290 C 700 290, 780 270, 860 260`;
              } else if (val.id === "global") {
                curveD = `M 600 290 C 500 360, 430 400, 360 430`;
              } else if (val.id === "improvement") {
                curveD = `M 600 290 C 700 360, 770 400, 840 430`;
              }

              return (
                <g key={`conduit-${val.id}`}>
                  <path
                    id={pathId}
                    d={curveD}
                    stroke={isHovered ? "#DFBE7A" : val.accentColor}
                    strokeWidth={isHovered ? "3" : "1.8"}
                    strokeDasharray="5 5"
                    fill="none"
                    opacity={isHovered ? 1 : 0.75}
                    className="transition-all duration-300"
                  />
                  <circle r="3.5" fill="#FDE68A" filter="url(#goldPulseGlow)">
                    <animateMotion repeatCount="indefinite" dur="3s">
                      <mpath href={`#${pathId}`} />
                    </animateMotion>
                  </circle>
                  <circle cx={val.branchTarget.x} cy={val.branchTarget.y} r="5" fill={val.accentColor} />
                  <circle cx={val.branchTarget.x} cy={val.branchTarget.y} r="12" stroke={val.accentColor} strokeWidth="1" strokeDasharray="3 3" opacity="0.6">
                    <animate attributeName="r" values="8;15;8" dur="3s" repeatCount="indefinite" />
                  </circle>
                </g>
              );
            })}
          </svg>

          {/* ── 3. Central Convergence Tree Nexus (WAEN Emblem Nestled in Tree Trunk) ── */}
          <div className="absolute top-[290px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
            {/* Ambient Golden & Violet Radiance */}
            <div className="absolute w-32 h-32 rounded-full bg-gradient-to-tr from-[#DFBE7A]/35 via-[#6E308F]/30 to-transparent blur-xl animate-pulse pointer-events-none" />
            <div
              className="absolute w-24 h-24 rounded-full border-2 border-[#DFBE7A]/50 animate-ping opacity-35 pointer-events-none"
              style={{ animationDuration: "3.5s" }}
            />
            <div className="absolute w-26 h-26 rounded-full border border-[#8A57A6]/40 animate-pulse pointer-events-none" />

            {/* WAEN Center Emblem Orb */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              onClick={() =>
                setActiveValue({
                  title: "WAEN Convergence Core",
                  badge: "Nexus Standard",
                  icon: Award,
                  desc: "The central governing convergence point where the 7 ethical, pedagogical, and quality assurance standards align to deliver Western Australian Curriculum worldwide.",
                  details: [
                    "Unified international accreditation and oversight",
                    "Interconnected academic benchmarks",
                    "Global student mobility framework",
                  ],
                })
              }
              className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-white border-3 border-[#C99E5C] shadow-[0_0_24px_rgba(201,158,92,0.45)] flex items-center justify-center p-1.5 cursor-pointer relative z-20 group"
            >
              <img
                src={waenEmblem}
                alt="WAEN Tree of Knowledge Core"
                className="w-full h-full object-contain filter drop-shadow-xs rounded-full group-hover:rotate-6 transition-transform"
              />
            </motion.div>

            {/* Nexus Core Label */}
            <span className="mt-1 px-2.5 py-0.5 rounded-full text-[8px] font-black tracking-widest uppercase bg-[#2E113C] text-[#DFBE7A] border border-[#DFBE7A]/40 shadow-xs font-mono">
              WAEN CONVERGENCE
            </span>
          </div>

          {/* ── 4. Floating Glowing Educational Artifacts (Open Books, Graduation Caps, Scrolls) ── */}
          {floatingArtifacts.map((item) => {
            const isHovered = hoveredValue === item.targetVal;
            const targetData = treeValues.find((v) => v.id === item.targetVal);

            return (
              <motion.div
                key={item.id}
                className={`absolute z-25 cursor-pointer ${item.pos}`}
                animate={{
                  y: [0, -8, 0],
                  rotate: [-3, 3, -3],
                }}
                transition={{
                  duration: item.animDuration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: item.animDelay,
                }}
                style={{ opacity: 1, visibility: "visible" }}
                whileHover={{ scale: 1.15, rotate: 6 }}
                onMouseEnter={() => setHoveredValue(item.targetVal)}
                onMouseLeave={() => setHoveredValue(null)}
                onClick={() => targetData && setActiveValue(targetData)}
              >
                {/* Glowing Aura Orb */}
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center p-1 transition-all duration-300 backdrop-blur-md border ${
                    isHovered
                      ? "border-[#FDE68A] shadow-[0_0_24px_rgba(253,230,138,0.95)] scale-110"
                      : "border-[#DFBE7A]/50 " + item.glow
                  }`}
                  style={{
                    backgroundColor: "rgba(74, 22, 99, 0.78)",
                  }}
                  title={item.label}
                >
                  <span className={`${item.size} filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] select-none`}>
                    {item.emoji}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {/* ── 5. The 7 Prominent Core Value Cards (Solid #4A1663 + Gold Borders) ── */}
          {treeValues.map((val, idx) => {
            const Icon = val.icon;
            const isHovered = hoveredValue === val.id;

            return (
              <motion.div
                key={val.id}
                className={`absolute z-30 ${val.desktopPos} transform-gpu`}
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 4.5 + (idx % 3) * 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.35,
                }}
                style={{ opacity: 1, visibility: "visible" }}
                onMouseEnter={() => setHoveredValue(val.id)}
                onMouseLeave={() => setHoveredValue(null)}
              >
                <motion.div
                  whileHover={{ scale: 1.03, y: -3 }}
                  className={`p-3 sm:p-3.5 rounded-xl border-2 transition-all duration-300 cursor-pointer group relative overflow-hidden bg-[#4A1663] ${
                    isHovered
                      ? "border-[#FDE68A] shadow-[0_12px_28px_rgba(74,22,99,0.7),0_0_20px_rgba(223,190,122,0.5)]"
                      : "border-[#DFBE7A] shadow-[0_8px_20px_rgba(46,17,60,0.4)]"
                  }`}
                  style={{
                    backgroundColor: "#4A1663",
                    opacity: 1,
                  }}
                  onClick={() => setActiveValue(val)}
                >
                  {/* Top Golden Accent Strip */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#DFBE7A] to-transparent" />

                  {/* Header Row: Emoji/Icon + Badge + Explore Link */}
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#2D0D3D] border border-[#DFBE7A]/60 text-[#FDE68A] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                        <Icon className="w-3.5 h-3.5 text-[#FDE68A]" />
                      </div>
                      <span className="text-[9.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#2A0A3A] text-[#FDE68A] border border-[#DFBE7A]/50">
                        {val.badge}
                      </span>
                    </div>

                    <button
                      className="text-[10px] font-black text-[#FDE68A] flex items-center gap-0.5 group-hover:text-white transition-colors"
                      aria-label="View details"
                    >
                      <span>Explore</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Title & Description: Razor-Sharp High Contrast */}
                  <h3 className="text-xs sm:text-[13px] font-black text-white leading-snug mb-1 group-hover:text-[#FDE68A] transition-colors drop-shadow-2xs line-clamp-1">
                    {val.title}
                  </h3>
                  <p className="text-[10px] sm:text-[10.5px] font-normal text-[#F3E8FF] leading-snug line-clamp-2">
                    {val.desc}
                  </p>

                  {/* Card Footer: Gold WAEN Seal Indicator */}
                  <div className="mt-2 pt-1.5 border-t border-white/20 flex items-center justify-between text-[9.5px] font-bold text-[#F3E8FF]">
                    <span className="flex items-center gap-1 text-[#FDE68A] font-semibold">
                      <CheckCircle2 className="w-3 h-3 text-[#DFBE7A]" />
                      WAEN Standard
                    </span>
                    <span className="text-xs">{val.emoji}</span>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>


        {/* ══════════════════════════════════════════════════════════════════════
            RESPONSIVE TABLET & MOBILE LAYOUT (< 1024px)
            #4A1663 Deep Royal Purple Glassmorphic Floating Cards!
        ══════════════════════════════════════════════════════════════════════ */}
        <div className="lg:hidden flex flex-col gap-6">
          {/* Mobile WAEN Center Nexus Badge with Tree Preview */}
          <div
            className="flex flex-col items-center gap-3 p-6 rounded-3xl border border-[#DFBE7A]/40 shadow-xl text-center"
            style={{
              backgroundColor: "rgba(74, 22, 99, 0.92)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="w-48 h-48 rounded-2xl overflow-hidden p-2 bg-gradient-to-tr from-[#3A104E] to-[#5A1C78] border border-[#DFBE7A]/30 shadow-inner">
              <img src={majesticTreeImg} alt="WAEN Tree" className="w-full h-full object-contain" />
            </div>
            <div className="flex items-center justify-center gap-2 mt-1">
              <div className="w-8 h-8 rounded-full border-2 border-[#DFBE7A] p-0.5 bg-white">
                <img src={waenEmblem} alt="WAEN Emblem" className="w-full h-full object-contain rounded-full" />
              </div>
              <span className="text-sm font-black text-white uppercase tracking-wider">
                WAEN Convergence Tree
              </span>
            </div>
            <p className="text-xs text-[#FDE68A] font-bold">
              7 Guiding Core Values of Educational Excellence
            </p>
          </div>

          {/* 7 Values Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {treeValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={`mobile-${val.id}`}
                  animate={{
                    y: [0, -6, 0],
                  }}
                  transition={{
                    duration: 4 + (idx % 2) * 0.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.25,
                  }}
                  onClick={() => setActiveValue(val)}
                  className="p-5 rounded-2xl border-2 border-[#DFBE7A] shadow-xl transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between bg-[#4A1663]"
                  style={{
                    backgroundColor: "#4A1663",
                    opacity: 1,
                    visibility: "visible",
                  }}
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#DFBE7A] to-transparent" />

                  <div className="flex items-center justify-between mb-3 mt-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#2D0D3D] border border-[#DFBE7A]/50 flex items-center justify-center text-[#FDE68A]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2A0A3A] text-[#FDE68A] border border-[#DFBE7A]/50">
                        {val.badge}
                      </span>
                    </div>
                    <span className="text-xl">{val.emoji}</span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-white mb-1.5">
                      {val.title}
                    </h3>
                    <p className="text-xs font-normal text-[#F3E8FF] leading-relaxed">
                      {val.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs font-bold text-[#FDE68A]">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-[#DFBE7A]" />
                      WAEN Standard
                    </span>
                    <span className="text-xs text-[#FDE68A]">Tap for details →</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Interactive Detail Modal for Deep Dive ── */}
      <AnimatePresence>
        {activeValue && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border-2 border-[#DFBE7A] relative overflow-hidden"
            >
              {/* Top Accent Strip */}
              <div
                className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#DFBE7A] via-[#6E308F] to-[#361547]"
              />

              {/* Close Button */}
              <button
                onClick={() => setActiveValue(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF7FD] hover:bg-[#F5EFFB] flex items-center justify-center text-[#2E113C] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#361547] text-white flex items-center justify-center shadow-md">
                  <activeValue.icon className="w-6 h-6 text-[#DFBE7A]" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#FAF7FD] text-[#6E308F] border border-[rgba(181,151,197,0.3)]">
                    {activeValue.badge}
                  </span>
                  <h3 className="text-xl font-black text-[#2E113C] mt-1">
                    {activeValue.title}
                  </h3>
                </div>
              </div>

              {/* Main Description */}
              <p className="text-sm text-[#554D5C] leading-relaxed mb-6">
                {activeValue.desc}
              </p>

              {/* Pillars List */}
              {activeValue.details && (
                <div className="mb-6 space-y-2.5">
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#6E308F]">
                    Key Quality Assurance Markers:
                  </h4>
                  {activeValue.details.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF7FD] border border-[#F0E6F7]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-[#2E113C] leading-snug">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Footer */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6E308F]">
                  <Award className="w-4 h-4 text-[#DFBE7A]" />
                  WAEN Certified Standard
                </span>
                <button
                  onClick={() => setActiveValue(null)}
                  className="px-5 py-2 rounded-xl bg-[#6E308F] hover:bg-[#582473] text-white text-xs font-black transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
