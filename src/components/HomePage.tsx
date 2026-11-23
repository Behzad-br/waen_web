import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  contact,
  curriculumStages,
  learningAreas,
  services,
} from "../data/content";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "../lib/motion";
import { useSound } from "./Systems";
import ThreeDSection from "./ThreeDSection";
import SCSARedesignSection from "./scsa/SCSARedesignSection";
import WAENSection from "./WAENSection";
import MainPillarsSection from "./MainPillarsSection";

import WaceRecognitionSection from "./WaceRecognitionSection";
import IbccEquivalenceSection from "./IbccEquivalenceSection";
const AnimatedCounter = ({ end, suffix = "", text, duration = 3000 }: { end?: number, suffix?: string, text?: string, duration?: number }) => {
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
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          startTime = 0;
          animationFrame = requestAnimationFrame(animate);
          observer.disconnect();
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
      fontSize: 'clamp(2.75rem, 4.4vw, 4.25rem)',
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
      {text ? text : `${count}${suffix}`}
    </div>
  );
};

const StatsSection = () => {
  const stats = [
    { num: 1100, suffix: '+', line1: 'Affiliated', line2: 'Schools' },
    { num: 18, suffix: '+', line1: 'Affiliated', line2: 'Countries' },
    { text: 'K-Y12', line1: 'Complete', line2: 'Pathway' },
    { num: 40, suffix: '+', line1: 'Years of', line2: 'International Delivery' }
  ];

  return (
    <section style={{ backgroundColor: '#ffffff', padding: '80px 5%', borderBottom: '1px solid #eaeaea', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '36px 28px', alignItems: 'center' }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <AnimatedCounter end={stat.num} suffix={stat.suffix} text={stat.text} />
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

// Legacy inlined pillars replaced by imported 3D Anti-Gravity component
const _LegacyPillars = () => {
  const pillars = [
    {
      id: "affiliate",
      title: "Official Affiliate",
      desc: "WAEN serves as the official affiliate for Western Australian education pathways in Pakistan.",
      href: "/what-is-waen/",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      )
    },
    {
      id: "curriculum",
      title: "Curriculum Readiness",
      desc: "We help schools prepare for successful adoption through structured academic and implementation support.",
      href: "/curriculum-support/",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      )
    },
    {
      id: "educator",
      title: "Educator Support",
      desc: "We strengthen teacher readiness through orientation, guidance and continuous academic engagement.",
      href: "/support/",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <circle cx="19" cy="11" r="2" />
          <path d="M19 8v1" />
          <path d="M19 13v1" />
        </svg>
      )
    },
    {
      id: "pathway",
      title: "Pathway Connection",
      desc: "We help connect schools and learners with recognized senior secondary and future study pathways.",
      href: "/future-study/",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      )
    }
  ];

  return (
    <section className="main-pillars-section">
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
            padding: 0 4% 50px 4%;
            margin-top: 25px;
            background: transparent;
            display: flex;
            justify-content: center;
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
          }

          .main-pillar-card-wrap {
            position: relative;
            display: flex;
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
            opacity: 0.9;
            transform: scale(1.05);
          }

          .main-pillar-card {
            position: relative;
            z-index: 2;
            width: 100%;
            border-radius: 18px;
            padding: 16px 14px 18px 14px;
            display: flex;
            flex-direction: column;
            background: linear-gradient(140deg, rgba(148, 106, 222, 0.78) 0%, rgba(134, 90, 207, 0.68) 40%, rgba(95, 52, 168, 0.82) 100%);
            border: 1.5px solid rgba(255, 255, 255, 0.38);
            box-shadow: 
              0 14px 30px -6px rgba(95, 52, 168, 0.35),
              0 6px 12px -3px rgba(0, 0, 0, 0.1),
              inset 0 1.5px 2px rgba(255, 255, 255, 0.55),
              inset 0 -1.5px 2px rgba(0, 0, 0, 0.15);
            backdrop-filter: blur(24px) saturate(200%);
            -webkit-backdrop-filter: blur(24px) saturate(200%);
            text-decoration: none;
            transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease, background 0.35s ease;
          }

          .main-pillar-card:hover {
            transform: translateY(-5px);
            background: linear-gradient(140deg, rgba(162, 122, 235, 0.88) 0%, rgba(134, 90, 207, 0.78) 45%, rgba(108, 62, 185, 0.9) 100%);
            border-color: rgba(255, 255, 255, 0.7);
            box-shadow: 
              0 20px 45px -8px rgba(134, 90, 207, 0.5),
              0 8px 18px -3px rgba(0, 0, 0, 0.16),
              inset 0 2px 3px rgba(255, 255, 255, 0.8);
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

          .main-pillar-icon-box svg {
            width: 19px;
            height: 19px;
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
              padding: 0 16px 40px 16px;
              margin-top: 20px;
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
        `}
      </style>

      <div className="pillars-floating-dock">
        <div className="dock-ambient-glow" />
        <div className="main-pillars-grid">
          {pillars.map((pillar) => (
            <div className="main-pillar-card-wrap" key={pillar.id}>
              <div className="main-pillar-glow" />
              <Link
                to={pillar.href}
                className="main-pillar-card"
                data-magnetic
              >
                <div className="main-pillar-top">
                  <div className="main-pillar-icon-box">
                    {pillar.icon}
                  </div>
                  <div className="main-pillar-arrow-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
};


const aboutPoints = [
  {
    title: "Global Network",
    text: "Pakistan offices in Gujranwala, Lahore and Islamabad, connected to Western Australian curriculum work.",
    image: "/assets/atmosphere-hall.png",
    focus: "50% 58%",
    extra: "/assets/network-schools.png",
    href: "/contact-us/",
    action: "Contact offices",
    chips: contact.offices.map((office) => ({
      label: `${office.city} · ${office.label}`,
      href: "/contact-us/" as const,
    })),
  },
  {
    title: "Comprehensive Curriculum",
    text: "Kindergarten to Year 12 through K–2, K–10, WACE and WAM.",
    image: "/assets/au-kids-classroom.png",
    extra: "/assets/curriculum-wace.png",
    href: "/k-10/",
    action: "Open curriculum",
    chips: [
      { label: "K–2", href: "/kindergarten/" },
      { label: "K–10", href: "/k-10/" },
      { label: "WACE", href: "/wace/" },
      { label: "WAM", href: "/wam/" },
    ],
  },
  {
    title: "Professional Support",
    text: "Curriculum implementation, educator learning and classroom resources.",
    image: "/assets/service-curriculum.webp",
    extra: "/assets/career-workshop.png",
    href: "/curriculum-support/",
    action: "Curriculum support",
    chips: services.map((service) => ({
      label: service.title,
      href: service.href,
    })),
  },
  {
    title: "Student Opportunities",
    text: "Language learning, cultural exchange and published future-study options.",
    image: "/assets/career-campus.png",
    extra: "/assets/service-culture.webp",
    video: "/assets/au-education.mp4",
    href: "/future-study/",
    action: "Future study",
    chips: [
      { label: "Language Learning", href: "/language-learning/" },
      { label: "Cultural Exchange", href: "/cultural-exchange/" },
      { label: "Future Study", href: "/future-study/" },
    ],
  },
];



const hotspots = [
  {
    id: "k2",
    x: "18%",
    y: "62%",
    short: "K–2",
    title: "Kindergarten–Year 2",
    text: "Play, observation and the first habits of learning.",
    href: "/kindergarten/",
  },
  {
    id: "k10",
    x: "46%",
    y: "38%",
    short: "K–10",
    title: "K–10",
    text: "Eight learning areas, year by year.",
    href: "/k-10/",
  },
  {
    id: "wace",
    x: "74%",
    y: "28%",
    short: "WACE",
    title: "WACE",
    text: "A two-year senior secondary pathway.",
    href: "/wace/",
  },
  {
    id: "support",
    x: "68%",
    y: "72%",
    short: "Support",
    title: "School support",
    text: "Implementation help for educators and schools.",
    href: "/support/",
  },
];

const mapRoute =
  "M18 62 C 28 50, 36 42, 46 38 C 58 32, 68 28, 74 28 C 80 46, 76 62, 68 72";

const pathStars = [
  { side: "left", x: "3.2%", y: "4%" },
  { side: "right", x: "3.8%", y: "6%" },
  { side: "left", x: "6.5%", y: "11%" },
  { side: "right", x: "5%", y: "13%" },
  { side: "left", x: "2.8%", y: "19%" },
  { side: "right", x: "7%", y: "21%" },
  { side: "left", x: "5.4%", y: "28%" },
  { side: "right", x: "3.4%", y: "30%" },
  { side: "left", x: "3%", y: "37%" },
  { side: "right", x: "6.2%", y: "39%" },
  { side: "left", x: "7%", y: "46%" },
  { side: "right", x: "2.6%", y: "48%" },
  { side: "left", x: "3.6%", y: "55%" },
  { side: "right", x: "5.8%", y: "58%" },
  { side: "left", x: "6%", y: "66%" },
  { side: "right", x: "3.2%", y: "68%" },
  { side: "left", x: "2.5%", y: "75%" },
  { side: "right", x: "6.6%", y: "78%" },
  { side: "left", x: "5%", y: "85%" },
  { side: "right", x: "4%", y: "87%" },
  { side: "left", x: "3.4%", y: "93%" },
  { side: "right", x: "5.4%", y: "95%" },
];

export default function HomePage() {
  const root = useRef<HTMLElement | null>(null);
  const [spot, setSpot] = useState(hotspots[0].id);
  const [compare, setCompare] = useState(52);
  const mapHeld = useRef(false);
  const mapLockUntil = useRef(0);
  const { playUi } = useSound();
  const activeSpot = hotspots.find((item) => item.id === spot) ?? hotspots[0];

  const heroStatements = [
    "Western Australian Education, Now in Pakistan",
    "An IBCC-Recognized International Curriculum",
    "Global Pathways & Scholarship Opportunities"
  ];
  const [heroTextIndex, setHeroTextIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroTextIndex((prev) => (prev + 1) % heroStatements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const videos = root.current?.querySelectorAll<HTMLVideoElement>("video");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videos?.forEach((video) => video.pause());
      return;
    }
    videos?.forEach((video) => {
      void video.play()?.catch(() => undefined);
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const section = root.current?.querySelector(".story-map");
    if (!section) return;

    const timer = window.setInterval(() => {
      if (mapHeld.current || Date.now() < mapLockUntil.current) return;
      const rect = section.getBoundingClientRect();
      const view = window.innerHeight;
      const inView = rect.top < view * 0.72 && rect.bottom > view * 0.28;
      if (!inView) return;
      setSpot((current) => {
        const index = hotspots.findIndex((item) => item.id === current);
        return hotspots[(index + 1) % hotspots.length].id;
      });
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const title = root.current?.querySelector(".story-hero-title");
        if (title) {
          gsap.from(title, {
            y: 40,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
          });
        }

        gsap.from(".royal-hero-veil-glow, .royal-hero-veil-sweep", {
          opacity: 0,
          duration: 1.8,
          stagger: 0.2,
          ease: "power2.out",
        });
        gsap.from(".story-hero-copy > *:not(.story-hero-title):not(.royal-actions)", {
          y: 22,
          opacity: 0,
          stagger: 0.1,
          duration: 0.75,
          delay: 0.55,
          ease: "power2.out",
        });
        gsap.from(".story-hero .royal-btn", {
          y: 18,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          delay: 0.85,
          ease: "power3.out",
        });

        gsap.to(".story-hero-film img", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".story-hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.utils.toArray<HTMLElement>(".story-reveal").forEach((block) => {
          gsap.from(block.querySelectorAll(".story-reveal-item"), {
            y: 28,
            stagger: 0.07,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 78%",
              once: true,
            },
          });
        });

        // 3D Card Entrance Animation (Secret Sky Style)
        const cards3D = gsap.utils.toArray<HTMLElement>(".wa-3d-card");
        if (cards3D.length > 0) {
          gsap.from(cards3D, {
            z: -1000,
            y: 200,
            scale: 0.3,
            opacity: 0,
            rotationX: 45,
            rotationY: 15,
            stagger: 0.15,
            duration: 1.5,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: ".wa-difference",
              start: "top 60%",
              once: true,
            }
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            once: true,
            onEnter: () => {
              const state = { n: 0 };
              el.textContent = "0";
              gsap.to(state, {
                n: end,
                duration: 1.3,
                ease: "power2.out",
                snap: { n: 1 },
                onUpdate: () => {
                  el.textContent = String(Math.round(state.n));
                },
              });
            },
          });
        });

        const overview = root.current?.querySelector<HTMLElement>(".curriculum-overview");
        if (overview) {
          gsap.from(overview.querySelectorAll(".curriculum-reveal"), {
            y: 22,
            opacity: 0,
            stagger: 0.15,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: overview,
              start: "top 80%",
              once: true,
            },
          });
        }

        const pathRail = root.current?.querySelector<HTMLElement>(".story-path-rail");
        const pathSerpent = pathRail?.querySelector<SVGPathElement>(".story-path-serpent path");
        const pathBead = pathRail?.querySelector<HTMLElement>(".story-path-bead");

        if (pathRail) {
          gsap.fromTo(
            ".story-path-line",
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: pathRail,
                start: "top 78%",
                end: "bottom 58%",
                scrub: 0.55,
              },
            },
          );
        }

        if (pathSerpent) {
          const length = pathSerpent.getTotalLength();
          gsap.set(pathSerpent, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(pathSerpent, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: pathRail,
              start: "top 78%",
              end: "bottom 58%",
              scrub: 0.7,
            },
          });
        }

        if (pathRail && pathBead) {
          gsap.fromTo(
            pathBead,
            { y: 0 },
            {
              y: () => Math.max(0, pathRail.offsetHeight - 36),
              ease: "none",
              scrollTrigger: {
                trigger: pathRail,
                start: "top 78%",
                end: "bottom 58%",
                scrub: 0.55,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        const pathSky = root.current?.querySelector<HTMLElement>(".story-path-sky");
        const pathSection = root.current?.querySelector<HTMLElement>(".story-path");
        if (pathSky && pathSection) {
          const glyphs = pathSky.querySelectorAll(".story-path-glyph");
          gsap.from(glyphs, {
            opacity: 0,
            scale: 0.55,
            y: 16,
            stagger: 0.1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: pathSection,
              start: "top 78%",
              once: true,
            },
          });
          const drift = gsap.to(glyphs, {
            y: "+=14",
            rotation: 8,
            duration: 3.4,
            stagger: { each: 0.28, repeat: -1, yoyo: true },
            ease: "sine.inOut",
            paused: true,
          });
          ScrollTrigger.create({
            trigger: pathSection,
            start: "top 88%",
            end: "bottom 12%",
            onToggle: (self) => {
              if (self.isActive) drift.play();
              else drift.pause();
            },
          });
        }

        gsap.from(".story-path-head > *", {
          y: 22,
          opacity: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".story-path-head",
            start: "top 82%",
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>(".story-path-stop").forEach((stop, index) => {
          const fromRight = stop.classList.contains("is-right");
          const card = stop.querySelector(".story-path-card");
          const node = stop.querySelector(".story-path-node");
          const branch = stop.querySelector(".story-path-branch");
          const media = stop.querySelector(".story-path-media img");
          const reveal = gsap.timeline({
            scrollTrigger: {
              trigger: stop,
              start: "top 90%",
              once: true,
            },
          });

          reveal.from(node, {
            scale: 0.2,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.8)",
          });
          if (branch && window.matchMedia("(min-width: 900px)").matches) {
            reveal.from(
              branch,
              { scaleX: 0, opacity: 0, duration: 0.55, ease: "power3.out" },
              "-=0.28",
            );
          }
          reveal.from(
            card,
            {
              x: fromRight ? "42vw" : "-42vw",
              opacity: 0,
              duration: 1.15,
              ease: "power3.out",
            },
            "-=0.32",
          );
          if (media) {
            reveal.from(
              media,
              { scale: 1.12, duration: 1.05, ease: "power2.out" },
              "<",
            );
          }

          if (card) {
            const floatTween = gsap.to(card, {
              y: -8,
              duration: 2.5 + (index % 3) * 0.4,
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
              paused: true,
            });
            reveal.eventCallback("onComplete", () => floatTween.play());
            stop.addEventListener("mouseenter", () => floatTween.pause());
            stop.addEventListener("mouseleave", () => {
              if (reveal.progress() === 1) floatTween.resume();
            });
          }

          ScrollTrigger.create({
            trigger: stop,
            start: "top 78%",
            end: "bottom 22%",
            toggleClass: { targets: stop, className: "is-on" },
          });
        });

        const map = root.current?.querySelector<HTMLElement>(".story-map");
        const mapRoutePath = map?.querySelector<SVGPathElement>(".story-map-route");
        if (map) {
          gsap.from(map.querySelector(".story-hotspots-stage img"), {
            scale: 1.12,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: map,
              start: "top 78%",
              once: true,
            },
          });
          gsap.from(map.querySelectorAll(".story-map-pin-body"), {
            scale: 0.2,
            opacity: 0,
            stagger: 0.12,
            duration: 0.7,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: map,
              start: "top 76%",
              once: true,
            },
          });
          gsap.from(map.querySelector(".story-map-panel"), {
            x: 28,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: map,
              start: "top 76%",
              once: true,
            },
          });
        }
        if (mapRoutePath) {
          const length = mapRoutePath.getTotalLength();
          gsap.set(mapRoutePath, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(mapRoutePath, {
            strokeDashoffset: 0,
            duration: 1.6,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: map,
              start: "top 78%",
              once: true,
            },
          });
        }
      });

      media.add(
        "(min-width: 820px) and (prefers-reduced-motion: no-preference)",
        () => {
          const section = root.current?.querySelector<HTMLElement>(".story-why");
          const frame = section?.querySelector<HTMLElement>(".story-why-pin");
          const track = section?.querySelector<HTMLElement>(".story-why-track");
          if (!section || !frame || !track) return;

          const chapters = [
            ...track.querySelectorAll<HTMLElement>(".story-why-chapter"),
          ];
          const total = chapters.length;
          if (total < 2) return;

          const sizeChapters = () => {
            const width = frame.clientWidth;
            chapters.forEach((chapter) => {
              chapter.style.width = `${width}px`;
              chapter.style.flexBasis = `${width}px`;
            });
          };

          sizeChapters();
          ScrollTrigger.addEventListener("refreshInit", sizeChapters);
          section.classList.add("is-pinned");

          gsap.to(track, {
            x: () => -(track.scrollWidth - frame.clientWidth),
            ease: "none",
            scrollTrigger: {
              id: "why-waen-scroll",
              trigger: section,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              start: "top 64px",
              end: () => `+=${window.innerHeight * (total - 1)}`,
              scrub: 0.35,
              snap: {
                snapTo: 1 / (total - 1),
                duration: 0.22,
                ease: "power1.inOut",
              },
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const index = Math.round(self.progress * (total - 1));
                section.dataset.why = String(index);
              },
            },
          });

          requestAnimationFrame(() => ScrollTrigger.refresh());

          return () => {
            section.classList.remove("is-pinned");
            ScrollTrigger.removeEventListener("refreshInit", sizeChapters);
            chapters.forEach((chapter) => {
              chapter.style.width = "";
              chapter.style.flexBasis = "";
            });
          };
        },
      );
      return () => media.revert();
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      gsap.from(".story-map-swap > *", {
        y: 16,
        opacity: 0,
        stagger: 0.07,
        duration: 0.48,
        ease: "power3.out",
      });
    },
    { scope: root, dependencies: [spot] },
  );

  return (
    <main id="main-content" className="royal-home" ref={root}>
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
        <style>
          {`
            @keyframes mapFloat {
              0% { transform: translateY(0px) rotate(0deg); }
              50% { transform: translateY(-10px) rotate(0.5deg); }
              100% { transform: translateY(0px) rotate(0deg); }
            }
            @keyframes planeFly {
              0% { transform: translateX(-15px) translateY(8px) rotate(15deg); }
              50% { transform: translateX(15px) translateY(-8px) rotate(15deg); }
              100% { transform: translateX(-15px) translateY(8px) rotate(15deg); }
            }
            @keyframes fadeUp {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .map-silhouette {
              width: 250px;
              height: 250px;
              object-fit: contain;
              filter: invert(34%) sepia(51%) saturate(2878%) hue-rotate(246deg) brightness(60%) contrast(93%) opacity(0.08);
            }
            .hero-btn {
              padding: 1.1rem 3rem;
              border-radius: 50px;
              font-size: 1.05rem;
              font-weight: 700;
              display: inline-flex;
              align-items: center;
              gap: 12px;
              text-decoration: none;
              transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .hero-btn-primary {
              background: #4c1d95;
              color: #ffffff;
              box-shadow: 0 10px 25px rgba(76, 29, 149, 0.3);
            }
            .hero-btn-primary:hover {
              background: #3b0764;
              box-shadow: 0 15px 35px rgba(76, 29, 149, 0.4);
              transform: translateY(-2px);
            }
            .hero-btn-secondary {
              background: #ffffff;
              color: #4c1d95;
              box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);
            }
            .hero-btn-secondary:hover {
              background: #f5effc;
              box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
              transform: translateY(-2px);
            }
          `}
        </style>

        {/* Animated Skyline/City Base (Halka sa shehar type) */}
        <div style={{
          position: 'absolute', bottom: '15%', left: 0, width: '200%', height: '35vh',
          background: 'url("https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/City_skyline_silhouette.svg/1024px-City_skyline_silhouette.svg.png") repeat-x bottom',
          backgroundSize: 'contain', opacity: 0.04,
          animation: 'mapFloat 30s linear infinite', zIndex: 1, pointerEvents: 'none'
        }}></div>

        {/* Maps removed as per user request */}

        {/* Animated Side Maps - Using accurate SVGs */}
        <style>
          {`
            @keyframes pulseRing {
              0% { transform: scale(1); opacity: 0.5; }
              100% { transform: scale(3); opacity: 0; }
            }
            .story-pulse {
              position: absolute;
              border-radius: 50%;
              background: #6b46c1;
            }
            .story-pulse::after {
              content: '';
              position: absolute;
              top: 0; left: 0; right: 0; bottom: 0;
              border-radius: 50%;
              background: inherit;
              animation: pulseRing 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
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
              @keyframes flyCap {
                0% { left: 10%; top: 25%; opacity: 0; transform: scale(0.5) rotate(-10deg); }
                10% { opacity: 0.25; transform: scale(1) rotate(5deg); }
                50% { left: 50%; top: 10%; transform: scale(1) rotate(-5deg); }
                90% { opacity: 0.25; transform: scale(1) rotate(5deg); }
                100% { left: 90%; top: 28%; opacity: 0; transform: scale(0.5) rotate(-10deg); }
              }
              .graduation-cap {
                position: absolute;
                width: 38px;
                height: 38px;
                animation: flyCap 12s infinite cubic-bezier(0.4, 0, 0.2, 1);
                filter: drop-shadow(0 15px 15px rgba(107, 70, 193, 0.3)) blur(1.5px);
              }
            `}
          </style>
          <div className="graduation-cap">
            <svg viewBox="0 0 24 24" fill="none" stroke="#6b46c1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '1200px', marginTop: '110px' }}>

          {/* Top Badge - Redesigned to be sleek, modern and unique without star */}
          <div style={{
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
            <style>
              {`
                @keyframes w1 {
                  0%, 100% { opacity: 0; transform: translateY(5px); }
                  5%, 60% { opacity: 1; transform: translateY(0); }
                  65%, 99.9% { opacity: 0; transform: translateY(-5px); }
                }
                @keyframes w2 {
                  0%, 10% { opacity: 0; transform: translateY(5px); }
                  15%, 65% { opacity: 1; transform: translateY(0); }
                  70%, 100% { opacity: 0; transform: translateY(-5px); }
                }
                @keyframes w3 {
                  0%, 20% { opacity: 0; transform: translateY(5px); }
                  25%, 70% { opacity: 1; transform: translateY(0); }
                  75%, 100% { opacity: 0; transform: translateY(-5px); }
                }
                @keyframes w4 {
                  0%, 30% { opacity: 0; transform: translateY(5px); }
                  35%, 75% { opacity: 1; transform: translateY(0); }
                  80%, 100% { opacity: 0; transform: translateY(-5px); }
                }
                @keyframes w5 {
                  0%, 40% { opacity: 0; transform: translateY(5px); }
                  45%, 80% { opacity: 1; transform: translateY(0); }
                  85%, 100% { opacity: 0; transform: translateY(-5px); }
                }
                @keyframes w6 {
                  0%, 50% { opacity: 0; transform: translateY(5px); }
                  55%, 85% { opacity: 1; transform: translateY(0); }
                  90%, 100% { opacity: 0; transform: translateY(-5px); }
                }
                .word-3d {
                  display: inline-block;
                  opacity: 0;
                  animation-duration: 8s;
                  animation-iteration-count: infinite;
                  animation-timing-function: ease-in-out;
                }
              `}
            </style>
            {/* Glowing Purple Dot */}
            <div style={{
              width: '10px',
              height: '10px',
              backgroundColor: '#8b5cf6',
              borderRadius: '50%',
              boxShadow: '0 0 12px 4px rgba(139, 92, 246, 0.4)'
            }}></div>
            <span style={{
              fontSize: '0.85rem', fontWeight: 800, letterSpacing: '0.12em',
              color: '#222222',
              textTransform: 'uppercase',
              display: 'flex'
            }}>
              <span key={heroTextIndex} style={{ animation: 'fadeUp 0.8s ease-out forwards' }}>
                {heroStatements[heroTextIndex]}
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
                background: linear-gradient(to right, #3b0764 0%, #8b5cf6 25%, #4c1d95 50%, #8b5cf6 75%, #3b0764 100%);
                background-size: 200% auto;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                animation: fadeUp 0.8s ease-out 0.4s forwards, titleShimmer 8s linear infinite;
                filter: drop-shadow(0px 10px 20px rgba(107, 70, 193, 0.4));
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
            fontWeight: 800,
            color: '#111111',
            maxWidth: '900px',
            margin: '1rem auto 3rem',
            lineHeight: 1.6,
            fontFamily: '"Nunito Sans", system-ui, sans-serif',
            opacity: 0,
            letterSpacing: '0.01em',
            animation: 'fadeUp 0.8s ease-out 0.6s forwards'
          }}>
            Bringing a Government Backed Western Australian Curriculum, <br className="hidden md:block" />
            <span style={{ fontWeight: 800, color: '#111111', borderBottom: '3px solid rgba(139, 92, 246, 0.4)', paddingBottom: '2px' }}>to Pakistan.</span>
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
                  0% { box-shadow: 0 10px 20px rgba(74, 43, 134, 0.3); transform: translateY(0px); }
                  50% { box-shadow: 0 20px 40px rgba(139, 92, 246, 0.4); transform: translateY(-6px); }
                  100% { box-shadow: 0 10px 20px rgba(74, 43, 134, 0.3); transform: translateY(0px); }
                }
                .hero-glow-btn {
                  background: linear-gradient(135deg, #7e57c2, #512da8);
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
                  border: 1px solid rgba(255,255,255,0.1);
                  position: relative;
                  overflow: hidden;
                }
                .hero-glow-btn::after {
                  content: '';
                  position: absolute;
                  top: 0; left: -100%;
                  width: 50%; height: 100%;
                  background: linear-gradient(to right, transparent, rgba(255,255,255,0.3), transparent);
                  transform: skewX(-20deg);
                  animation: shine 6s infinite ease-in-out;
                }
                @keyframes shine {
                  0% { left: -100%; }
                  45% { left: 200%; }
                  100% { left: 200%; }
                }
                .hero-glow-btn:hover {
                  background: linear-gradient(135deg, #8e62d4, #6138b8);
                  color: #ffffff;
                }
              `}
            </style>
            <Link to="/register" className="hero-glow-btn">
              Discover WAEN
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
          </div>
        </div>
      </section>

      <MainPillarsSection />

      <ThreeDSection />
      <StatsSection />







      {/* ── WAEN Growing Tree & Institutional Partnership Section ── */}
      <IbccEquivalenceSection />

      <WAENSection partnerHref="/eoi-form/" />

      {/* ── Modern Split-Screen WACE Global Recognition Section ── */}
      <WaceRecognitionSection />






      {/* ── Modern SCSA Hero Showcase (Matching User Mockup) ── */}
      <SCSARedesignSection />



    </main>
  );
}
