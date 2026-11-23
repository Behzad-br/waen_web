import React, { useState } from "react";
import { motion } from "framer-motion";
import { coreServices, targetAudience, brandColors } from "../data/waenData";
import SectionLabel from "../components/SectionLabel";
import {
  BookOpen,
  Building,
  Users,
  CalendarCheck,
  ClipboardCheck,
  Microscope,
  Globe,
  Compass,
  GraduationCap,
  HeartHandshake,
  School,
  Award,
  UserCheck,
  Building2,
  Globe2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const serviceIcons = {
  BookOpen,
  Building,
  Users,
  CalendarCheck,
  ClipboardCheck,
  Microscope,
  Globe,
  Compass,
};

const audienceIcons = {
  GraduationCap,
  HeartHandshake,
  School,
  Award,
  UserCheck,
  Building2,
  Globe2,
};

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <section
      id="what-we-offer"
      className="py-24 sm:py-32 relative overflow-hidden bg-[#FAF7FD]"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <SectionLabel label="CORE OFFERINGS & AUDIENCE" index="01" align="left" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#2E113C] mt-2"
            >
              Core Services &amp;{" "}
              <span className="waen-gradient-text">Target Audience</span>
            </motion.h2>
          </div>

          <div className="flex items-center gap-2 bg-white p-1.5 rounded-full border border-[rgba(110,48,143,0.15)] shadow-sm">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-5 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === "all"
                  ? "bg-[#6E308F] text-white shadow-md"
                  : "text-[#5A4F63] hover:text-[#2E113C]"
              }`}
            >
              Side-by-Side
            </button>
            <button
              onClick={() => setActiveTab("services")}
              className={`px-5 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === "services"
                  ? "bg-[#6E308F] text-white shadow-md"
                  : "text-[#5A4F63] hover:text-[#2E113C]"
              }`}
            >
              Services (8)
            </button>
            <button
              onClick={() => setActiveTab("audience")}
              className={`px-5 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === "audience"
                  ? "bg-[#6E308F] text-white shadow-md"
                  : "text-[#5A4F63] hover:text-[#2E113C]"
              }`}
            >
              Audience (7)
            </button>
          </div>
        </div>

        {/* ── Two-Column High-Impact Comparative Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Our Core Services (7 Cols) */}
          {(activeTab === "all" || activeTab === "services") && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`${
                activeTab === "services" ? "lg:col-span-12" : "lg:col-span-7"
              } bg-white rounded-3xl p-6 sm:p-8 border border-[rgba(110,48,143,0.15)] shadow-xl`}
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4EBF7] text-[#6E308F] flex items-center justify-center font-bold">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#2E113C] tracking-tight">
                      Our Core Services
                    </h3>
                    <p className="text-xs font-mono text-[#8A57A6]">
                      8 INTEGRATED ACADEMIC CAPABILITIES
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#6E308F] bg-[#FAF7FD] px-3 py-1 rounded-full border border-purple-200">
                  SERVICES // 01–08
                </span>
              </div>

              <div
                className={`grid ${
                  activeTab === "services"
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                    : "grid-cols-1 sm:grid-cols-2"
                } gap-4`}
              >
                {coreServices.map((srv, idx) => {
                  const Icon = serviceIcons[srv.icon] || BookOpen;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#FAF7FD] border border-[rgba(110,48,143,0.08)] hover:border-[#6E308F] hover:bg-white transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md"
                    >
                      <div>
                        <div className="w-8 h-8 rounded-lg bg-white group-hover:bg-[#6E308F] group-hover:text-white text-[#6E308F] flex items-center justify-center mb-3 shadow-inner transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="text-sm font-black text-[#2E113C] leading-snug mb-1 group-hover:text-[#6E308F] transition-colors">
                          {srv.title}
                        </h4>
                        <p className="text-xs text-[#6F6875] leading-relaxed">
                          {srv.description}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-gray-200/50 flex items-center justify-between text-[10px] font-mono font-bold text-[#8A57A6]">
                        <span>{srv.category}</span>
                        <span>0{idx + 1}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Column 2: Our Target Audience (5 Cols) */}
          {(activeTab === "all" || activeTab === "audience") && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`${
                activeTab === "audience" ? "lg:col-span-12" : "lg:col-span-5"
              } bg-gradient-to-br from-[#361547] via-[#4D1B68] to-[#6E308F] text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden`}
            >
              {/* Subtle background circuit lines */}
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #FFFFFF, #FFFFFF 10px, transparent 10px, transparent 20px)",
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-purple-400/20 pb-5 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center font-bold border border-white/20">
                      <Users className="w-5 h-5 text-[#C084FC]" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        Our Target Audience
                      </h3>
                      <p className="text-xs font-mono text-purple-200">
                        7 BENEFICIARY SEGMENTS
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-white bg-white/10 px-3 py-1 rounded-full border border-white/20">
                    NETWORK
                  </span>
                </div>

                <div
                  className={`grid ${
                    activeTab === "audience"
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                      : "grid-cols-1"
                  } gap-3`}
                >
                  {targetAudience.map((aud, idx) => {
                    const Icon = audienceIcons[aud.icon] || Users;
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/20 transition-all flex items-center gap-3.5 group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white/15 group-hover:bg-[#C084FC] group-hover:text-[#2E113C] text-white flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-black text-white leading-tight">
                            {aud.name}
                          </h4>
                          <p className="text-[11px] text-purple-200/80 leading-snug mt-0.5 truncate">
                            {aud.role}
                          </p>
                        </div>
                        <span className="text-[10px] font-mono text-purple-300 shrink-0">
                          0{idx + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 pt-4 border-t border-purple-400/20 flex items-center justify-between text-xs font-mono text-purple-200">
                  <span>EMPOWERING PAKISTAN</span>
                  <div className="flex items-center gap-1.5 text-white font-bold">
                    <span>EXPLORE ALLIANCES</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
