import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { brand, brandColors } from "../../../../models/aboutData";
import { ArrowRight } from "lucide-react";

// Delicate Glassmorphism Floating Bubbles placed on the surrounding white canvas outside the card
const ctaGlassBubbles = [
  // Left side bubbles (outside card on white canvas)
  { id: "cta-b-1", size: 46, top: "8%", left: "3%", duration: 6.5, delay: 0 },
  { id: "cta-b-2", size: 22, top: "24%", left: "7%", duration: 5.8, delay: 0.8 },
  { id: "cta-b-3", size: 58, top: "46%", left: "2%", duration: 8.2, delay: 1.4 },
  { id: "cta-b-4", size: 30, top: "72%", left: "6%", duration: 7, delay: 0.4 },
  { id: "cta-b-5", size: 18, top: "88%", left: "4%", duration: 6, delay: 1.8 },

  // Right side bubbles (outside card on white canvas)
  { id: "cta-b-6", size: 52, top: "10%", right: "4%", duration: 7.2, delay: 0.3 },
  { id: "cta-b-7", size: 24, top: "28%", right: "8%", duration: 6.2, delay: 1.1 },
  { id: "cta-b-8", size: 36, top: "50%", right: "2%", duration: 7.8, delay: 0.6 },
  { id: "cta-b-9", size: 62, top: "74%", right: "5%", duration: 8.5, delay: 1.5 },
  { id: "cta-b-10", size: 20, top: "90%", right: "9%", duration: 5.5, delay: 0.9 },

  // Top/Bottom outer edges
  { id: "cta-b-11", size: 22, top: "3%", left: "26%", duration: 5.5, delay: 0.5 },
  { id: "cta-b-12", size: 28, top: "4%", right: "24%", duration: 7, delay: 1.2 },
  { id: "cta-b-13", size: 24, bottom: "3%", left: "30%", duration: 6.4, delay: 0.7 },
  { id: "cta-b-14", size: 32, bottom: "4%", right: "28%", duration: 7.6, delay: 1.6 },
];

function GlassmorphismBubble({ size }) {
  return (
    <div
      className="relative rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.92) 0%, rgba(235, 218, 248, 0.55) 45%, rgba(181, 151, 197, 0.32) 75%, rgba(110, 48, 143, 0.15) 100%)",
        border: "1.5px solid rgba(255, 255, 255, 0.95)",
        boxShadow:
          "inset -2px -2px 6px rgba(110, 48, 143, 0.12), inset 2px 2px 5px rgba(255, 255, 255, 0.95), 0 10px 28px rgba(123, 67, 155, 0.14)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      {/* Specular glossy highlight */}
      <span
        aria-hidden="true"
        className="absolute top-[18%] left-[22%] w-[28%] h-[28%] rounded-full bg-white/95 pointer-events-none"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-[20%] right-[22%] w-[16%] h-[16%] rounded-full bg-white/50 pointer-events-none"
      />
    </div>
  );
}

export default function CTASection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 relative overflow-hidden bg-white text-white"
    >
      {/* Floating Glassmorphism Bubbles on the surrounding White Canvas */}
      {ctaGlassBubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute pointer-events-none z-0"
          style={{
            top: bubble.top,
            bottom: bubble.bottom,
            left: bubble.left,
            right: bubble.right,
          }}
          animate={
            shouldReduceMotion
              ? {}
              : {
                  y: [-12, 12, -12],
                  x: [-6, 6, -6],
                  scale: [1, 1.05, 1],
                }
          }
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: bubble.delay,
          }}
        >
          <GlassmorphismBubble size={bubble.size} />
        </motion.div>
      ))}
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        {/* Main CTA Card with WAEN Royal Purple Gradient */}
        <div
          className="rounded-3xl p-7 sm:p-11 relative overflow-hidden shadow-2xl transition-all duration-300"
          style={{
            background:
              "linear-gradient(135deg, #4C1D95 0%, #5B3490 50%, #6D28D9 100%)",
            border: "1.5px solid rgba(192, 132, 252, 0.45)",
            boxShadow:
              "0 22px 50px rgba(91, 52, 144, 0.28), 0 8px 20px rgba(91, 52, 144, 0.16)",
          }}
        >
          {/* Subtle luminous light orb in background */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full pointer-events-none opacity-45"
            style={{
              background:
                "radial-gradient(circle, rgba(192, 132, 252, 0.35) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-5 leading-tight"
              style={{ color: "#FFFFFF", textShadow: "0 2px 10px rgba(0, 0, 0, 0.15)" }}
            >
              Let’s Create Brighter Futures Together
            </h2>

            <a
              href={`mailto:${brand.email}`}
              className="px-8 py-3.5 rounded-full font-bold text-sm sm:text-base tracking-wide bg-white shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_28px_rgba(91,52,144,0.25)] hover:scale-[1.03] transition-all duration-300 inline-flex items-center gap-2.5 group cursor-pointer"
              style={{ color: "#5B3490", textDecoration: "none" }}
            >
              <span style={{ color: "#5B3490", fontWeight: 800 }}>Get in Touch</span>
              <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform group-hover:translate-x-1" style={{ stroke: "#5B3490", color: "#5B3490" }} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
