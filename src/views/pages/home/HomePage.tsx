import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SCSARedesignSection from "./SCSARedesignSection";
import WAENSection from "./WAENSection";
import MainPillarsSection from "./MainPillarsSection";

import HomePathways from "./HomePathways";
import "./HomeHeroMobile.css";
import IbccEquivalenceSection from "./IbccEquivalenceSection";

// three.js is large: the 3D section loads in its own chunk so the hero paints first
const loadThreeD = () => import("./ThreeDSection");
const ThreeDSection = lazy(loadThreeD);

// keeps the 600vh scroll length while the 3D chunk arrives, so nothing below jumps
const ThreeDPlaceholder = () => (
  <div aria-hidden="true" style={{ height: "600vh", position: "relative" }}>
    <div style={{ position: "sticky", top: 0, height: "100vh", background: "#fcfcfc" }} />
  </div>
);

const AnimatedCounter = ({ end, prefix = "", suffix = "", text, duration = 2600 }: { end?: number, prefix?: string, suffix?: string, text?: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (text || end === undefined) return;
    let observer: IntersectionObserver;
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // starts slowly, accelerates, then settles on the figure
      const eased = progress < 0.5 ? 8 * Math.pow(progress, 4) : 1 - Math.pow(-2 * progress + 2, 4) / 2;
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    // counts up again each time the figures come back into view
    observer = new IntersectionObserver(
      (entries) => {
        cancelAnimationFrame(animationFrame);
        if (entries[0].isIntersecting) {
          startTime = 0;
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(0);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (observer) observer.disconnect();
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [end, duration, text]);

  return (
    <div ref={ref} style={{
      fontSize: 'clamp(2.6rem, 4.2vw, 3.9rem)',
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap',
      fontWeight: 900,
      fontFamily: '"Inter", system-ui, sans-serif',
      lineHeight: 1,
      letterSpacing: '-0.04em',
      background: 'linear-gradient(135deg, #4c1d95 0%, #9333ea 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      display: 'inline-block',
      filter: 'drop-shadow(0px 8px 12px rgba(107, 70, 193, 0.15))'
    }}>
      {text ? text : `${prefix}${count.toLocaleString("en-US")}${suffix}`}
    </div>
  );
};

const StatsSection = () => {
  const stats = [
    { num: 500000, suffix: '+', line1: 'Students Enrolled in', line2: 'Western Australian Schools' },
    { num: 18, suffix: '+', line1: 'Affiliated', line2: 'Countries' },
    { num: 12, prefix: 'K-Y', line1: 'Complete', line2: 'Pathway' },
    { num: 40, suffix: '+', line1: 'Years of', line2: 'International Delivery' }
  ];

  return (
    <section style={{ backgroundColor: '#ffffff', padding: '80px 5%', borderBottom: '1px solid #eaeaea', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '36px 28px', alignItems: 'center' }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '14px', minWidth: 0 }}>
            <AnimatedCounter end={stat.num} prefix={stat.prefix} suffix={stat.suffix} />
            <div style={{
              fontFamily: '"Inter", system-ui, sans-serif',
              fontSize: '1rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              lineHeight: 1.4,
              color: '#6b7280'
            }}>
              {stat.line1}<br />
              <span style={{ color: '#111827', fontWeight: 800 }}>{stat.line2}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


const HERO_STATEMENTS = [
  "Western Australian Curriculum, Now in Pakistan",
  "An IBCC-Recognized International Curriculum",
  "Global Pathways & Scholarship Opportunities",
];

export default function HomePage() {
  const [heroTextIndex, setHeroTextIndex] = useState(0);

  useEffect(() => {
    void loadThreeD();
    const timer = setInterval(() => {
      setHeroTextIndex((prev) => (prev + 1) % HERO_STATEMENTS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main id="main-content" className="royal-home">
      <section className="story-hero hero-animated-bg" aria-labelledby="hero-title" style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '85vh',
        padding: '90px 4vw 40px 4vw',
        justifyContent: 'flex-start',
        alignItems: 'center',
        background: 'linear-gradient(to bottom, #ffffff 0%, #ffffff 45%, transparent 75%), url("/waen-hero-bg-expanded.jpg")',
        backgroundPosition: 'center bottom',
        backgroundSize: '100vw auto',
        backgroundColor: '#ffffff',
        backgroundRepeat: 'no-repeat',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="hero-skyline" aria-hidden="true"><i /><i /></div>
        <style>
          {`
            @keyframes mapFloat {
              0% { transform: translateY(0px) rotate(0deg); }
              50% { transform: translateY(-10px) rotate(0.5deg); }
              100% { transform: translateY(0px) rotate(0deg); }
            }
            @keyframes fadeUp {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}
        </style>

        {/* Australia Map (Left) */}
        <div style={{ position: 'absolute', top: '15%', left: '8%', pointerEvents: 'none', zIndex: 1, animation: 'mapFloat 7s ease-in-out infinite' }}>
          <div style={{
            width: '200px',
            height: '200px',
            maskImage: 'url(/assets/australia.svg)',
            WebkitMaskImage: 'url(/assets/australia.svg)',
            maskSize: 'contain',
            WebkitMaskSize: 'contain',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
            background: 'linear-gradient(135deg, rgba(107, 70, 193, 0.4), rgba(74, 43, 134, 0.4))',
          }}></div>
        </div>

        {/* Pakistan Map (Right) */}
        <div style={{ position: 'absolute', top: '20%', right: '8%', pointerEvents: 'none', zIndex: 1, animation: 'mapFloat 8s ease-in-out infinite reverse' }}>
          <div style={{
            width: '180px',
            height: '200px',
            maskImage: 'url(/assets/pakistan.svg)',
            WebkitMaskImage: 'url(/assets/pakistan.svg)',
            maskSize: 'contain',
            WebkitMaskSize: 'contain',
            maskRepeat: 'no-repeat',
            WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskPosition: 'center',
            background: 'linear-gradient(135deg, rgba(107, 70, 193, 0.4), rgba(74, 43, 134, 0.4))',
          }}></div>
        </div>

        {/* Graduation Cap Flight Animation */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 2 }}>
          <style>
            {`
              /* the path moves a full-size track with transform (no layout per frame);
                 the cap itself only scales, turns and fades in step with it */
              @keyframes flyCapPath {
                0% { transform: translate(10%, 25%); }
                50% { transform: translate(50%, 10%); }
                100% { transform: translate(90%, 28%); }
              }
              @keyframes flyCap {
                0% { opacity: 0; transform: scale(0.5) rotate(-10deg); }
                10% { opacity: 0.25; transform: scale(1) rotate(5deg); }
                50% { transform: scale(1) rotate(-5deg); }
                90% { opacity: 0.25; transform: scale(1) rotate(5deg); }
                100% { opacity: 0; transform: scale(0.5) rotate(-10deg); }
              }
              .graduation-cap-track {
                position: absolute;
                inset: 0;
                animation: flyCapPath 12s infinite cubic-bezier(0.4, 0, 0.2, 1);
              }
              .graduation-cap {
                position: absolute;
                top: 0;
                left: 0;
                width: 38px;
                height: 38px;
                animation: flyCap 12s infinite cubic-bezier(0.4, 0, 0.2, 1);
                filter: drop-shadow(0 15px 15px rgba(107, 70, 193, 0.3)) blur(1.5px);
              }
            `}
          </style>
          <div className="graduation-cap-track">
          <div className="graduation-cap">
            <svg viewBox="0 0 24 24" fill="none" stroke="#6b46c1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
          </div>
        </div>

        <div className="hero-content" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '1200px', marginTop: '110px' }}>

          {/* Top Badge - Redesigned to be sleek, modern and unique without star */}
          <div className="hero-pill" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '2.5rem',
            background: '#f8f9fa',
            border: '1px solid rgba(0, 0, 0, 0.03)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04), 0 2px 8px rgba(0,0,0,0.02)',
            borderRadius: '50px',
            padding: '12px 32px',
            opacity: 0,
            animation: 'slideInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards'
          }}>
            {/* Glowing Purple Dot */}
            <div style={{
              width: '10px',
              height: '10px',
              backgroundColor: '#8b5cf6',
              borderRadius: '50%',
              flexShrink: 0,
              boxShadow: '0 0 12px 4px rgba(139, 92, 246, 0.4)'
            }}></div>
            <span style={{
              fontSize: '0.85rem', fontWeight: 800, letterSpacing: '0.12em',
              color: '#222222',
              textTransform: 'uppercase',
              display: 'flex'
            }}>
              <span key={heroTextIndex} style={{ animation: 'fadeUp 0.8s ease-out forwards' }}>
                {HERO_STATEMENTS[heroTextIndex]}
              </span>
            </span>
          </div>

          {/* Main Title and Aura */}
          <style>
            {`
              @keyframes titleShimmer {
                0% { background-position: 0% 50%; }
                100% { background-position: 200% 50%; }
              }
              .premium-title {
                background: linear-gradient(to right, #5b3490 0%, #5b3490 40%, #7d52b8 50%, #5b3490 60%, #5b3490 100%);
                background-size: 200% auto;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                animation: fadeUp 0.8s ease-out 0.4s forwards, titleShimmer 8s linear infinite;
                filter: drop-shadow(0px 10px 20px rgba(107, 70, 193, 0.4));
              }
              /* phones and tablets keep the still gradient: the moving shine repaints the whole title */
              @media (hover: none), (max-width: 900px) {
                .premium-title { animation: fadeUp 0.8s ease-out 0.4s forwards; }
              }
            `}
          </style>
          <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
            <div style={{
              position: 'absolute',
              top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              width: '100%', height: '120%',
              background: 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.15) 0%, rgba(255,255,255,0) 60%)',
              filter: 'blur(20px)', zIndex: 0,
              pointerEvents: 'none'
            }}></div>
            <h1 id="hero-title" className="premium-title" style={{
              fontSize: 'clamp(4rem, 12vw, 13rem)',
              lineHeight: 0.9,
              margin: '0 0 1rem 0',
              padding: 0,
              fontWeight: 900,
              fontFamily: '"Space Grotesk", sans-serif',
              letterSpacing: '-0.05em',
              position: 'relative',
              zIndex: 10,
              opacity: 0
            }}>
              WAEN
            </h1>
          </div>

          {/* Supporting Line */}
          <p style={{
            fontSize: 'clamp(1.1rem, 1.8vw, 1.45rem)',
            fontWeight: 600,
            color: '#5b4b75',
            maxWidth: 'none',
            width: 'fit-content',
            whiteSpace: 'nowrap',
            margin: '1rem auto 3rem',
            padding: '1.1rem 2.2rem',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.28) 100%)',
            backdropFilter: 'blur(18px) saturate(180%)',
            WebkitBackdropFilter: 'blur(18px) saturate(180%)',
            borderRadius: '24px',
            border: '1.5px solid rgba(255, 255, 255, 0.85)',
            boxShadow: '0 22px 46px -22px rgba(76, 29, 149, 0.35), inset 0 2px 3px rgba(255, 255, 255, 0.9), inset 0 -1.5px 2px rgba(138, 92, 246, 0.12)',
            lineHeight: 1.6,
            fontFamily: '"Nunito Sans", system-ui, sans-serif',
            opacity: 0,
            letterSpacing: '0.01em',
            animation: 'fadeUp 0.8s ease-out 0.6s forwards'
          }}>
            Bringing a Government Backed Western Australian Curriculum,{' '}
            <span style={{ fontWeight: 700, color: '#6b38fb', borderBottom: '3px solid rgba(139, 92, 246, 0.35)', paddingBottom: '2px' }}>to Pakistan.</span>
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', opacity: 0, animation: 'fadeUp 0.8s ease-out 0.8s forwards' }}>
            <style>
              {`
                @keyframes slideInLeft {
                  0% { transform: translateX(-100px); opacity: 0; }
                  100% { transform: translateX(0); opacity: 1; }
                }
                @keyframes floatGlow {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-6px); }
                }
                .hero-glow-btn {
                  background: #5b3490;
                  color: #ffffff;
                  padding: 18px 80px;
                  border-radius: 50px;
                  font-size: 1.15rem;
                  font-weight: 700;
                  text-decoration: none;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  gap: 15px;
                  min-width: 300px;
                  transition: all 0.3s ease;
                  animation: floatGlow 3.5s infinite ease-in-out;
                  box-shadow: 0 14px 30px rgba(91, 52, 144, 0.34);
                  border: 1px solid rgba(255,255,255,0.1);
                  position: relative;
                  overflow: hidden;
                }
                .hero-glow-btn::after {
                  content: '';
                  position: absolute;
                  top: 0; left: 0;
                  width: 50%; height: 100%;
                  background: linear-gradient(to right, transparent, rgba(255,255,255,0.3), transparent);
                  transform: translateX(-200%) skewX(-20deg);
                  animation: heroBtnShine 6s infinite ease-in-out;
                }
                @keyframes heroBtnShine {
                  0% { transform: translateX(-200%) skewX(-20deg); }
                  45%, 100% { transform: translateX(400%) skewX(-20deg); }
                }
                .hero-glow-btn:hover {
                  background: #6c43a3;
                  color: #ffffff;
                }
              `}
            </style>
            <Link to="/what-is-waen/" className="hero-glow-btn">
              Discover WAEN
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
          </div>
        </div>
      </section>

      <MainPillarsSection />

      <Suspense fallback={<ThreeDPlaceholder />}>
        <ThreeDSection />
      </Suspense>

      {/* Curriculum Pathways cards, right after the 3D "Western Australian Difference" section */}
      <HomePathways />







      {/* ── WAEN Growing Tree & Institutional Partnership Section ── */}
      <IbccEquivalenceSection />

      <WAENSection partnerHref="/eoi-form/" />







      {/* ── Modern SCSA Hero Showcase (Matching User Mockup) ── */}
      <SCSARedesignSection />

      {/* Key numbers: 500,000+ students, 18+ countries, K-Y12, 40+ years (placed under the SCSA section) */}
      <StatsSection />

      {/* ── Final CTA Banner: Let's Create Brighter Futures Together ── */}
      <section className="relative py-20 px-4 sm:px-8 overflow-hidden bg-white">
        <style>{`
          @keyframes ctaBubbleFloat {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-12px) scale(1.06); }
          }
          @keyframes ctaBtnFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }
          @keyframes ctaBubbleRain {
            0% { transform: translateY(-30px); opacity: 0; }
            15% { opacity: 0.85; }
            85% { opacity: 0.85; }
            100% { transform: translateY(420px); opacity: 0; }
          }
        `}</style>
        {/* Falling small glowing bubbles rain on white outer background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[
            { left: "4%", size: 8, dur: "4.8s", delay: "-0.4s", opacity: 0.55 },
            { left: "10%", size: 11, dur: "6.2s", delay: "-2.1s", opacity: 0.45 },
            { left: "16%", size: 7, dur: "4.3s", delay: "-1.3s", opacity: 0.6 },
            { left: "23%", size: 10, dur: "5.7s", delay: "-3.5s", opacity: 0.42 },
            { left: "31%", size: 8, dur: "4.9s", delay: "-0.9s", opacity: 0.5 },
            { left: "42%", size: 12, dur: "6.5s", delay: "-4.2s", opacity: 0.4 },
            { left: "54%", size: 7, dur: "4.4s", delay: "-2.7s", opacity: 0.58 },
            { left: "65%", size: 9, dur: "5.3s", delay: "-1.6s", opacity: 0.48 },
            { left: "74%", size: 11, dur: "6.0s", delay: "-3.1s", opacity: 0.44 },
            { left: "82%", size: 8, dur: "4.7s", delay: "-0.6s", opacity: 0.55 },
            { left: "89%", size: 10, dur: "5.5s", delay: "-2.4s", opacity: 0.46 },
            { left: "95%", size: 7, dur: "4.2s", delay: "-1.9s", opacity: 0.6 },
          ].map((b, idx) => (
            <div
              key={idx}
              className="absolute rounded-full"
              style={{
                left: b.left,
                top: "-20px",
                width: `${b.size}px`,
                height: `${b.size}px`,
                opacity: b.opacity,
                background: "radial-gradient(circle at 30% 30%, rgba(192,132,252,0.85), rgba(88,44,131,0.35))",
                boxShadow: "0 2px 10px rgba(88,44,131,0.25)",
                animation: `ctaBubbleRain ${b.dur} linear ${b.delay} infinite`,
              }}
            />
          ))}
        </div>
        <div className="max-w-[960px] mx-auto relative z-10">
          {/* Floating Ambient Bubbles */}
          <div aria-hidden="true" className="absolute -top-7 -left-6 w-16 h-16 rounded-full bg-gradient-to-br from-white to-purple-200 shadow-lg opacity-85 pointer-events-none" style={{ animation: "ctaBubbleFloat 5s ease-in-out infinite" }} />
          <div aria-hidden="true" className="absolute -bottom-6 left-12 w-11 h-11 rounded-full bg-gradient-to-br from-white to-purple-200 shadow-md opacity-80 pointer-events-none" style={{ animation: "ctaBubbleFloat 6.2s ease-in-out infinite 1.1s" }} />
          <div aria-hidden="true" className="absolute top-1/2 -left-8 w-8 h-8 rounded-full bg-gradient-to-br from-white to-purple-300 shadow-md opacity-75 pointer-events-none" style={{ animation: "ctaBubbleFloat 4.8s ease-in-out infinite 0.5s" }} />
          <div aria-hidden="true" className="absolute -top-5 right-16 w-14 h-14 rounded-full bg-gradient-to-br from-white to-purple-200 shadow-lg opacity-85 pointer-events-none" style={{ animation: "ctaBubbleFloat 5.6s ease-in-out infinite 0.8s" }} />
          <div aria-hidden="true" className="absolute -bottom-7 -right-4 w-18 h-18 rounded-full bg-gradient-to-br from-white to-purple-200 shadow-lg opacity-85 pointer-events-none" style={{ animation: "ctaBubbleFloat 6.5s ease-in-out infinite 1.7s" }} />
          <div aria-hidden="true" className="absolute top-1/3 -right-7 w-9 h-9 rounded-full bg-gradient-to-br from-white to-purple-300 shadow-md opacity-75 pointer-events-none" style={{ animation: "ctaBubbleFloat 5.2s ease-in-out infinite 2.2s" }} />

          <div
            className="relative rounded-[24px] py-10 sm:py-12 px-6 sm:px-10 text-center shadow-[0_24px_55px_-15px_rgba(88,44,131,0.45)] overflow-hidden"
            style={{
              background: "#582c83",
            }}
          >
            <h2 className="relative z-10 text-2xl sm:text-4xl lg:text-[2.7rem] font-black text-white tracking-tight mb-9 leading-tight">
              Let&apos;s Create Brighter Futures Together
            </h2>
            <Link
              to="/contact-us/"
              className="mt-2 inline-flex items-center gap-3 bg-white text-[#582c83] font-extrabold text-base sm:text-lg px-11 py-4.5 rounded-full shadow-[0_14px_32px_rgba(0,0,0,0.25)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-all duration-200 no-underline"
              style={{ animation: "ctaBtnFloat 4.2s ease-in-out infinite" }}
            >
              <span>Get in Touch</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
