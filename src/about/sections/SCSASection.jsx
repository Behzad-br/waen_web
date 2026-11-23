import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { brandColors, scsaContent } from "../data/waenData";
import SectionLabel from "../components/SectionLabel";
import GlassCard from "../components/GlassCard";
import {
  ShieldCheck,
  Award,
  Globe2,
  GraduationCap,
  Building2,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

const pillarIcons = [
  ShieldCheck,
  Award,
  Globe2,
  GraduationCap,
];

export default function SCSASection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="scsa"
      className="py-24 sm:py-32 relative overflow-hidden bg-white select-none"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        {/* ── Section Header ── */}
        <div className="text-left mb-16">
          <SectionLabel label="SCSA GOVERNMENT OF WESTERN AUSTRALIA" index="02" align="left" />
          
          <div className="inline-block mt-3 mb-2 px-3.5 py-1 rounded-full bg-[#F4EBF7] border border-[rgba(110,48,143,0.2)] text-[11px] font-mono font-bold text-[#6E308F] uppercase tracking-wider">
            {scsaContent.tagline}
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#2E113C] mt-2 mb-6"
          >
            The Authority Behind{" "}
            <span className="waen-gradient-text">
              Western Australian Education
            </span>
          </motion.h2>

          {/* Who We Are Lead Box */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-6 sm:p-8 rounded-3xl bg-[#FAF7FD] border border-[rgba(110,48,143,0.15)] shadow-sm max-w-4xl"
          >
            <span className="text-xs font-mono font-bold text-[#8A57A6] uppercase tracking-wider block mb-2">
              WHO WE ARE
            </span>
            <p className="text-base sm:text-lg text-[#361547] leading-relaxed font-semibold">
              {scsaContent.whoWeAre}
            </p>
          </motion.div>
        </div>

        {/* ── 4 Statutory Pillars Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {scsaContent.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx] || ShieldCheck;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-3xl bg-white border border-[rgba(110,48,143,0.14)] shadow-md hover:shadow-xl hover:border-[#6E308F] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#F4EBF7] text-[#6E308F] flex items-center justify-center mb-5 border border-purple-200">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="text-[10px] font-mono font-bold text-[#8A57A6] tracking-wider uppercase block mb-1">
                    {pillar.tag}
                  </span>

                  <h3 className="text-lg font-black text-[#2E113C] tracking-tight mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#6F6875] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono font-bold text-[#8A57A6]">
                  <span>PILLAR 0{idx + 1}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6E308F]" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── SCSA & WAEN Pakistan Bilateral Governance Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-white shadow-2xl bg-gradient-to-r from-[#260C38] via-[#4D1B68] to-[#6E308F] border border-purple-400/25"
        >
          {/* Subtle geometric grid backdrop */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #FFFFFF, #FFFFFF 10px, transparent 10px, transparent 20px)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-purple-200 font-bold block mb-2">
                BILATERAL ALLIANCE
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-4 text-white">
                {scsaContent.partnership.title}
              </h3>
              <p className="text-base sm:text-lg text-purple-100 leading-relaxed max-w-3xl">
                {scsaContent.partnership.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
              <a
                href="https://www.scsa.wa.edu.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full text-xs font-bold font-mono tracking-wider text-[#361547] bg-white hover:bg-[#FAF7FD] inline-flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
              >
                <span>VISIT OFFICIAL SCSA</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="#what-we-offer"
                className="px-6 py-3.5 rounded-full text-xs font-bold font-mono tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/25 inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>CURRICULUM PATHWAYS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
