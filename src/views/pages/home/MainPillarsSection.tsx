import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap, ScrollTrigger } from "../../../controllers/motion";

interface Pillar {
  id: string;
  title: string;
  desc: string;
  href: string;
  icon: React.ReactNode;
}

const pillars: Pillar[] = [
  {
    id: "affiliate",
    title: "Official Affiliate",
    desc: "WAEN serves as the official affiliate for Western Australian Curriculum pathways in Pakistan.",
    href: "/what-is-waen/",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: "curriculum",
    title: "Curriculum Readiness",
    desc: "WAEN helps schools prepare for successful adoption through structured academic and implementation support.",
    href: "/curriculum/",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    id: "educator",
    title: "Educator Support",
    desc: "WAEN strengthens teacher readiness through orientation, guidance and continuous academic engagement.",
    href: "/support/",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <circle cx="19" cy="11" r="2" />
        <path d="M19 8v1" />
        <path d="M19 13v1" />
      </svg>
    ),
  },
  {
    id: "pathway",
    title: "Pathway Connection",
    desc: "WAEN helps connect schools and learners with recognized senior secondary and future study pathways.",
    href: "/future-study/",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
];

export default function MainPillarsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const ambientGlowRef = useRef<HTMLDivElement | null>(null);
  const cardWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardInnerRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // State for dynamic mouse-driven specular sheen on cards
  const [sheens, setSheens] = useState<{ x: number; y: number; active: boolean }[]>([
    { x: 50, y: 50, active: false },
    { x: 50, y: 50, active: false },
    { x: 50, y: 50, active: false },
    { x: 50, y: 50, active: false },
  ]);

  // Static layout fixed in place - no scroll pinning or scattering
  React.useLayoutEffect(() => {
    const cards = cardWrapRefs.current.filter(Boolean) as HTMLDivElement[];
    const dock = dockRef.current;
    if (dock) {
      gsap.set(dock, { clearProps: "all", opacity: 1, scale: 1 });
    }
    if (cards.length > 0) {
      gsap.set(cards, { clearProps: "all", opacity: 1, scale: 1 });
    }
    if (ambientGlowRef.current) {
      gsap.set(ambientGlowRef.current, { clearProps: "all", opacity: 0.85 });
    }
  }, []);

  // ── Desktop Interactive 3D Tilt & Specular Sheen ──
  const handleCardMouseMove = (index: number, e: React.MouseEvent<HTMLAnchorElement>) => {
    const cardEl = cardInnerRefs.current[index];
    if (!cardEl) return;

    const rect = cardEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Normalised tilt angles
    const rotateY = ((x - centerX) / centerX) * 10;
    const rotateX = ((y - centerY) / centerY) * -10;

    gsap.to(cardEl, {
      rotateX,
      rotateY,
      z: 18,
      duration: 0.25,
      ease: "power2.out",
      transformPerspective: 1000,
    });

    setSheens((prev) => {
      const copy = [...prev];
      copy[index] = { x, y, active: true };
      return copy;
    });
  };

  const handleCardMouseLeave = (index: number) => {
    const cardEl = cardInnerRefs.current[index];
    if (!cardEl) return;

    gsap.to(cardEl, {
      rotateX: 0,
      rotateY: 0,
      z: 0,
      duration: 0.55,
      ease: "power2.out",
    });

    setSheens((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], active: false };
      return copy;
    });
  };

  return (
    <section ref={sectionRef} className="main-pillars-section">
      <style>
        {`
          @keyframes dockFloat {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-5px);
            }
          }

          .main-pillars-section {
            position: relative;
            z-index: 25;
            width: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            margin-top: 35px;
            padding: 0 4% 50px 4%;
            background: transparent;
            perspective: 1400px;
            box-sizing: border-box;
          }

          .pillars-floating-dock {
            position: relative;
            width: 100%;
            max-width: 1100px;
            border-radius: 26px;
            padding: 14px 16px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.35) 100%);
            backdrop-filter: blur(28px) saturate(190%);
            -webkit-backdrop-filter: blur(28px) saturate(190%);
            border: 1.5px solid rgba(255, 255, 255, 0.85);
            box-shadow: 
              0 24px 60px -15px rgba(134, 90, 207, 0.25),
              0 10px 25px -10px rgba(17, 24, 39, 0.08),
              inset 0 2px 3px rgba(255, 255, 255, 0.95),
              inset 0 -1px 2px rgba(255, 255, 255, 0.4);
            animation: dockFloat 6s ease-in-out infinite;
            transition: box-shadow 0.4s ease, border-color 0.4s ease;
            transform-style: preserve-3d;
          }

          .pillars-floating-dock:hover {
            box-shadow: 
              0 32px 75px -15px rgba(134, 90, 207, 0.35),
              0 15px 35px -10px rgba(17, 24, 39, 0.12),
              inset 0 2px 3px rgba(255, 255, 255, 1);
            border-color: rgba(255, 255, 255, 0.95);
          }

          /* Ambient luminous glows behind frosted glass */
          .dock-ambient-glow {
            position: absolute;
            inset: -10px;
            border-radius: 36px;
            background: radial-gradient(circle at 50% 50%, rgba(134, 90, 207, 0.35) 0%, rgba(107, 70, 193, 0.18) 50%, transparent 75%);
            filter: blur(35px);
            z-index: 0;
            pointer-events: none;
            opacity: 0.85;
          }

          .main-pillars-grid {
            position: relative;
            z-index: 2;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
            transform-style: preserve-3d;
          }

          .main-pillar-card-wrap {
            position: relative;
            display: flex;
            transform-style: preserve-3d;
            will-change: transform, opacity;
          }

          .main-pillar-glow {
            position: absolute;
            inset: -6px -5px;
            border-radius: 24px;
            filter: blur(20px);
            opacity: 0.6;
            z-index: 1;
            pointer-events: none;
            background: radial-gradient(ellipse at 50% 50%, rgba(134, 90, 207, 0.75) 0%, rgba(134, 90, 207, 0.3) 50%, transparent 75%);
            transition: opacity 0.4s ease, transform 0.4s ease;
          }

          .main-pillar-card-wrap:hover .main-pillar-glow {
            opacity: 0.95;
            transform: scale(1.08);
          }

          .main-pillar-card {
            position: relative;
            z-index: 2;
            width: 100%;
            border-radius: 18px;
            padding: 16px 14px 18px 14px;
            display: flex;
            flex-direction: column;
            background: linear-gradient(140deg, #5a2ea6 0%, #431d84 45%, #28104f 100%);
            border: 1.5px solid rgba(255, 255, 255, 0.38);
            box-shadow: 
              0 14px 30px -6px rgba(95, 52, 168, 0.35),
              0 6px 12px -3px rgba(0, 0, 0, 0.1),
              inset 0 1.5px 2px rgba(255, 255, 255, 0.55),
              inset 0 -1.5px 2px rgba(0, 0, 0, 0.15);
            backdrop-filter: blur(24px) saturate(200%);
            -webkit-backdrop-filter: blur(24px) saturate(200%);
            text-decoration: none;
            overflow: hidden;
            transform-style: preserve-3d;
            transition: box-shadow 0.35s ease, border-color 0.35s ease, background 0.35s ease;
          }

          .main-pillar-card:hover {
            background: linear-gradient(140deg, #6c3bbd 0%, #4f249a 45%, #32155f 100%);
            border-color: rgba(255, 255, 255, 0.7);
            box-shadow: 
              0 24px 50px -8px rgba(134, 90, 207, 0.55),
              0 8px 18px -3px rgba(0, 0, 0, 0.16),
              inset 0 2px 3px rgba(255, 255, 255, 0.8);
          }

          /* Dynamic interactive specular light reflection */
          .main-pillar-sheen {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 10;
            border-radius: 18px;
            opacity: 0;
            transition: opacity 0.3s ease;
          }

          .main-pillar-sheen.active {
            opacity: 1;
          }

          .main-pillar-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 12px;
          }

          .main-pillar-icon-box {
            width: 38px;
            height: 38px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.22);
            border: 1px solid rgba(255, 255, 255, 0.45);
            box-shadow: 0 6px 14px rgba(76, 29, 149, 0.22), inset 0 1px 1.5px rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            transition: all 0.3s ease;
          }

          .main-pillar-card:hover .main-pillar-icon-box {
            background: rgba(255, 255, 255, 0.32);
            border-color: rgba(255, 255, 255, 0.7);
            transform: scale(1.05);
          }

          .main-pillar-arrow-btn {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.18);
            border: 1px solid rgba(255, 255, 255, 0.35);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #FFFFFF;
            transition: all 0.3s ease;
          }

          .main-pillar-arrow-btn svg {
            width: 12px;
            height: 12px;
          }

          .main-pillar-card:hover .main-pillar-arrow-btn {
            background: #FFFFFF;
            color: #865acf;
            transform: translate(2px, -2px) scale(1.05);
            border-color: #FFFFFF;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
          }

          .main-pillar-title {
            font-size: 1.02rem;
            font-weight: 700;
            color: #FFFFFF;
            letter-spacing: -0.015em;
            margin: 0 0 6px 0;
            line-height: 1.25;
            text-shadow: 0 2px 6px rgba(76, 29, 149, 0.4);
          }

          .main-pillar-desc {
            font-size: 0.8rem;
            line-height: 1.45;
            color: rgba(255, 255, 255, 0.92);
            margin: 0;
            flex-grow: 1;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
          }

          @media (max-width: 1200px) {
            .main-pillars-grid {
              grid-template-columns: repeat(2, 1fr);
              gap: 12px;
            }
          }

          @media (max-width: 640px) {
            .main-pillars-section {
              margin-top: 25px;
              padding: 0 14px 40px 14px;
            }
            .pillars-floating-dock {
              padding: 12px;
              border-radius: 20px;
            }
            .main-pillars-grid {
              grid-template-columns: 1fr;
              gap: 10px;
            }
          }
        
          /* Glassmorphism: tinted frosted glass over soft moving colour */
          .main-pillars-section .pillars-floating-dock { background: rgba(255, 255, 255, 0.28); backdrop-filter: none; -webkit-backdrop-filter: none; }
          .main-pillars-section .main-pillars-grid::before,
          .main-pillars-section .main-pillars-grid::after { content: ""; position: absolute; z-index: -1; border-radius: 50%; pointer-events: none; animation: glassDrift 7s ease-in-out infinite alternate; }
          .main-pillars-section .main-pillars-grid::before { left: -3%; top: -28px; width: 42%; height: 125%; background: radial-gradient(closest-side, rgba(88, 44, 131, 0.7) 25%, rgba(88, 44, 131, 0) 100%); }
          .main-pillars-section .main-pillars-grid::after { right: 4%; bottom: -34px; width: 46%; height: 130%; background: radial-gradient(closest-side, rgba(88, 44, 131, 0.65) 20%, rgba(88, 44, 131, 0) 100%); animation-delay: -3.5s; }
          @keyframes glassDrift { from { transform: translate(0, 0) scale(0.92); } to { transform: translate(14%, 6%) scale(1.08); } }
          .main-pillars-section .main-pillar-card { background: linear-gradient(135deg, rgba(88, 44, 131, 0.94) 0%, rgba(88, 44, 131, 0.9) 55%, rgba(88, 44, 131, 0.96) 100%); backdrop-filter: blur(18px) saturate(185%); -webkit-backdrop-filter: blur(18px) saturate(185%); border: 1px solid rgba(255, 255, 255, 0.5); box-shadow: 0 22px 40px -18px rgba(88, 44, 131, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.65), inset 0 0 28px rgba(255, 255, 255, 0.1); }
          .main-pillars-section .main-pillar-card:hover { background: linear-gradient(135deg, rgba(104, 54, 152, 0.96) 0%, rgba(88, 44, 131, 0.94) 100%); border-color: rgba(255, 255, 255, 0.8); }
          .main-pillars-section .main-pillar-card::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(118deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.04) 28%, transparent 29%, transparent 100%); }
          .main-pillars-section .main-pillar-card::after { content: ""; position: absolute; top: -30%; bottom: -30%; left: -75%; width: 40%; pointer-events: none; background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.22), transparent); transform: skewX(-18deg); animation: glassSweep 5.5s ease-in-out infinite; }
          @keyframes glassSweep { 0%, 55% { left: -75%; } 90%, 100% { left: 145%; } }
          .main-pillars-section .main-pillar-card p, .main-pillars-section .main-pillar-card h3 { text-shadow: 0 1px 3px rgba(20, 6, 45, 0.5); }
          @media (prefers-reduced-motion: reduce) { .main-pillars-section .main-pillars-grid::before, .main-pillars-section .main-pillars-grid::after, .main-pillars-section .main-pillar-card::after { animation: none; } }
        `}
      </style>

      <div ref={dockRef} className="pillars-floating-dock">
        <div ref={ambientGlowRef} className="dock-ambient-glow" />
        <div className="main-pillars-grid">
          {pillars.map((pillar, index) => (
            <div
              className="main-pillar-card-wrap"
              key={pillar.id}
              ref={(el) => {
                cardWrapRefs.current[index] = el;
              }}
            >
              <div className="main-pillar-glow" />
              <Link
                to={pillar.href}
                className="main-pillar-card"
                data-magnetic
                ref={(el) => {
                  cardInnerRefs.current[index] = el;
                }}
                onMouseMove={(e) => handleCardMouseMove(index, e)}
                onMouseLeave={() => handleCardMouseLeave(index)}
              >
                {/* Dynamic Specular Sheen responding to cursor */}
                <div
                  className={`main-pillar-sheen ${sheens[index].active ? "active" : ""}`}
                  style={{
                    background: `radial-gradient(circle 180px at ${sheens[index].x}px ${sheens[index].y}px, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 80%)`,
                  }}
                />

                <div className="main-pillar-top">
                  <div className="main-pillar-icon-box">{pillar.icon}</div>
                  <div className="main-pillar-arrow-btn">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </div>
                <h3 className="main-pillar-title">{pillar.title}</h3>
                <p className="main-pillar-desc">{pillar.desc}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
