import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const variants = {
  floatA: {
    y: [-12, 12, -12],
    rotate: [0, 4, 0],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
  },
  floatB: {
    x: [-8, 10, -8],
    y: [6, -8, 6],
    transition: { duration: 10, repeat: Infinity, ease: "easeInOut" },
  },
  floatC: {
    scale: [1, 1.05, 1],
    y: [-6, 6, -6],
    transition: { duration: 7, repeat: Infinity, ease: "easeInOut" },
  },
};

/**
 * Reusable animated floating bubble / orb
 * @param {'small'|'medium'|'large'} size
 * @param {'floatA'|'floatB'|'floatC'} variant
 * @param {'bubble'|'orb'|'glass'} type
 * @param {object} style
 * @param {string} className
 */
export default function FloatingBubble({
  size = "medium",
  variant = "floatA",
  type = "bubble",
  blur = 0,
  opacity = 0.3,
  delay = 0,
  style = {},
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();

  const sizePx =
    typeof size === "number"
      ? size
      : size === "small"
      ? 26
      : size === "large"
      ? 120
      : 55;

  let background =
    "radial-gradient(circle at 35% 35%, rgba(205, 180, 232, 0.85) 0%, rgba(110, 45, 145, 0.35) 60%, rgba(74, 31, 99, 0.2) 100%)";
  let border = "1px solid rgba(255, 255, 255, 0.45)";
  let boxShadow = "0 8px 32px rgba(80, 35, 110, 0.15)";

  if (type === "orb") {
    background =
      "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.9) 0%, rgba(205, 180, 232, 0.4) 40%, rgba(110, 45, 145, 0.15) 100%)";
    border = "1.5px solid rgba(120, 70, 155, 0.24)";
    boxShadow = "inset 0 0 15px rgba(255, 255, 255, 0.6), 0 10px 30px rgba(110, 45, 145, 0.18)";
  } else if (type === "glass") {
    background = "rgba(255, 255, 255, 0.35)";
    border = "1px solid rgba(120, 70, 155, 0.18)";
    boxShadow = "0 10px 40px rgba(80, 35, 110, 0.10)";
  }

  const anim = shouldReduceMotion ? {} : variants[variant] || variants.floatA;

  return (
    <motion.div
      aria-hidden="true"
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        width: sizePx,
        height: sizePx,
        opacity,
        background,
        border,
        boxShadow,
        filter: blur ? `blur(${blur}px)` : "none",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        ...style,
      }}
      animate={anim}
      transition={{
        ...anim.transition,
        delay,
      }}
    />
  );
}
