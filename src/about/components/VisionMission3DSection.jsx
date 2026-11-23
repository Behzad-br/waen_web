import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Target,
  Globe,
  School,
  Users,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

// ── 3D Isometric Globe, Books & Graduation Cap Illustration for Vision ──
function Vision3DHeroGraphic() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full max-w-[240px] sm:max-w-[270px] h-[135px] sm:h-[150px] mx-auto my-1 flex items-center justify-center select-none">
      {/* Dynamic Animated Ambient Radial Halo Glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.2, 1],
                opacity: [0.55, 0.85, 0.55],
              }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(168, 85, 247, 0.55) 0%, rgba(110, 48, 143, 0.3) 50%, transparent 75%)",
          filter: "blur(32px)",
        }}
      />

      <svg
        viewBox="0 0 380 270"
        className="w-full h-full relative z-10 filter drop-shadow-[0_20px_35px_rgba(20,5,35,0.55)] overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Globe gradients */}
          <radialGradient id="visGlobeSphere" cx="42%" cy="36%" r="65%">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#7E22CE" stopOpacity="0.88" />
            <stop offset="70%" stopColor="#4A1663" stopOpacity="0.94" />
            <stop offset="100%" stopColor="#1E0738" stopOpacity="0.98" />
          </radialGradient>
          <linearGradient id="visGlobeRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF5FF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#C084FC" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7E22CE" stopOpacity="0.15" />
          </linearGradient>

          {/* Book 1 (Bottom - Royal Blue/Indigo) */}
          <linearGradient id="visBookBottomCover" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4338CA" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
          <linearGradient id="visBookPages" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E0E7FF" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EDE9FE" />
          </linearGradient>

          {/* Book 2 (Top - Rich Purple) */}
          <linearGradient id="visBookTopCover" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="60%" stopColor="#6E308F" />
            <stop offset="100%" stopColor="#361547" />
          </linearGradient>

          {/* Cap gradients */}
          <linearGradient id="visCapTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2D1142" />
            <stop offset="45%" stopColor="#1B0728" />
            <stop offset="100%" stopColor="#0B0211" />
          </linearGradient>
          <linearGradient id="visCapBevel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7E22CE" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#3B0764" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="visGoldTassel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>

        {/* ── 0. FLOATING TWINKLING 4-POINT STARS ── */}
        <motion.path
          d="M 35 45 Q 35 53 27 53 Q 35 53 35 61 Q 35 53 43 53 Q 35 53 35 45 Z"
          fill="#FAF5FF"
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [0.6, 1.3, 0.6],
                  opacity: [0.35, 1, 0.35],
                  y: [-4, 4, -4],
                }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "35px 53px" }}
          filter="drop-shadow(0 0 6px #C084FC)"
        />
        <motion.path
          d="M 345 35 Q 345 42 338 42 Q 345 42 345 49 Q 345 42 352 42 Q 345 42 345 35 Z"
          fill="#FEF08A"
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [0.65, 1.35, 0.65],
                  opacity: [0.4, 1, 0.4],
                  y: [4, -4, 4],
                }
          }
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          style={{ transformOrigin: "345px 42px" }}
          filter="drop-shadow(0 0 6px #F59E0B)"
        />
        <motion.path
          d="M 28 140 Q 28 145 23 145 Q 28 145 28 150 Q 28 145 33 145 Q 28 145 28 140 Z"
          fill="#E9D5FF"
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [0.5, 1.2, 0.5],
                  opacity: [0.25, 0.9, 0.25],
                  y: [-3, 3, -3],
                }
          }
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          style={{ transformOrigin: "28px 145px" }}
          filter="drop-shadow(0 0 5px #C084FC)"
        />

        {/* ── 1. DIGITAL GLOWING WORLD GLOBE (Center-Right with 3D Orbit & Rotation) ── */}
        <g transform="translate(195, 105)">
          {/* Globe Atmosphere Outer Pulsing Ring */}
          <motion.circle
            cx="0"
            cy="0"
            r="82"
            fill="none"
            stroke="rgba(192, 132, 252, 0.4)"
            strokeWidth="1.8"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    scale: [1, 1.05, 1],
                    opacity: [0.35, 0.75, 0.35],
                  }
            }
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "0px 0px" }}
          />

          {/* Main Globe Sphere with Gentle Sway */}
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : {
                    rotate: [-2, 2, -2],
                    y: [-4, 4, -4],
                  }
            }
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "0px 0px" }}
          >
            <circle cx="0" cy="0" r="78" fill="url(#visGlobeSphere)" />

            {/* Globe Grid lines (latitude & longitude) */}
            <ellipse
              cx="0"
              cy="0"
              rx="78"
              ry="34"
              fill="none"
              stroke="rgba(238, 222, 255, 0.35)"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="78"
              ry="60"
              fill="none"
              stroke="rgba(238, 222, 255, 0.25)"
              strokeWidth="1"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="36"
              ry="78"
              fill="none"
              stroke="rgba(238, 222, 255, 0.32)"
              strokeWidth="1.2"
            />
            <line
              x1="0"
              y1="-78"
              x2="0"
              y2="78"
              stroke="rgba(238, 222, 255, 0.35)"
              strokeWidth="1.2"
            />

            {/* Frosted Continents Silhouettes */}
            <path
              d="M -45,-30 Q -30,-50 -10,-40 Q 15,-55 35,-35 Q 50,-10 30,10 Q 40,35 20,50 Q -10,40 -25,25 Q -50,10 -45,-30 Z"
              fill="rgba(255, 255, 255, 0.22)"
            />
            <path
              d="M 10,15 Q 30,5 45,20 Q 55,45 35,55 Q 15,50 10,15 Z"
              fill="rgba(255, 255, 255, 0.28)"
            />
          </motion.g>

          {/* Orbiting Celestial Ring around the Globe with 3D Wobble */}
          <g transform="rotate(-22)">
            <motion.ellipse
              cx="0"
              cy="0"
              rx="105"
              ry="32"
              fill="none"
              stroke="url(#visGlobeRing)"
              strokeWidth="2.4"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scaleY: [0.94, 1.06, 0.94],
                      strokeWidth: [2, 2.8, 2],
                      opacity: [0.75, 1, 0.75],
                    }
              }
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>

          {/* ── Continuous 360° Orbiting Satellite 1 (White Radiant Moon) ── */}
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : {
                    rotate: [0, 360],
                  }
            }
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "0px 0px" }}
          >
            <circle
              cx="-96"
              cy="0"
              r="4"
              fill="#FFFFFF"
              filter="drop-shadow(0 0 8px #C084FC)"
            />
            <circle cx="-96" cy="0" r="1.8" fill="#FAF5FF" />
          </motion.g>

          {/* ── Continuous 360° Orbiting Satellite 2 (Golden Radiant Star) ── */}
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : {
                    rotate: [0, -360],
                  }
            }
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "0px 0px" }}
          >
            <circle
              cx="92"
              cy="16"
              r="3.2"
              fill="#FEF08A"
              filter="drop-shadow(0 0 8px #F59E0B)"
            />
          </motion.g>

          {/* Pulsing Starlight Satellite 3 */}
          <motion.circle
            cx="75"
            cy="-32"
            r="2.5"
            fill="#FDE047"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    scale: [0.8, 1.6, 0.8],
                    opacity: [0.45, 1, 0.45],
                  }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            filter="drop-shadow(0 0 7px #F59E0B)"
          />
        </g>

        {/* ── 2. STACK OF 3D TEXTBOOKS (Foreground Left-Center with Levitation) ── */}
        <g transform="translate(60, 160)">
          {/* Dynamic Drop Shadow beneath Books that breathes with altitude */}
          <motion.ellipse
            cx="75"
            cy="88"
            rx="68"
            ry="14"
            fill="rgba(12, 2, 20, 0.55)"
            filter="blur(8px)"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    scale: [1, 0.86, 1],
                    opacity: [0.65, 0.35, 0.65],
                  }
            }
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "75px 88px" }}
          />

          {/* Stack of Books Floating Levitation */}
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, -8, 0],
                    rotate: [-0.6, 0.6, -0.6],
                  }
            }
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "75px 60px" }}
          >
            {/* ── Book 1 (Bottom Book) ── */}
            {/* Bottom Hardcover */}
            <polygon points="25,50 155,50 135,74 5,74" fill="url(#visBookBottomCover)" />
            {/* Bottom Book Spine Edge */}
            <polygon points="5,74 25,50 25,60 5,84" fill="#1E1B4B" />
            {/* Pages block */}
            <polygon
              points="25,48 150,48 140,58 15,58"
              fill="url(#visBookPages)"
              stroke="rgba(192, 132, 252, 0.4)"
              strokeWidth="0.8"
            />
            <polygon points="140,58 150,48 150,56 140,66" fill="#D4D4D8" />
            {/* Top cover of bottom book */}
            <polygon
              points="15,48 142,48 128,68 1,68"
              fill="#3730A3"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="0.8"
            />

            {/* ── Book 2 (Top Book) ── */}
            {/* Pages Block */}
            <polygon
              points="32,22 150,22 140,34 22,34"
              fill="url(#visBookPages)"
              stroke="rgba(192, 132, 252, 0.4)"
              strokeWidth="0.8"
            />
            <polygon points="140,34 150,22 150,29 140,41" fill="#D4D4D8" />
            {/* Spine Edge */}
            <polygon points="12,44 24,24 24,32 12,52" fill="#2E113C" />
            {/* Top Hardcover (Royal Purple) */}
            <polygon
              points="22,22 152,22 138,44 8,44"
              fill="url(#visBookTopCover)"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1"
            />
            {/* Gold embossed accent bar on top cover */}
            <line
              x1="28"
              y1="28"
              x2="132"
              y2="28"
              stroke="rgba(254, 240, 138, 0.75)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="26"
              y1="32"
              x2="128"
              y2="32"
              stroke="rgba(254, 240, 138, 0.55)"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </motion.g>
        </g>

        {/* ── 3. 3D GRADUATION CAP (MORTARBOARD) WITH INDEPENDENT HOVER & SWINGING TASSEL ── */}
        <g transform="translate(105, 125)">
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, -13, 0],
                    rotate: [-1.2, 1.2, -1.2],
                  }
            }
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2,
            }}
            style={{ transformOrigin: "62px 20px" }}
          >
            {/* Dynamic Shadow of cap onto books */}
            <motion.ellipse
              cx="60"
              cy="44"
              rx="46"
              ry="14"
              fill="rgba(10, 2, 18, 0.6)"
              filter="blur(6px)"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 0.84, 1],
                      opacity: [0.65, 0.35, 0.65],
                    }
              }
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              style={{ transformOrigin: "60px 44px" }}
            />

            {/* Skull Cap Base */}
            <path
              d="M 38 28 L 38 42 C 38 52 50 58 64 58 C 78 58 88 52 88 42 L 88 28 C 80 32 72 34 64 34 C 54 34 46 32 38 28 Z"
              fill="url(#visCapBevel)"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="0.8"
            />

            {/* 3D Board Lower Bevel/Thickness */}
            <polygon points="16,14 62,32 62,36 16,18" fill="#190624" />
            <polygon points="62,32 114,14 114,18 62,36" fill="#2D0B3D" />

            {/* Main Top Diamond Board */}
            <polygon
              points="62,-6 114,14 62,32 10,14"
              fill="url(#visCapTop)"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1.2"
            />

            {/* Central Stud Button */}
            <ellipse
              cx="62"
              cy="13"
              rx="4"
              ry="2.5"
              fill="#FEF08A"
              stroke="#B45309"
              strokeWidth="0.8"
            />

            {/* ── Realistic Swinging Golden Tassel Pendulum ── */}
            <g transform="translate(62, 13)">
              <motion.g
                animate={
                  shouldReduceMotion
                    ? {}
                    : {
                        rotate: [-16, 16, -16],
                      }
                }
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "0px 0px" }}
              >
                {/* Golden Tassel Cord hanging from 0,0 */}
                <path
                  d="M 0 0 Q 24 1 34 13 Q 40 23 37 37"
                  stroke="url(#visGoldTassel)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Tassel Ring */}
                <ellipse cx="37" cy="32" rx="2.5" ry="1.5" fill="#FEF08A" />
                {/* Tassel Fringe / Brush */}
                <polygon
                  points="34,32 40,32 41,46 33,46"
                  fill="url(#visGoldTassel)"
                  filter="drop-shadow(0 2px 4px rgba(180,83,9,0.5))"
                />
              </motion.g>
            </g>
          </motion.g>
        </g>
      </svg>
    </div>
  );
}

// ── 3D Isometric Bullseye Target with Arrow & Bar Charts for Mission ──
function Mission3DTargetGraphic() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-[85px] sm:w-[100px] h-[80px] sm:h-[90px] select-none shrink-0 pointer-events-none">
      {/* Background Soft Glow with Pulse */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: [1, 1.15, 1],
                opacity: [0.55, 0.8, 0.55],
              }
        }
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(192, 132, 252, 0.45) 0%, rgba(243, 232, 255, 0.2) 60%, transparent 80%)",
          filter: "blur(20px)",
        }}
      />

      <svg
        viewBox="0 0 185 160"
        className="w-full h-full relative z-10 filter drop-shadow-[0_12px_24px_rgba(110,48,143,0.18)] overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="misTargetRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E9D5FF" />
          </linearGradient>
          <linearGradient id="misTargetRing1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8A57A6" />
            <stop offset="100%" stopColor="#5A2775" />
          </linearGradient>
          <linearGradient id="misTargetRing2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F5EFFB" />
          </linearGradient>
          <linearGradient id="misTargetBullseye" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6E308F" />
            <stop offset="100%" stopColor="#361547" />
          </linearGradient>
          <linearGradient id="misArrowShaft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B0764" />
            <stop offset="100%" stopColor="#1E0738" />
          </linearGradient>
          <linearGradient id="misBar1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#7E22CE" />
          </linearGradient>
          <linearGradient id="misBar2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#4338CA" />
          </linearGradient>
        </defs>

        {/* ── 1. Decorative Purple Floating Leaves (Swaying in Breeze) ── */}
        <g transform="translate(18, 55)">
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : {
                    rotate: [-14, 14, -14],
                    y: [-4, 4, -4],
                  }
            }
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "10px 20px" }}
          >
            <path
              d="M 10 20 Q -5 5 8 -10 Q 25 5 10 20 Z"
              fill="#C084FC"
              opacity="0.75"
              transform="rotate(-25)"
            />
            <path
              d="M 5 28 Q -10 18 -2 5 Q 15 15 5 28 Z"
              fill="#A855F7"
              opacity="0.85"
              transform="rotate(-15)"
            />
          </motion.g>
        </g>

        {/* ── 2. 3D Concentric Circular Target Board with Sonar Pulsing Ripples ── */}
        <g transform="translate(100, 68)">
          {/* Sonar Ripple Wave 1 */}
          <motion.circle
            cx="0"
            cy="0"
            r="10"
            fill="none"
            stroke="#C084FC"
            strokeWidth="1.5"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    r: [10, 52],
                    opacity: [0.85, 0],
                  }
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
          />

          {/* Sonar Ripple Wave 2 */}
          <motion.circle
            cx="0"
            cy="0"
            r="10"
            fill="none"
            stroke="#818CF8"
            strokeWidth="1.2"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    r: [10, 52],
                    opacity: [0.85, 0],
                  }
            }
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: "easeOut",
              delay: 1.3,
            }}
          />

          {/* Target Board Continuous Floating Hover */}
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [-5, 5, -5],
                    rotate: [-1.6, 1.6, -1.6],
                  }
            }
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "0px 0px" }}
          >
            {/* Target Base Bevel / Depth */}
            <ellipse
              cx="0"
              cy="6"
              rx="54"
              ry="52"
              fill="#D8BCE8"
              opacity="0.6"
            />

            {/* Outer White Rim */}
            <ellipse
              cx="0"
              cy="0"
              rx="54"
              ry="52"
              fill="url(#misTargetRim)"
              stroke="#C084FC"
              strokeWidth="1.5"
            />

            {/* Outer Purple Ring */}
            <ellipse cx="0" cy="0" rx="44" ry="42" fill="url(#misTargetRing1)" />

            {/* Middle White Ring */}
            <ellipse
              cx="0"
              cy="0"
              rx="32"
              ry="30"
              fill="url(#misTargetRing2)"
              stroke="rgba(126, 34, 206, 0.2)"
              strokeWidth="0.8"
            />

            {/* Bullseye Inner Purple Ring */}
            <ellipse cx="0" cy="0" rx="20" ry="18" fill="url(#misTargetBullseye)" />

            {/* Central Point */}
            <ellipse cx="0" cy="0" rx="7" ry="6" fill="#FAF5FF" />

            {/* ── 3D Arrow Piercing Bullseye with Aerodynamic Vibration ── */}
            <motion.g
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      rotate: [41, 43.5, 41],
                      x: [0, 1.2, 0],
                      y: [0, -1.2, 0],
                    }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "0px 0px" }}
            >
              {/* Arrow Shaft (Piercing from top-right down into center) */}
              <path d="M 0 -72 L 3 -72 L 2 0 L -1 0 Z" fill="url(#misArrowShaft)" />
              {/* Arrow Fletching / Feathers */}
              <polygon points="-7,-70 0,-60 0,-74 -7,-80" fill="#9333EA" />
              <polygon points="8,-70 1,-60 1,-74 8,-80" fill="#7E22CE" />
            </motion.g>
          </motion.g>
        </g>

        {/* ── 3. Mini 3D Book at base of target (like in mockup) ── */}
        <g transform="translate(66, 122)">
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [-2, 2, -2],
                  }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <polygon
              points="0,8 36,8 30,16 -4,16"
              fill="#F3E8FF"
              stroke="#C084FC"
              strokeWidth="0.8"
            />
            <polygon
              points="-4,16 30,16 28,21 -6,21"
              fill="#FFFFFF"
              stroke="#E9D5FF"
              strokeWidth="0.8"
            />
            <polygon points="-6,21 28,21 24,24 -8,24" fill="#C084FC" />
          </motion.g>
        </g>

        {/* ── 4. 3 Growth Analytics Bar Charts (Dynamic Animated Heights) ── */}
        <g transform="translate(142, 92)">
          {/* Small Bar */}
          <motion.rect
            x="-11"
            y="18"
            width="8"
            height="22"
            rx="2.5"
            fill="url(#misBar1)"
            opacity="0.85"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    scaleY: [0.85, 1.15, 0.85],
                    y: [0, -3.5, 0],
                  }
            }
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            style={{ transformOrigin: "-11px 40px" }}
          />

          {/* Medium Bar */}
          <motion.rect
            x="0"
            y="8"
            width="10"
            height="32"
            rx="3"
            fill="url(#misBar1)"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    scaleY: [0.88, 1.12, 0.88],
                    y: [0, -4.5, 0],
                  }
            }
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "0px 40px" }}
          />

          {/* Tall Bar */}
          <motion.rect
            x="13"
            y="-2"
            width="10"
            height="42"
            rx="3"
            fill="url(#misBar2)"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    scaleY: [0.9, 1.16, 0.9],
                    y: [0, -6.5, 0],
                  }
            }
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
            style={{ transformOrigin: "13px 40px" }}
          />
        </g>
      </svg>
    </div>
  );
}

// ── 5 Official Mission Mandate Items ──
const missionMandateItems = [
  {
    num: "01",
    icon: Globe,
    title: "Deliver Internationally Benchmarked Education",
    desc: "Through the Western Australian Curriculum.",
  },
  {
    num: "02",
    icon: School,
    title: "Support Schools",
    desc: "In implementing high-quality teaching and learning practices.",
  },
  {
    num: "03",
    icon: Users,
    title: "Provide Continuous Professional Development",
    desc: "For educators.",
  },
  {
    num: "04",
    icon: Lightbulb,
    title: "Promote Research, Innovation, and Evidence-Based",
    desc: "Educational Practices.",
  },
  {
    num: "05",
    icon: GraduationCap,
    title: "Create Pathways for Students",
    desc: "To access higher education opportunities worldwide.",
  },
];

export default function VisionMission3DSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-6 sm:py-8 lg:py-10 relative overflow-hidden bg-white border-b border-[rgba(181,151,197,0.22)]">
      {/* Soft Ambient Aurora Glows with Slow Float */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [-15, 15, -15],
                y: [-10, 10, -10],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-20 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(238, 229, 246, 0.65) 0%, rgba(248, 245, 252, 0.2) 60%, transparent 80%)",
          filter: "blur(60px)",
        }}
      />
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [15, -15, 15],
                y: [12, -12, 12],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-10 -right-20 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(220, 195, 240, 0.5) 0%, rgba(248, 245, 252, 0.18) 60%, transparent 80%)",
          filter: "blur(70px)",
        }}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
        {/* ── Section Main Header ── */}
        <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-5 relative">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xl sm:text-2xl lg:text-3xl font-black text-[#2E113C] tracking-tight flex items-center justify-center flex-wrap gap-2 sm:gap-2.5 leading-tight uppercase"
          >
            <span>OUR</span>
            <span className="px-3.5 sm:px-4 py-0.5 sm:py-1 rounded-xl bg-[#6E308F] text-white shadow-[0_6px_16px_rgba(110,48,143,0.3)] border border-[#8A57A6]/40 text-lg sm:text-xl lg:text-2xl inline-block tracking-tight">
              VISION & MISSION
            </span>
          </motion.h2>
        </div>

        {/* ── Main 2-Column Showcase (Vision Card + Mission Card) ── */}
        <div className="grid lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {/* ═══════════════════════════════════════════════════════════════════
              LEFT CARD: OUR VISION (Deep Purple Glossy Card with Floating Motion)
              ═══════════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [-4, 4, -4],
                  }
            }
            // Smooth zero-g hovering loop
            {...(!shouldReduceMotion && {
              transition: {
                y: {
                  duration: 6.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              },
            })}
            className="lg:col-span-5 rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6 relative overflow-hidden flex flex-col justify-between shadow-xl border border-[rgba(181,151,197,0.35)]"
            style={{
              background:
                "linear-gradient(145deg, #3B0E5A 0%, #26073D 45%, #4C1375 100%)",
            }}
          >
            {/* Animated Luminous Specular Aurora Beam */}
            <motion.div
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 1.25, 1],
                      opacity: [0.35, 0.7, 0.35],
                      x: [-15, 15, -15],
                      y: [-10, 10, -10],
                    }
              }
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-white/25 via-purple-300/15 to-transparent rounded-full blur-2xl pointer-events-none"
            />

            {/* Drifting Floating Stars in Card Background */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [-6, 6, -6],
                      opacity: [0.4, 0.95, 0.4],
                    }
              }
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-24 right-6 w-2 h-2 rounded-full bg-purple-300 shadow-[0_0_8px_#C084FC] pointer-events-none"
            />
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [6, -6, 6],
                      opacity: [0.35, 0.85, 0.35],
                    }
              }
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-28 left-6 w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_#F59E0B] pointer-events-none"
            />

            <div>
              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight mb-1.5">
                Our Vision
              </h3>

              {/* Vision Quote with Stylized Quotation Marks */}
              <div className="relative mb-2">
                <p className="text-xs sm:text-[13px] font-medium text-purple-100/95 leading-relaxed">
                  <span className="text-xl sm:text-2xl font-serif text-purple-300 leading-none mr-1">“</span>
                  To become a leading provider of internationally recognized education by empowering schools, educators, and students through innovation, quality, and academic excellence.
                  <span className="text-xl sm:text-2xl font-serif text-purple-300 leading-none ml-1">”</span>
                </p>
              </div>

              {/* 3D Visual Centerpiece: Glowing Globe, Books & Mortarboard with 3D Float */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: [-5, 5, -5],
                        rotate: [-0.6, 0.6, -0.6],
                      }
                }
                transition={{
                  duration: 5.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Vision3DHeroGraphic />
              </motion.div>
            </div>

            {/* Bottom Goal Card inside Vision with Radar Ping Pulse */}
            <motion.div
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl p-2.5 sm:p-3 bg-white/95 backdrop-blur-md border border-white text-[#2E113C] shadow-md flex items-center gap-3 relative z-10 mt-2 cursor-default"
            >
              <div className="relative">
                <span className="absolute inset-0 rounded-lg bg-purple-400 animate-ping opacity-25" />
                <div className="relative w-9 h-9 rounded-lg bg-gradient-to-tr from-[#F3E8FF] to-[#FAF5FF] border border-purple-200 flex items-center justify-center shrink-0 shadow-inner">
                  <Target className="w-4 h-4 text-[#6E308F]" />
                </div>
              </div>
              <div>
                <span className="text-[10px] font-black tracking-wider text-[#7E22CE] uppercase block leading-none mb-0.5">
                  GOAL
                </span>
                <h4 className="text-xs sm:text-[13px] font-black text-[#1E092B] leading-tight">
                  Global Leadership in Education
                </h4>
              </div>
            </motion.div>
          </motion.div>

          {/* ═══════════════════════════════════════════════════════════════════
              RIGHT CARD: OUR MISSION (Crisp White Card with Counter-Floating Motion)
              ═══════════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [4, -4, 4],
                  }
            }
            // Counter-phase smooth zero-g floating loop
            {...(!shouldReduceMotion && {
              transition: {
                y: {
                  duration: 7.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                },
              },
            })}
            className="lg:col-span-7 rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6 relative overflow-hidden bg-white border border-[rgba(181,151,197,0.32)] shadow-xl flex flex-col justify-between"
          >
            <div>
              {/* Header Row: Mandate Badge, Title, Subtitle + 3D Target on Right */}
              <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-3">
                <div className="flex-1 pr-2">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#2E113C] leading-tight mb-1">
                    Our <span className="waen-gradient-text">Mission</span>
                  </h3>

                  <p className="text-xs text-[#6F6875] leading-snug max-w-sm font-medium line-clamp-2">
                    Empowering schools and transforming students through high-quality education, professional development, research, and global opportunities.
                  </p>
                </div>

                {/* 3D Target Bullseye Graphic with Dynamic Float */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: [-4, 4, -4],
                          rotate: [-1, 1, -1],
                        }
                  }
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Mission3DTargetGraphic />
                </motion.div>
              </div>

              {/* 5 Numbered Mission Mandates with Interactive Micro-Animations */}
              <div className="space-y-1.5 sm:space-y-2">
                {missionMandateItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.num}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.06 }}
                      whileHover={{ x: 5, scale: 1.01 }}
                      className="rounded-xl p-2 sm:p-2.5 bg-[#FAF7FD] border border-[rgba(181,151,197,0.22)] flex items-center gap-2.5 sm:gap-3 hover:bg-white hover:border-[#6E308F] hover:shadow-[0_4px_16px_rgba(110,48,143,0.12)] transition-all duration-300 group cursor-default"
                    >
                      {/* Number Badge (01 to 05) */}
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#6E308F] text-white flex items-center justify-center font-black text-xs shrink-0 shadow-2xs group-hover:scale-105 group-hover:shadow-[0_0_10px_rgba(110,48,143,0.35)] transition-all">
                        {item.num}
                      </div>

                      {/* Category Icon with Micro-Bounce */}
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#F3E8FF] border border-[#D8BCE8] flex items-center justify-center shrink-0 text-[#6E308F] group-hover:bg-[#6E308F] group-hover:text-white group-hover:rotate-6 transition-all duration-300">
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>

                      {/* Subtle Vertical Divider */}
                      <div className="h-6 w-[1px] bg-purple-200/80 hidden sm:block shrink-0" />

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs sm:text-[12.5px] font-black text-[#2E113C] leading-tight group-hover:text-[#6E308F] transition-colors">
                          {item.title}
                        </h5>
                        <p className="text-[10px] sm:text-[10.5px] text-[#6F6875] font-medium leading-tight mt-0.5 line-clamp-1">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
