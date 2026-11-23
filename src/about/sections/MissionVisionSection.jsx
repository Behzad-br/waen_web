import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { brandColors, visionMission, coreValues } from "../data/waenData";
import missionAnimation from "../assets/mission-animation.mp4";
import SectionLabel from "../components/SectionLabel";
import GlassCard from "../components/GlassCard";
import {
  Target,
  Compass,
  CheckCircle2,
  Award,
  ShieldCheck,
  Sparkles,
  Handshake,
  Users,
  TrendingUp,
  Globe,
} from "lucide-react";

const valueIconMap = {
  Award,
  ShieldCheck,
  Sparkles,
  Handshake,
  Users,
  TrendingUp,
  Globe,
};

export default function MissionVisionSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="mission"
      className="py-20 sm:py-28 relative overflow-hidden bg-white"
    >
      <div className="max-w-[1340px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="text-left mb-12">
          <SectionLabel label="VISION, MISSION & VALUES" index="03" align="left" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#2E113C] mt-2"
          >
            Guiding Principles for{" "}
            <span className="waen-gradient-text">Global Excellence</span>
          </motion.h2>
        </div>

        {/* ── Top Row: Vision & Mission Cards ── */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16 items-stretch">
          {/* Vision Card (Left - 5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col"
          >
            <GlassCard
              variant="strong"
              tilt={true}
              className="p-8 sm:p-10 rounded-[32px] shadow-xl border border-[rgba(110,48,143,0.18)] bg-gradient-to-br from-white via-[#FAF7FD] to-[#F4EBF7] h-full flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#6E308F] text-white flex items-center justify-center shadow-lg shadow-purple-900/20 mb-6">
                  <Compass className="w-7 h-7" />
                </div>

                <span className="text-xs font-mono font-bold text-[#8A57A6] uppercase tracking-wider block mb-2">
                  FUTURE DIRECTION
                </span>

                <h3 className="text-2xl sm:text-3xl font-black text-[#2E113C] tracking-tight mb-4">
                  Our Vision
                </h3>

                <p className="text-base sm:text-lg leading-relaxed text-[#5A4F63] font-medium">
                  {visionMission.vision}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[rgba(110,48,143,0.12)] flex items-center gap-2 text-xs font-mono text-[#6E308F] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#6E308F]" />
                <span>INNOVATION · QUALITY · ACADEMIC EXCELLENCE</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Mission Card (Right - 7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col"
          >
            <GlassCard
              variant="strong"
              tilt={true}
              className="p-8 sm:p-10 rounded-[32px] shadow-xl border border-[rgba(110,48,143,0.18)] bg-white h-full flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#361547] text-white flex items-center justify-center shadow-lg shadow-purple-950/20 mb-6">
                  <Target className="w-7 h-7 text-[#C084FC]" />
                </div>

                <span className="text-xs font-mono font-bold text-[#8A57A6] uppercase tracking-wider block mb-2">
                  STRATEGIC MANDATE
                </span>

                <h3 className="text-2xl sm:text-3xl font-black text-[#2E113C] tracking-tight mb-4">
                  Our Mission
                </h3>

                {/* Looping Morph Animation: Portfolio -> Graduation Cap */}
                <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-[#FAF7FD] to-[#F5EFFB] border border-[rgba(181,151,197,0.3)] shadow-xs flex flex-col sm:flex-row items-center gap-4">
                  <div className="relative w-36 h-28 rounded-xl overflow-hidden shadow-md border-2 border-white shrink-0 bg-[#795290]">
                    <video
                      src={missionAnimation}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#6E308F] bg-white px-2 py-0.5 rounded-full border border-purple-200">
                      Curriculum to Graduation
                    </span>
                    <h4 className="text-sm font-black text-[#2E113C] mt-1 mb-0.5">
                      Academic Transformation
                    </h4>
                    <p className="text-xs text-[#554D5C] leading-relaxed">
                      Bridging professional teaching standards and curriculum delivery into recognized student graduation milestones.
                    </p>
                  </div>
                </div>

                {/* 5 Mission Action Points */}
                <div className="space-y-3.5">
                  {visionMission.missionPoints.map((point, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF7FD] transition-colors"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#F4EBF7] text-[#6E308F] flex items-center justify-center shrink-0 mt-0.5 border border-purple-200">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <p className="text-sm sm:text-base text-[#4A3F55] font-semibold leading-relaxed">
                        {point}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* ── Bottom Section: Our Core Values Grid (7 Values) ── */}
        <div className="mt-8 pt-12 border-t border-[rgba(110,48,143,0.15)]">
          <div className="flex flex-wrap items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-mono font-bold text-[#6E308F] uppercase tracking-[0.25em] block mb-2">
                ORGANIZATIONAL FOUNDATION
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#2E113C] tracking-tight">
                Our Core Values
              </h3>
            </div>
            <p className="text-sm text-[#7A7282] max-w-md font-medium">
              Principles guiding institutional governance, curriculum integrity, and student development across WAEN.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {coreValues.map((val, idx) => {
              const IconComponent = valueIconMap[val.icon] || Award;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl bg-white border border-[rgba(110,48,143,0.14)] shadow-[0_10px_25px_rgba(54,21,71,0.05)] hover:shadow-[0_15px_35px_rgba(110,48,143,0.14)] hover:border-[#6E308F] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#F4EBF7] text-[#6E308F] flex items-center justify-center mb-4 border border-purple-200">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-black text-[#2E113C] mb-2 tracking-tight">
                      {val.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#6F6875] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono font-bold text-[#8A57A6]">
                    <span>VALUE 0{idx + 1}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6E308F]" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
