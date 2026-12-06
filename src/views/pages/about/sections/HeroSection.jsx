import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import HeroGlobe3D from "../components/HeroGlobe3D";

// Single Large Floating Graduation Cap on the Left with Soft Frosted Glow
function LargeHeroGradCap() {
  return (
    <div className="relative w-full h-full filter drop-shadow-[0_20px_45px_rgba(110,48,143,0.22)]">
      {/* Soft ethereal ambient blur glow behind cap */}
      <div
        className="absolute inset-[-20%] rounded-full pointer-events-none opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 234, 0.38) 0%, rgba(110, 48, 143, 0.22) 50%, rgba(192, 132, 252, 0.15) 70%, transparent 80%)",
          filter: "blur(35px)",
        }}
      />

      <svg
        viewBox="0 0 120 95"
        className="w-full h-full relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* WAEN Brand Royal Purple Gradients */}
          <linearGradient id="largeCapTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="50%" stopColor="#6E308F" />
            <stop offset="100%" stopColor="#471960" />
          </linearGradient>
          <linearGradient id="largeCapEdge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#7E22CE" />
          </linearGradient>
          <linearGradient id="largeCapSkull" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6E308F" />
            <stop offset="100%" stopColor="#3B0764" />
          </linearGradient>
          <linearGradient id="largeCapTassel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="50%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#7E22CE" />
          </linearGradient>
        </defs>

        {/* Skull Cap below the board */}
        <path
          d="M32 40 L32 60 C32 70 44 77 60 77 C76 77 88 70 88 60 L88 40 C80 45 70 48 60 48 C50 48 40 45 32 40 Z"
          fill="url(#largeCapSkull)"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.2"
        />

        {/* Highlight inner arc */}
        <path
          d="M38 58 C46 66 74 66 82 58"
          stroke="rgba(192,132,252,0.75)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Top Diamond Board (Mortarboard) */}
        <polygon
          points="60,12 112,34 60,54 8,34"
          fill="url(#largeCapTop)"
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="1.5"
        />

        {/* 3D Board lower bevel/thickness */}
        <polygon
          points="8,34 60,54 60,58 8,38"
          fill="url(#largeCapEdge)"
        />
        <polygon
          points="60,54 112,34 112,38 60,58"
          fill="#3B1250"
          fillOpacity="0.8"
        />

        {/* Center Button Stud with Violet Accent */}
        <ellipse cx="60" cy="33" rx="4.5" ry="2.8" fill="#C084FC" stroke="#471960" strokeWidth="1.2" />

        {/* Hanging Tassel Cord with gentle curve */}
        <path
          d="M60 33 Q82 34 94 48 Q102 58 100 73"
          stroke="url(#largeCapTassel)"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Tassel Ring / Band */}
        <ellipse cx="100.5" cy="67" rx="3.2" ry="2" fill="#E9D5FF" />

        {/* Tassel Fringe / Brush */}
        <path
          d="M97 67 L104 67 L105 82 C105 84 96 84 96 82 Z"
          fill="url(#largeCapTassel)"
        />
      </svg>
    </div>
  );
}

// Single Large Floating Open Book on the Right with Soft Frosted Glow
function LargeHeroFloatingBook() {
  return (
    <div className="relative w-full h-full filter drop-shadow-[0_20px_45px_rgba(110,48,143,0.22)]">
      {/* Soft ethereal ambient blur glow behind book */}
      <div
        className="absolute inset-[-20%] rounded-full pointer-events-none opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 234, 0.38) 0%, rgba(110, 48, 143, 0.22) 50%, rgba(192, 132, 252, 0.15) 70%, transparent 80%)",
          filter: "blur(35px)",
        }}
      />

      <svg
        viewBox="0 0 120 95"
        className="w-full h-full relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Cover gradient - WAEN Royal Purple */}
          <linearGradient id="bookCoverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9333EA" />
            <stop offset="50%" stopColor="#6E308F" />
            <stop offset="100%" stopColor="#3B1250" />
          </linearGradient>

          {/* Left page gradient (frosted white-lavender) */}
          <linearGradient id="bookLeftPageGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5EDFA" stopOpacity="0.98" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.99" />
            <stop offset="100%" stopColor="#EDE2F7" stopOpacity="0.95" />
          </linearGradient>

          {/* Right page gradient */}
          <linearGradient id="bookRightPageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5EDFA" stopOpacity="0.98" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.99" />
            <stop offset="100%" stopColor="#EDE2F7" stopOpacity="0.95" />
          </linearGradient>

          {/* Violet Ribbon Bookmark Gradient */}
          <linearGradient id="bookRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="50%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#7E22CE" />
          </linearGradient>
        </defs>

        {/* Hardcover bottom base rim */}
        <path
          d="M 60 76 C 40 76 22 71 10 65 L 12 55 C 24 61 40 66 60 66 C 80 66 96 61 108 55 L 110 65 C 98 71 80 76 60 76 Z"
          fill="url(#bookCoverGrad)"
          stroke="rgba(192,132,252,0.65)"
          strokeWidth="1.2"
        />

        {/* Thick Page Layers under-block */}
        <path
          d="M 60 65 C 42 65 24 60 14 54 L 14 44 C 24 50 42 55 60 55 C 78 55 96 50 106 44 L 106 54 C 96 60 78 65 60 65 Z"
          fill="#F3E8FF"
          stroke="rgba(181,151,197,0.5)"
          strokeWidth="0.8"
        />

        {/* Left Open Page Leaf */}
        <path
          d="M 60 26 C 42 22 24 26 12 33 C 12 43 13 48 14 52 C 26 45 42 41 60 45 Z"
          fill="url(#bookLeftPageGrad)"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="1.2"
        />

        {/* Right Open Page Leaf */}
        <path
          d="M 60 26 C 78 22 96 26 108 33 C 108 43 107 48 106 52 C 94 45 78 41 60 45 Z"
          fill="url(#bookRightPageGrad)"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="1.2"
        />

        {/* Faint elegant text/paragraph lines on left page */}
        <path d="M 24 35 Q 38 32 50 34" stroke="#8A57A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M 23 40 Q 38 37 50 39" stroke="#8A57A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M 25 45 Q 38 42 48 44" stroke="#8A57A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />

        {/* Faint elegant text/paragraph lines on right page */}
        <path d="M 70 34 Q 82 32 96 35" stroke="#8A57A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M 70 39 Q 82 37 97 40" stroke="#8A57A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <path d="M 72 44 Q 82 42 95 45" stroke="#8A57A6" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />

        {/* Spine center shadow crease */}
        <path
          d="M 60 24 L 60 47"
          stroke="#471960"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Golden bookmark ribbon draping from center spine */}
        <path
          d="M 60 24 Q 63 38 58 56 Q 55 68 58 82"
          stroke="url(#bookRibbonGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Ribbon notched tip */}
        <path
          d="M 55 81 L 61 81 L 58 87 Z"
          fill="url(#bookRibbonGrad)"
        />
      </svg>
    </div>
  );
}

export default function HeroSection({ onExploreWAEN }) {
  const shouldReduceMotion = useReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = (clientX - left - width / 2) / (width / 2);
    const y = (clientY - top - height / 2) / (height / 2);
    setMouseOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen max-h-[960px] flex items-center justify-center overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 select-none"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #FAF7FD 60%, #FFFFFF 100%)",
      }}
    >
      {/* ── Dynamic Floating Background Layer ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft atmospheric radial center light */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.95) 0%, rgba(248, 245, 252, 0.6) 50%, transparent 100%)",
          }}
        />
        {/* ── Soft Ambient WAEN Brand Glow Orbs ── */}
        <div
          className="absolute top-[12%] left-[12%] w-[480px] h-[340px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(147, 51, 234, 0.08) 0%, rgba(110, 48, 143, 0.04) 50%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute top-[20%] right-[10%] w-[440px] h-[320px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(168, 85, 247, 0.09) 0%, rgba(110, 48, 143, 0.04) 50%, transparent 70%)",
            filter: "blur(55px)",
          }}
        />

        {/* ── Single Large Floating Graduation Cap on Left Side (Safe Clearance below Navbar) ── */}
        <div
          className="absolute top-[17%] sm:top-[19%] lg:top-[21%] left-[1%] sm:left-[2%] lg:left-[3.5%] w-[75px] sm:w-[105px] lg:w-[130px] pointer-events-none z-0 opacity-80"
          style={{
            transform: `translate3d(${mouseOffset.x * -20}px, ${mouseOffset.y * -16}px, 0)`,
            transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
          }}
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [-12, 12, -12],
                    rotate: [-12, -4, -12],
                    scale: [1, 1.03, 1],
                  }
            }
            transition={{
              duration: 7.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <LargeHeroGradCap />
          </motion.div>
        </div>

        {/* ── Single Large Floating Book on Right Side (Safe Clearance) ── */}
        <div
          className="absolute top-[52%] sm:top-[54%] lg:top-[56%] right-[1%] sm:right-[2%] lg:right-[3.5%] w-[80px] sm:w-[110px] lg:w-[135px] pointer-events-none z-0 opacity-80"
          style={{
            transform: `translate3d(${mouseOffset.x * 20}px, ${mouseOffset.y * 18}px, 0)`,
            transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
          }}
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [12, -12, 12],
                    rotate: [6, 14, 6],
                    scale: [1, 1.03, 1],
                  }
            }
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8,
            }}
          >
            <LargeHeroFloatingBook />
          </motion.div>
        </div>
        {/* ── 7. FULL 3D ROTATING DIGITAL GLOBE SPHERE (Center) ── */}
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <HeroGlobe3D mouseOffset={mouseOffset} />
        </div>

        {/* ── 8. Left Undulating Satin Silk Petal/Wave (Bottom-Left) ── */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  y: [0, -8, 0],
                  rotate: [0, 1.5, 0],
                }
          }
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            transform: `translate3d(${mouseOffset.x * -10}px, ${mouseOffset.y * -10}px, 0)`,
            transition: "transform 0.4s ease-out",
          }}
          className="absolute bottom-[-10px] left-[-20px] sm:left-[-10px] w-[280px] sm:w-[380px] h-[150px] sm:h-[210px] pointer-events-none"
        >
          <svg className="w-full h-full" viewBox="0 0 480 260" fill="none">
            <defs>
              <linearGradient id="silkLeftGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6E308F" stopOpacity="0.45" />
                <stop offset="45%" stopColor="#9333EA" stopOpacity="0.30" />
                <stop offset="80%" stopColor="#C084FC" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FAF8FF" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path
              d="M -20,240 C 80,210 180,240 280,250 C 180,200 120,130 30,150 C -10,160 -30,200 -20,240 Z"
              fill="url(#silkLeftGrad)"
            />
            <path
              d="M -30,250 C 120,200 240,240 380,260 C 260,180 160,120 40,160 Z"
              fill="#FFFFFF"
              fillOpacity="0.4"
            />
          </svg>
        </motion.div>

        {/* ── 9. Right Undulating Satin Silk Wave/Ribbon (Bottom-Right) ── */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  y: [0, -10, 0],
                  rotate: [0, -1.8, 0],
                }
          }
          transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          style={{
            transform: `translate3d(${mouseOffset.x * 12}px, ${mouseOffset.y * 12}px, 0)`,
            transition: "transform 0.4s ease-out",
          }}
          className="absolute bottom-[-15px] right-[-20px] sm:right-[-10px] w-[300px] sm:w-[420px] h-[160px] sm:h-[220px] pointer-events-none"
        >
          <svg className="w-full h-full" viewBox="0 0 520 280" fill="none">
            <defs>
              <linearGradient id="silkRightGrad" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#6E308F" stopOpacity="0.50" />
                <stop offset="50%" stopColor="#9333EA" stopOpacity="0.32" />
                <stop offset="80%" stopColor="#C084FC" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FAF8FF" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path
              d="M 540,260 C 420,210 320,240 180,260 C 290,190 380,120 480,140 C 520,150 540,200 540,260 Z"
              fill="url(#silkRightGrad)"
            />
            <path
              d="M 550,270 C 400,200 280,230 140,260 C 260,170 360,110 490,140 Z"
              fill="#FFFFFF"
              fillOpacity="0.38"
            />
          </svg>
        </motion.div>
      </div>

      {/* ── Foreground Main Content (Floating with Subtle Parallax) ── */}
      <div className="relative z-20 max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 w-full text-center">
        {/* Main Headline matching "The Western Australian Difference" style */}
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transform: `translate3d(${mouseOffset.x * -4}px, ${mouseOffset.y * -4}px, 0)`,
            transition: "transform 0.3s ease-out",
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            letterSpacing: "-0.035em",
          }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[60px] font-black tracking-tight leading-[1.14] mb-4 sm:mb-6"
        >
          <style>{"@keyframes about-shine { from { background-position: 150% 0; } to { background-position: -100% 0; } }"}</style>
          <span
            className="block text-center bg-clip-text text-transparent drop-shadow-[0_4px_4px_rgba(91,52,144,0.22)]"
            style={{
              backgroundImage: "linear-gradient(110deg, #111827 0%, #374151 28%, #111827 44%, #4b5563 48.5%, #9ca3af 50%, #4b5563 51.5%, #111827 56%, #374151 80%, #111827 100%)",
              backgroundSize: "250% 100%",
              animation: shouldReduceMotion ? "none" : "about-shine 5s linear infinite",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Bridging Pakistan to
          </span>
          <span
            className="block text-center mt-1.5 sm:mt-2.5 bg-clip-text text-transparent drop-shadow-[0_4px_4px_rgba(91,52,144,0.28)]"
            style={{
              backgroundImage: "linear-gradient(110deg, #5b3490 0%, #5b3490 44%, #7d52b8 48.5%, #b79be0 50%, #7d52b8 51.5%, #5b3490 56%, #5b3490 100%)",
              backgroundSize: "250% 100%",
              animation: shouldReduceMotion ? "none" : "about-shine 5s linear infinite",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            World-Class Education
          </span>
        </motion.h1>

        {/* Action Buttons: Explore WAEN / Explore SCSA / Team (Clean Royal Purple Gradient & Lavender Frost Border) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 mt-6 sm:mt-8 lg:mt-9 mb-4"
        >
          {[
            {
              label: "Explore WAEN",
              href: "#/explore-waen",
              onClick: (e) => {
                if (onExploreWAEN) {
                  e.preventDefault();
                  onExploreWAEN();
                }
              },
            },
            { label: "Explore SCSA", href: "/what-is-scsa/" },
            { label: "CEO Message", href: "/ceo-message/" },
          ].map((btn, i) => (
            <motion.div
              key={btn.label}
              animate={shouldReduceMotion ? {} : { y: [0, -6, 0] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.45,
              }}
            >
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={btn.href}
                onClick={btn.onClick}
                className="px-7 py-3 sm:px-9 sm:py-3.5 rounded-full text-sm sm:text-base font-bold tracking-wide text-white inline-flex items-center gap-2.5 group transition-all duration-300 shadow-xl cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, #7d52b8 0%, #5b3490 55%, #4c1d95 100%)",
                  boxShadow: "0 14px 32px rgba(91, 52, 144, 0.28), 0 4px 12px rgba(126, 34, 206, 0.20)",
                  border: "1.5px solid rgba(241, 217, 170, 0.7)",
                  color: "#FFFFFF",
                  textDecoration: "none",
                }}
              >
                <span style={{ color: "#FFFFFF" }}>{btn.label}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" style={{ color: "#FFFFFF", stroke: "#FFFFFF" }} />
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
