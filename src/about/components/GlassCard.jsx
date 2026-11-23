import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { brandColors } from "../data/waenData";

export default function GlassCard({
  children,
  className = "",
  style = {},
  variant = "main", // "main" | "strong" | "tint"
  tilt = true,
  onClick,
  ...props
}) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (!tilt || shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Max 3 degrees tilt
    const rotX = ((y - centerY) / centerY) * -2.5;
    const rotY = ((x - centerX) / centerX) * 2.5;

    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const bg =
    variant === "strong"
      ? brandColors.glassStrong
      : variant === "tint"
      ? "rgba(255, 255, 255, 0.72)"
      : brandColors.glassMain;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        background: bg,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: `1.5px solid ${isHovered ? brandColors.glassBorderHover : brandColors.glassBorder}`,
        boxShadow: isHovered
          ? "0 24px 60px rgba(80, 35, 110, 0.16), 0 0 40px rgba(157, 102, 190, 0.18)"
          : brandColors.softShadow,
        transform:
          tilt && !shouldReduceMotion && isHovered
            ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
            : "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)",
        transition: isHovered
          ? "transform 0.12s ease-out, border 0.3s ease, box-shadow 0.3s ease"
          : "transform 0.4s ease-out, border 0.3s ease, box-shadow 0.3s ease",
        borderRadius: "24px",
        ...style,
      }}
      className={`relative ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
