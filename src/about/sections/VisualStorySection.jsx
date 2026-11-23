import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Calendar,
  Sparkles,
  ArrowUpRight,
  Plane,
  Award,
  BookOpen,
  Users,
  Compass,
} from "lucide-react";
import { images, brandColors } from "../data/waenData";

// Interactive Journey Milestones (Inspired by the CL16 Race Track Timeline)
const MILESTONES = [
  {
    id: "m1",
    year: "2023",
    date: "OCTOBER 2023",
    city: "ISLAMABAD — PAKISTAN",
    title: "The Bilateral Accord",
    subtitle: "Inaugural Partnership with Western Australia",
    km: "0 KM",
    description:
      "Formal agreement signed to establish WAEN as the premier educational bridge bringing the Western Australian School Curriculum and Standards Authority (SCSA) to Pakistan.",
    image: images.schoolChild,
    tag: "FOUNDATION",
  },
  {
    id: "m2",
    year: "2024",
    date: "MARCH 2024",
    city: "PERTH — WESTERN AUSTRALIA",
    title: "Ministerial Academic Summit",
    subtitle: "Direct SCSA Governance & Curriculum Alignment",
    km: "3,920 KM",
    description:
      "High-level delegation meetings in Perth establishing localized delivery frameworks, teacher certification standards, and direct examination protocols.",
    image: images.perthSkyline,
    tag: "GLOBAL ALLIANCE",
  },
  {
    id: "m3",
    year: "2025",
    date: "JANUARY 2025",
    city: "KARACHI & LAHORE — PAKISTAN",
    title: "1,000+ Educator Certification",
    subtitle: "Inquiry-Based Pedagogy Across Partner Schools",
    km: "5,800 KM",
    description:
      "Comprehensive teacher upskilling programs launched nationwide, equipping educators with Australian classroom strategies and holistic student evaluations.",
    image: images.schoolIAG,
    tag: "UPSKILLING",
  },
  {
    id: "m4",
    year: "2026",
    date: "FORWARD VISION",
    city: "AUSTRALIA & GLOBAL HORIZONS",
    title: "WACE Direct Pathways",
    subtitle: "Kindergarten to Year 12 Global Mobility",
    km: "7,850 KM",
    description:
      "Students in Pakistan graduate with world-recognized Western Australian Certificate of Education (WACE), granting direct entry into premier universities globally.",
    image: images.graduationCap,
    tag: "THE FUTURE",
  },
];

// 4 Bottom Pillar Cards (Like CL16's Training, Preparation, Racing, Off-Season)
const PILLARS = [
  {
    step: "01",
    title: "CURRICULUM",
    subtitle: "SCSA Certified Standards",
    desc: "Rigorous Australian syllabus nurturing critical inquiry, creativity, and STEM leadership from early years to graduation.",
    image: images.schoolSS,
    icon: BookOpen,
  },
  {
    step: "02",
    title: "GOVERNANCE",
    subtitle: "Direct Australian Audits",
    desc: "Uncompromising educational compliance governed in direct collaboration with Western Australian authorities.",
    image: images.campusArchitecture,
    icon: Award,
  },
  {
    step: "03",
    title: "PEDAGOGY",
    subtitle: "Teacher Empowerment",
    desc: "Over 1,000 Pakistani educators trained annually with modern inquiry methodologies and global pedagogy.",
    image: images.schoolIAG,
    icon: Users,
  },
  {
    step: "04",
    title: "PATHWAYS",
    subtitle: "Worldwide University Entry",
    desc: "Seamless university admissions to top Australian and worldwide institutions with recognized WACE credentials.",
    image: images.graduationCap,
    icon: Compass,
  },
];

export default function VisualStorySection() {
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState(0);
  const activeMilestone = MILESTONES[activeMilestoneIndex];

  return (
    <section
      id="community"
      className="relative py-24 sm:py-32 bg-[#FAF7FD] text-[#2E113C] overflow-hidden select-none"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(110, 48, 143, 0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(110, 48, 143, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
      }}
    >
      {/* ── Top Architectural Blueprint Header ── */}
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="flex flex-wrap items-center justify-between border-b border-[rgba(110,48,143,0.15)] pb-5 mb-12 gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2.5 h-2.5 bg-[#6E308F] rotate-45" />
            <span className="text-xs font-mono tracking-[0.25em] text-[#6E308F] font-bold uppercase">
              CHAPTER 04 // THE CHRONICLES OF EXCELLENCE
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-6 font-mono text-[11px] text-[#8A57A6]">
            <span>COORDS: 33.68° N / 115.86° E</span>
            <span>INDEX: [WAEN-SCSA-04]</span>
            <span className="flex items-center gap-1.5 text-[#6E308F] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              LIVE NETWORK
            </span>
          </div>
        </div>
      </div>

      {/* ── Kinetic Typography Marquee Banner #1 (Charles Leclerc Signature Style) ── */}
      <div className="relative w-full overflow-hidden mb-16 py-3 border-y border-[rgba(110,48,143,0.12)] bg-gradient-to-r from-[#361547] via-[#5A2775] to-[#6E308F] text-white shadow-lg">
        {/* Slanted Angular Polygon Cutout */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #FFFFFF, #FFFFFF 10px, transparent 10px, transparent 20px)",
          }}
        />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black italic tracking-tighter uppercase gap-12"
        >
          <span>BEYOND BORDERS // WORLD-CLASS EDUCATION</span>
          <span className="text-purple-300">★</span>
          <span>DISCIPLINE. CURIOSITY. LEADERSHIP</span>
          <span className="text-purple-300">★</span>
          <span>BEYOND BORDERS // WORLD-CLASS EDUCATION</span>
          <span className="text-purple-300">★</span>
          <span>DISCIPLINE. CURIOSITY. LEADERSHIP</span>
          <span className="text-purple-300">★</span>
        </motion.div>
      </div>

      {/* ── Editorial Chapter & Stat Box Grid (The Driver / Origin Story) ── */}
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10 mb-20 sm:mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Framed Editorial Polaroid Photo Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(54,21,71,0.08)] border border-[rgba(110,48,143,0.14)] relative">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#7A7282] uppercase mb-4 border-b border-gray-100 pb-3">
                <span className="font-bold text-[#6E308F]">THE ARCHIVES</span>
                <span>FIG 04.A</span>
              </div>

              {/* Framed Photo with Postage / Polaroid Feel */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-5 shadow-inner group">
                <img
                  src={images.schoolChild}
                  alt="Student Inquiry & Discovery"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E113C]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#6E308F] text-[10px] font-mono font-bold tracking-wider mb-1">
                    INQUIRY LAB
                  </div>
                  <p className="text-sm font-bold drop-shadow">
                    Where curious minds discover international standards.
                  </p>
                </div>
              </div>

              <div className="bg-[#FAF7FD] rounded-xl p-4 border border-[rgba(110,48,143,0.1)]">
                <p className="text-xs text-[#5A4F63] leading-relaxed italic">
                  &ldquo;Education is the bridge between ambition and reality.
                  By instilling Western Australian pedagogy, every Pakistani
                  student learns to think globally and execute decisively.&rdquo;
                </p>
                <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-[#6E308F] font-bold">
                  <span>WAEN ACADEMIC COUNCIL</span>
                  <span>EST. 2023</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Quote & High-Contrast Stat Cards (CL16 Inspired) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4EBF7] border border-[rgba(110,48,143,0.2)] text-[#6E308F] text-xs font-mono font-bold mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>MISSION MANIFESTO</span>
              </div>

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08] mb-6 text-[#2E113C]">
                It is the standard of education that{" "}
                <span className="waen-glow-title italic">
                  makes the difference.
                </span>
              </h3>

              <p className="text-base sm:text-lg text-[#5A4F63] leading-relaxed mb-8">
                WAEN connects the intellectual strength of Pakistan with the
                rigorous curriculum governance of the School Curriculum and
                Standards Authority (SCSA), Government of Western Australia.
              </p>
            </div>

            {/* The CL16 Editorial Stat Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-[rgba(110,48,143,0.15)] pt-6">
              <div className="bg-white p-4 rounded-2xl border border-[rgba(110,48,143,0.12)] shadow-sm">
                <span className="text-[10px] font-mono text-[#7A7282] uppercase block tracking-wider">
                  Partner Schools
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#6E308F] tracking-tight mt-1 block">
                  1,100+
                </span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[rgba(110,48,143,0.12)] shadow-sm">
                <span className="text-[10px] font-mono text-[#7A7282] uppercase block tracking-wider">
                  Trained Faculty
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#6E308F] tracking-tight mt-1 block">
                  1,000+
                </span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[rgba(110,48,143,0.12)] shadow-sm">
                <span className="text-[10px] font-mono text-[#7A7282] uppercase block tracking-wider">
                  Global Reach
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#6E308F] tracking-tight mt-1 block">
                  14+
                </span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[rgba(110,48,143,0.12)] shadow-sm">
                <span className="text-[10px] font-mono text-[#7A7282] uppercase block tracking-wider">
                  Accreditation
                </span>
                <span className="text-2xl sm:text-3xl font-black text-[#361547] tracking-tight mt-1 block">
                  WACE
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── THE INTERACTIVE RACE TRACK / FLIGHT HIGHWAY (CL16 Analogue) ── */}
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10 mb-24 sm:mb-32">
        {/* Milestone Selector Tabs */}
        <div className="flex flex-wrap items-center justify-start sm:justify-center gap-2 sm:gap-4 mb-8">
          {MILESTONES.map((item, idx) => {
            const isActive = idx === activeMilestoneIndex;
            return (
              <button
                key={item.id}
                onClick={() => setActiveMilestoneIndex(idx)}
                className={`px-5 py-2.5 rounded-full font-mono text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-[#6E308F] text-white shadow-[0_8px_20px_rgba(110,48,143,0.35)] scale-105"
                    : "bg-white text-[#5A4F63] border border-[rgba(110,48,143,0.15)] hover:bg-[#F4EBF7]"
                }`}
              >
                <span>{item.year}</span>
                <span className="opacity-60">//</span>
                <span>{item.tag}</span>
              </button>
            );
          })}
        </div>

        {/* High-Tech Circuit / Runway Stage */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#180C26] via-[#241238] to-[#12081C] p-6 sm:p-10 text-white shadow-2xl border border-[rgba(168,85,247,0.25)]">
          {/* Subtle Grid on Runway */}
          <div
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Active Milestone Card & Photo Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 mb-10"
            >
              {/* Photo Card with Floating Tag */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[4/3] border-2 border-purple-400/30 shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
                  <img
                    src={activeMilestone.image}
                    alt={activeMilestone.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                  {/* Top-Right Badge */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-[10px] font-mono text-purple-200">
                    {activeMilestone.km}
                  </div>

                  {/* Bottom Location */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-xs font-mono text-purple-200">
                    <MapPin className="w-3.5 h-3.5 text-[#C084FC]" />
                    <span>{activeMilestone.city}</span>
                  </div>
                </div>
              </div>

              {/* Information Column */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="flex items-center gap-3 font-mono text-xs text-[#C084FC] mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{activeMilestone.date}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black italic tracking-tight mb-2">
                  {activeMilestone.title}
                </h3>

                <h4 className="text-sm sm:text-base font-semibold text-purple-200/80 mb-5">
                  {activeMilestone.subtitle}
                </h4>

                <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6">
                  {activeMilestone.description}
                </p>

                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-purple-300">
                    MILESTONE {activeMilestoneIndex + 1} OF {MILESTONES.length}
                  </span>
                  <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#8A57A6] to-[#C084FC] transition-all duration-500 rounded-full"
                      style={{
                        width: `${
                          ((activeMilestoneIndex + 1) / MILESTONES.length) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* ── THE RUNWAY TRACK WITH ANIMATED GLIDER / VEHICLE ── */}
          <div className="relative pt-6 border-t border-purple-500/20">
            {/* The Runway Asphalt Line */}
            <div className="relative h-12 w-full flex items-center">
              <div className="w-full h-2 bg-[#2D1645] rounded-full relative overflow-hidden border border-purple-400/20">
                {/* Dotted Center Line of Track */}
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, #FFFFFF, #FFFFFF 14px, transparent 14px, transparent 28px)",
                    opacity: 0.35,
                  }}
                />
              </div>

              {/* Interactive Moving Glider / Aircraft Icon on Track */}
              <motion.div
                animate={{
                  left: `${
                    (activeMilestoneIndex / (MILESTONES.length - 1)) * 92 + 2
                  }%`,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-tr from-[#6E308F] to-[#C084FC] flex items-center justify-center text-white shadow-[0_0_20px_#C084FC] border-2 border-white pointer-events-none z-20"
              >
                <Plane className="w-5 h-5 rotate-45" />
              </motion.div>

              {/* 4 Interactive Waypoint Stops */}
              <div className="absolute inset-0 flex justify-between items-center px-4 pointer-events-auto">
                {MILESTONES.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveMilestoneIndex(idx)}
                    className="group relative flex flex-col items-center cursor-pointer"
                    aria-label={`Jump to ${item.year}`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        idx === activeMilestoneIndex
                          ? "bg-white border-[#C084FC] scale-125"
                          : "bg-[#180C26] border-purple-400/40 group-hover:border-white"
                      }`}
                    />
                    <span className="font-mono text-[10px] text-purple-300/80 mt-1.5 group-hover:text-white">
                      {item.year}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom 4 Pillar Cards Row (CL16 Training, Preparation, Racing, Off-Season Style) ── */}
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="flex items-center justify-between mb-8 border-b border-[rgba(110,48,143,0.12)] pb-4">
          <div>
            <span className="text-xs font-mono text-[#6E308F] tracking-[0.2em] font-bold uppercase">
              THE PILLARS OF PERFORMANCE
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#2E113C] tracking-tight mt-1">
              Four Core Dimensions
            </h3>
          </div>
          <span className="hidden sm:inline-block font-mono text-xs text-[#8A57A6]">
            [04.04 // ECOSYSTEM]
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative bg-white rounded-3xl p-5 border border-[rgba(110,48,143,0.14)] shadow-[0_12px_35px_rgba(54,21,71,0.06)] hover:shadow-[0_20px_50px_rgba(110,48,143,0.18)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image with subtle corner zoom */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-5">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2E113C]/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#361547]/80 backdrop-blur-md text-[10px] font-mono text-purple-200 border border-purple-400/20">
                      PHASE {item.step}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[#6E308F] mb-1">
                    <Icon className="w-4 h-4" />
                    <span className="text-xs font-mono font-bold tracking-wider uppercase">
                      {item.subtitle}
                    </span>
                  </div>

                  <h4 className="text-xl font-black text-[#2E113C] tracking-tight group-hover:text-[#6E308F] transition-colors mb-2">
                    {item.title}
                  </h4>

                  <p className="text-xs text-[#6F6875] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-mono font-bold text-[#6E308F]">
                  <span>DISCOVER</span>
                  <div className="w-7 h-7 rounded-full bg-[#F4EBF7] group-hover:bg-[#6E308F] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
