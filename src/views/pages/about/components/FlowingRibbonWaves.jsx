import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Clean White Ambient Background with Subtle 3D Spheres
 * Keeps the page predominantly crisp, bright white while retaining
 * the soft 3D chrome spheres and delicate light purple specular orbs.
 */
export default function FlowingRibbonWaves() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Very faint, delicate glowing mesh orbs on edges only (does not tint the white canvas) */}
      <div
        className="absolute top-[5%] right-[-100px] w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(205, 180, 232, 0.18) 0%, rgba(247, 242, 250, 0.05) 50%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute top-[45%] left-[-120px] w-[450px] h-[450px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(123, 67, 155, 0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute bottom-[10%] right-[-80px] w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(205, 180, 232, 0.15) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />



      {/* Sphere 2: Mid-Left */}
      <motion.div
        animate={shouldReduceMotion ? {} : { y: [10, -10, 10] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[35%] left-[2%] w-9 h-9 sm:w-11 sm:h-11 rounded-full shadow-md"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #FFFFFF 0%, #D8BCE8 25%, #7B439B 55%, #361547 92%)",
          boxShadow:
            "inset -2px -2px 6px rgba(32, 11, 43, 0.4), inset 2px 2px 4px rgba(255, 255, 255, 0.9), 0 8px 18px rgba(54, 21, 71, 0.15)",
        }}
      />

      {/* Sphere 3: Mid-Right */}
      <motion.div
        animate={shouldReduceMotion ? {} : { y: [-10, 10, -10], x: [3, -3, 3] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[58%] right-[2%] w-12 h-12 sm:w-15 sm:h-15 rounded-full shadow-lg"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #D8BCE8 20%, #7B439B 50%, #361547 88%)",
          boxShadow:
            "inset -4px -4px 9px rgba(32, 11, 43, 0.5), inset 3px 3px 6px rgba(255, 255, 255, 0.95), 0 12px 28px rgba(54, 21, 71, 0.22)",
        }}
      />

      {/* Sphere 4: Bottom Edge */}
      <motion.div
        animate={shouldReduceMotion ? {} : { y: [8, -8, 8] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[6%] right-[5%] w-14 h-14 sm:w-18 sm:h-18 rounded-full shadow-xl"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #E6D2F2 20%, #6E308F 48%, #361547 85%)",
          boxShadow:
            "inset -5px -5px 12px rgba(24, 5, 33, 0.6), inset 3px 3px 8px rgba(255, 255, 255, 0.95), 0 16px 36px rgba(54, 21, 71, 0.25)",
        }}
      />
    </div>
  );
}
