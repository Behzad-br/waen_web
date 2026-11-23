import React from "react";
import { motion } from "framer-motion";
import { leadership, brandColors } from "../data/waenData";
import SectionLabel from "../components/SectionLabel";
import { ArrowRight, Sparkles, Award, GraduationCap, Users } from "lucide-react";

export default function LeadershipSection() {
  const executiveTeam = leadership.filter(
    (member) => member.division === "Executive Leadership"
  );
  const academicTeam = leadership.filter(
    (member) => member.division === "Academic Leadership & Support"
  );

  return (
    <section
      id="leadership"
      className="py-24 sm:py-32 relative overflow-hidden bg-[#FAF7FD] select-none"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        {/* ── Section Header ── */}
        <div className="text-left mb-16">
          <SectionLabel label="OUR TEAM & EXPERTISE" index="01" align="left" />

          <div className="inline-block mt-3 mb-2 px-3.5 py-1 rounded-full bg-[#F4EBF7] border border-[rgba(110,48,143,0.2)] text-[11px] font-mono font-bold text-[#6E308F] uppercase tracking-wider">
            LEADERSHIP. ACADEMIC EXPERTISE. SHARED PURPOSE.
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#2E113C] mt-2 mb-4"
          >
            The People Behind{" "}
            <span className="waen-gradient-text">WAEN</span>
          </motion.h2>

          <p className="text-base sm:text-lg text-[#5A4F63] max-w-3xl leading-relaxed">
            Meet the team connecting schools in Pakistan with Western Australian education through strategic leadership, institutional partnerships and academic support.
          </p>
        </div>

        {/* ── 1. Executive Leadership ── */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[rgba(110,48,143,0.12)]">
            <span className="w-2.5 h-2.5 bg-[#6E308F] rounded-full" />
            <h3 className="text-sm font-mono font-bold text-[#6E308F] uppercase tracking-widest">
              EXECUTIVE LEADERSHIP
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {executiveTeam.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-3xl p-6 sm:p-7 border border-[rgba(110,48,143,0.14)] shadow-md hover:shadow-xl hover:border-[#6E308F] transition-all flex flex-col sm:flex-row gap-6 items-start"
              >
                {/* Photo */}
                <div className="w-32 h-40 sm:w-36 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-[#FAF7FD] border border-purple-200/60 shadow-inner">
                  {leader.image ? (
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-purple-100 text-[#6E308F]">
                      <GraduationCap className="w-10 h-10" />
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#8A57A6] uppercase tracking-wider block mb-1">
                      {leader.specialty}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-black text-[#2E113C] tracking-tight">
                      {leader.name}
                    </h4>
                    <p className="text-xs font-bold text-[#6E308F] mb-3">
                      {leader.role}
                    </p>
                    <p className="text-xs sm:text-sm text-[#6F6875] leading-relaxed">
                      {leader.message}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono font-bold text-[#8A57A6]">
                    <span>EXECUTIVE</span>
                    <div className="w-7 h-7 rounded-full bg-[#FAF7FD] group-hover:bg-[#6E308F] group-hover:text-white text-[#6E308F] flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── 2. Academic Leadership & Support ── */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[rgba(110,48,143,0.12)]">
            <span className="w-2.5 h-2.5 bg-[#8A57A6] rounded-full" />
            <h3 className="text-sm font-mono font-bold text-[#8A57A6] uppercase tracking-widest">
              ACADEMIC LEADERSHIP &amp; SUPPORT
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {academicTeam.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-3xl p-6 sm:p-7 border border-[rgba(110,48,143,0.14)] shadow-md hover:shadow-xl hover:border-[#6E308F] transition-all flex flex-col sm:flex-row gap-6 items-start"
              >
                {/* Photo */}
                <div className="w-32 h-40 sm:w-36 sm:h-44 rounded-2xl overflow-hidden shrink-0 bg-[#FAF7FD] border border-purple-200/60 shadow-inner">
                  {leader.image ? (
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-purple-100 text-[#6E308F]">
                      <GraduationCap className="w-10 h-10" />
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#8A57A6] uppercase tracking-wider block mb-1">
                      {leader.specialty}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-black text-[#2E113C] tracking-tight">
                      {leader.name}
                    </h4>
                    <p className="text-xs font-bold text-[#6E308F] mb-3">
                      {leader.role}
                    </p>
                    <p className="text-xs sm:text-sm text-[#6F6875] leading-relaxed">
                      {leader.message}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-mono font-bold text-[#8A57A6]">
                    <span>ACADEMIC SUPPORT</span>
                    <div className="w-7 h-7 rounded-full bg-[#FAF7FD] group-hover:bg-[#6E308F] group-hover:text-white text-[#6E308F] flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Closing Commitment Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#361547] via-[#4D1B68] to-[#6E308F] text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold uppercase tracking-widest mb-1.5">
              <Sparkles className="w-4 h-4" />
              <span>ONE TEAM. ONE COMMITMENT.</span>
            </div>
            <p className="text-sm sm:text-base text-purple-100 max-w-2xl leading-relaxed">
              Supporting schools in Pakistan through institutional leadership, academic coordination and meaningful engagement with Western Australian education.
            </p>
          </div>

          <a
            href="#contact"
            className="px-6 py-3 rounded-full text-xs font-mono font-bold tracking-wider text-[#361547] bg-white hover:bg-[#FAF7FD] shrink-0 transition-all shadow-md cursor-pointer"
          >
            CONNECT WITH OUR TEAM
          </a>
        </motion.div>
      </div>
    </section>
  );
}
