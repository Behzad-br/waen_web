import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { metrics, brandColors } from "../data/waenData";
import SectionLabel from "../components/SectionLabel";
import { Globe, Building, Users, BookOpen } from "lucide-react";

const statIcons = {
  Globe: Globe,
  Building: Building,
  Users: Users,
  BookOpen: BookOpen,
};

function CountUpNumber({ target, suffix = "", inView }) {
  const [count, setCount] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      setCount(target);
      return;
    }

    let startTime = null;
    const duration = 1800;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(ease * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    const animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [inView, target, shouldReduceMotion]);

  return (
    <span>
      {count >= 1000 ? count.toLocaleString() : count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="py-20 sm:py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F8F5F9 50%, #FFFFFF 100%)",
      }}
    >
      {/* Translucent Violet Globe & Australian Landmark Background on Right */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-[-60px] -translate-y-1/2 w-[480px] h-[480px] rounded-full pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(123, 67, 155, 0.45) 0%, rgba(54, 21, 71, 0.25) 50%, transparent 75%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10 text-center">
        <SectionLabel label="OUR IMPACT" index="02" align="center" />

        <motion.h2
          initial={{ opacity: 0, y: 25, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-12 sm:mb-16"
          style={{ color: brandColors.darkHeading }}
        >
          Creating Global{" "}
          <span className="waen-gradient-text">
            Educational Opportunities
          </span>
        </motion.h2>

        {/* 4 Deep Plum Glass Cards with White Text, glowing borders, and icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((stat, i) => {
            const IconComponent = statIcons[stat.icon] || Globe;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.25, ease: "easeOut" },
                }}
                className="group relative rounded-[28px] p-8 text-center transition-all duration-300 overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(54, 21, 71, 0.94) 0%, rgba(90, 39, 117, 0.92) 100%)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1.5px solid rgba(181, 151, 197, 0.32)",
                  boxShadow:
                    "0 20px 50px rgba(54, 21, 71, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.25)",
                }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 30%, rgba(181, 151, 197, 0.25) 0%, transparent 70%)",
                  }}
                />

                {/* Glowing Violet Icon Container */}
                <div className="w-13 h-13 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-[rgba(255,255,255,0.12)] text-white border border-[rgba(255,255,255,0.2)] transition-transform duration-300 group-hover:scale-105 shadow-inner">
                  <IconComponent className="w-6 h-6 text-[#D8BCE8]" />
                </div>

                {/* Number / Value */}
                <div className="text-4xl sm:text-5xl font-black mb-1.5 tracking-tight text-white">
                  {stat.isText ? (
                    <span>{stat.value}</span>
                  ) : (
                    <CountUpNumber
                      target={stat.numeric}
                      suffix={stat.suffix}
                      inView={inView}
                    />
                  )}
                </div>

                {/* Label */}
                <div className="text-base font-bold text-white mb-1">
                  {stat.label}
                </div>

                {/* Sublabel */}
                <div className="text-xs font-medium text-[#CDB4E8] leading-tight">
                  {stat.sublabel}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
