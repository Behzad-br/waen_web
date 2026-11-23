import React from "react";
import { motion } from "framer-motion";
import { whyChooseWAEN, brandColors } from "../data/waenData";
import SectionLabel from "../components/SectionLabel";
import { Award, Users, TrendingUp, ShieldCheck, ChevronRight } from "lucide-react";

const whyIcons = {
  Award: Award,
  Users: Users,
  TrendingUp: TrendingUp,
  ShieldCheck: ShieldCheck,
};

export default function WhyChooseSection() {
  return (
    <section
      id="why-waen"
      className="py-20 sm:py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F8F5F9 50%, #FFFFFF 100%)",
      }}
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        <div className="text-left mb-8">
          <SectionLabel label="WHY CHOOSE WAEN" index="06" align="left" />
          <motion.h2
            initial={{ opacity: 0, y: 25, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-2"
            style={{ color: brandColors.darkHeading }}
          >
            More Than Education{" "}
            <span className="waen-gradient-text block sm:inline">
              A Brighter Future
            </span>
          </motion.h2>
        </div>

        {/* Campus Architecture Card Container */}
        <div className="relative rounded-[32px] overflow-hidden p-2.5 shadow-2xl bg-gradient-to-b from-white/90 to-[#F8F5F9]/85 backdrop-blur-2xl border border-[rgba(181,151,197,0.35)]">
          {/* Background Campus Photo */}
          <div className="relative h-64 sm:h-80 rounded-[26px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1400&q=80"
              alt="Western Australian Partner Campus Architecture"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(46, 17, 60, 0.75) 0%, rgba(46, 17, 60, 0.1) 60%, transparent 100%)",
              }}
            />
          </div>

          {/* 4 Overlapping Glass Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 -mt-16 sm:-mt-20 px-4 pb-4 relative z-20">
            {whyChooseWAEN.map((card, index) => {
              const Icon = whyIcons[card.icon] || Award;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-[22px] bg-white/95 backdrop-blur-xl border border-[rgba(181,151,197,0.35)] shadow-xl flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#F8F5F9] text-[#6E308F] flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-[#2E113C] leading-snug">
                        {card.title}
                      </h4>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#8A57A6] shrink-0 group-hover:translate-x-1 transition-transform" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
