import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  Award,
  Sparkles,
  BookOpen,
  Building,
  Users,
  CalendarCheck,
  ClipboardCheck,
  Microscope,
  Globe,
  Compass,
  GraduationCap,
  HeartHandshake,
  School,
  UserCheck,
  Building2,
  Globe2,
  Handshake,
  TrendingUp,
  Target,
  Eye,
  CheckCircle2,
  Image as ImageIcon,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Lightbulb,
  Zap,
  Check,
  ArrowRight,
  Scale,
  FileText,
  Send,
} from "lucide-react";
import Footer from "../components/Footer";
import CoreServicesAudienceSection from "../components/CoreServicesAudienceSection";
import CoreValuesTreeSection from "../components/CoreValuesTreeSection";
import VisionMission3DSection from "../components/VisionMission3DSection";
import { images } from "../../../../models/aboutData";
import missionAnimation from "../assets/mission-animation.mp4";

// 5 Mission Points
const missionPoints = [
  "Deliver internationally benchmarked education through the Western Australian Curriculum.",
  "Support schools in implementing high-quality teaching and learning practices.",
  "Provide continuous professional development for educators.",
  "Promote research, innovation, and evidence-based educational practices.",
  "Create pathways for students to access higher education opportunities worldwide.",
];

// 8 Core Services
const coreServicesList = [
  {
    title: "Western Australian Curriculum Implementation & Support",
    icon: BookOpen,
    desc: "End-to-end guidance, scope and sequence alignment, and direct classroom delivery support.",
  },
  {
    title: "School Academic Consultancy",
    icon: Building,
    desc: "Comprehensive institutional diagnostics, readiness audits, and academic governance.",
  },
  {
    title: "Teacher Training & Professional Development",
    icon: Users,
    desc: "Continuous professional development upskilling educators in modern inquiry pedagogy.",
  },
  {
    title: "Curriculum Planning & Alignment",
    icon: CalendarCheck,
    desc: "Structuring curricula to seamlessly meet Western Australian standards and local contexts.",
  },
  {
    title: "Assessment & Reporting Support",
    icon: ClipboardCheck,
    desc: "Standardized evaluation frameworks, assessment rubrics, and diagnostic reporting.",
  },
  {
    title: "Educational Research & Development",
    icon: Microscope,
    desc: "Evidence-based educational practices, research papers, and pedagogical innovation.",
  },
  {
    title: "International Education Partnerships",
    icon: Globe,
    desc: "Strategic bilateral alliances connecting Pakistani schools with Western Australian bodies.",
  },
  {
    title: "Student Guidance for Higher Education Pathways",
    icon: Compass,
    desc: "Direct university counseling, WACE qualifications, and worldwide tertiary admission pathways.",
  },
];

// 7 Target Audiences
const targetAudiencesList = [
  { name: "Students", role: "Primary beneficiaries of world-class WACE curriculum & global pathways", icon: GraduationCap },
  { name: "Parents", role: "Families seeking globally accredited schooling and worldwide university mobility", icon: HeartHandshake },
  { name: "Schools", role: "Institutions adopting Western Australian standards & curriculum licenses", icon: School },
  { name: "Teachers", role: "Educators upskilling through certified Australian professional learning", icon: Award },
  { name: "School Leaders", role: "Principals & trustees driving academic transformation", icon: UserCheck },
  { name: "Educational Institutions", role: "Colleges and boards engaging in curriculum twinning", icon: Building2 },
  { name: "International Academic Partners", role: "Australian & worldwide university consortia", icon: Globe2 },
];

// 7 Core Values
const coreValuesList = [
  {
    title: "Academic Excellence",
    description: "Upholding the highest standards of teaching, learning, and academic achievement.",
    icon: Award,
    accent: "from-[#6E308F] to-[#8A57A6]",
  },
  {
    title: "Integrity",
    description: "Operating with transparency, ethical standards, and accountability in all educational endeavors.",
    icon: ShieldCheck,
    accent: "from-[#5A2775] to-[#7B439B]",
  },
  {
    title: "Innovation",
    description: "Embracing creative and modern pedagogical solutions to enhance student learning outcomes.",
    icon: Sparkles,
    accent: "from-[#7B439B] to-[#B597C5]",
  },
  {
    title: "Collaboration",
    description: "Working closely with schools, educators, and international partners to foster mutual success.",
    icon: Handshake,
    accent: "from-[#4A1B6D] to-[#6E308F]",
  },
  {
    title: "Student-Centred Learning",
    description: "Placing the needs, development, and well-being of students at the heart of our educational framework.",
    icon: UserCheck,
    accent: "from-[#6E308F] to-[#5A2775]",
  },
  {
    title: "Continuous Improvement",
    description: "Striving for ongoing enhancement in curriculum delivery, teacher training, and institutional performance.",
    icon: TrendingUp,
    accent: "from-[#5A2775] to-[#8A57A6]",
  },
  {
    title: "Global Perspective",
    description: "Preparing students to become confident, capable global citizens in an interconnected world.",
    icon: Globe,
    accent: "from-[#361547] to-[#6E308F]",
  },
];

// Visual Gallery Moments & Campus Life
const galleryCategories = [
  { id: "all", label: "All Highlights" },
  { id: "campus", label: "Classrooms & Campus" },
  { id: "teachers", label: "Educator CPD & Workshops" },
  { id: "global", label: "Perth & Delegations" },
  { id: "pathways", label: "Graduation & Pathways" },
];

const galleryMoments = [
  {
    id: "g1",
    title: "SCSA Perth Headquarters & Bilateral Governance",
    subtitle: "Direct Western Australia Alliances",
    category: "global",
    categoryLabel: "Global Alliance",
    location: "Perth, Western Australia",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    description:
      "High-level strategic meetings and direct institutional alignment with the School Curriculum and Standards Authority (SCSA) in Perth, establishing accredited examination standards for schools across Pakistan.",
    tag: "GOVERNANCE",
    featured: true,
  },
  {
    id: "g2",
    title: "Early Years & Primary Inquiry Classrooms",
    subtitle: "Student-Centred Learning Framework",
    category: "campus",
    categoryLabel: "Classroom Life",
    location: "Islamabad, Pakistan",
    image: "https://waen.com.au/wp-content/uploads/2024/07/school-child-1.webp",
    description:
      "Nurturing curiosity, creativity, and foundational literacy through the internationally recognized Western Australian Curriculum frameworks.",
    tag: "INQUIRY PEDAGOGY",
    featured: false,
  },
  {
    id: "g3",
    title: "Certified Australian Pedagogy Workshops",
    subtitle: "Continuous Professional Development",
    category: "teachers",
    categoryLabel: "Teacher Training",
    location: "Lahore & Karachi, Pakistan",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    description:
      "Over 1,000 educators participating in rigorous annual continuous professional development (CPD) sessions mastering modern inquiry-based teaching and rubric assessment.",
    tag: "CPD WORKSHOPS",
    featured: false,
  },
  {
    id: "g4",
    title: "STEM Innovation & Evidence-Based Science Labs",
    subtitle: "Analytical Thinking & Hands-on Discovery",
    category: "campus",
    categoryLabel: "Classroom Life",
    location: "Network Partner Schools",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
    description:
      "Hands-on scientific inquiry, analytical problem solving, and evidence-based learning spaces benchmarked against Australian STEM education standards.",
    tag: "STEM LABS",
    featured: false,
  },
  {
    id: "g5",
    title: "WACE Graduation & Tertiary Admission Pathways",
    subtitle: "Worldwide University Mobility",
    category: "pathways",
    categoryLabel: "Student Pathways",
    location: "Australia & Worldwide",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    description:
      "Students graduating with the globally accredited Western Australian Certificate of Education (WACE), securing direct admissions to premier universities worldwide with recognized ATAR scores.",
    tag: "GRADUATION",
    featured: true,
  },
  {
    id: "g6",
    title: "Collaborative Student Engagement & Campus Life",
    subtitle: "Peer Development & Well-being",
    category: "campus",
    categoryLabel: "Classroom Life",
    location: "WAEN Affiliated Campus",
    image: "https://waen.com.au/wp-content/uploads/2024/07/school-iAG.webp",
    description:
      "Fostering collaboration, critical communication, and mutual respect among students in a modern, inclusive learning atmosphere.",
    tag: "COLLABORATION",
    featured: false,
  },
  {
    id: "g7",
    title: "International Education Leadership Summit",
    subtitle: "Strategic Bilateral Partnerships",
    category: "global",
    categoryLabel: "Global Alliance",
    location: "Bilateral Summits",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    description:
      "Connecting school trustees, principals, and Australian curriculum experts to foster cross-border academic excellence and school implementation readiness.",
    tag: "LEADERSHIP",
    featured: false,
  },
  {
    id: "g8",
    title: "Modern Educational Architecture & Resource Centers",
    subtitle: "World-Class Infrastructure",
    category: "campus",
    categoryLabel: "Classroom Life",
    location: "Partner Campuses",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
    description:
      "State-of-the-art libraries, digital learning hubs, and architectural spaces designed to stimulate academic focus and student well-being.",
    tag: "CAMPUS DESIGN",
    featured: false,
  },
];

export default function ExploreWAENPage({ onNavigateHome }) {
  const [activeTab, setActiveTab] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const section1Ref = useRef(null);
  const section2Ref = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Filtered moments list
  const filteredMoments =
    activeTab === "all"
      ? galleryMoments
      : galleryMoments.filter((m) => m.category === activeTab);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === 0 ? filteredMoments.length - 1 : prev - 1
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === filteredMoments.length - 1 ? 0 : prev + 1
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredMoments.length]);

  return (
    <div className="min-h-screen bg-[#FCFAFE] text-[#2E113C] selection:bg-[#EEE5F6] selection:text-[#6E308F] relative overflow-x-hidden">
      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 1: ABOUT WAEN — GLOBAL NETWORK MAP & FLOATING GLASS CARDS
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        ref={section1Ref}
        className="relative pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 bg-white text-[#2E113C] select-none border-b border-[rgba(181,151,197,0.2)] rounded-b-[36px] shadow-[0_20px_50px_rgba(110,48,143,0.06)] overflow-hidden"
      >


        {/* ── Soft Ambient Glows & Streaks for Pure White Luxury Canvas ── */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Shooting Star Right */}
          <div className="absolute top-40 sm:top-52 right-[20%] pointer-events-none animate-streak-vanish-1">
            <div className="w-36 h-[2px] bg-gradient-to-r from-transparent via-[#DFBE7A] to-transparent rotate-[-28deg] shadow-[0_0_14px_rgba(223,190,122,0.8)]" />
          </div>

          {/* Shooting Star Left */}
          <div className="absolute top-56 sm:top-68 left-[16%] pointer-events-none animate-streak-vanish-2">
            <div className="w-32 h-[1.5px] bg-gradient-to-r from-transparent via-[#8A57A6] to-transparent rotate-[-22deg] shadow-[0_0_12px_rgba(138,87,166,0.6)]" />
          </div>

          {/* Soft Luminous Purple & Amber Ambient Glow Orbs */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-tr from-[#6E308F]/10 via-[#C084FC]/06 to-transparent rounded-full blur-[110px]" />
          <div className="absolute bottom-10 left-[10%] w-[500px] h-[300px] bg-[#6E308F]/05 rounded-full blur-[90px]" />
          <div className="absolute bottom-10 right-[10%] w-[500px] h-[300px] bg-[#DFBE7A]/08 rounded-full blur-[90px]" />

          {/* Subtle Twinkling Sparkles */}
          {[
            { top: "12%", left: "8%", size: "w-1 h-1" },
            { top: "22%", left: "82%", size: "w-1.5 h-1.5" },
            { top: "18%", left: "42%", size: "w-1 h-1" },
            { top: "35%", left: "92%", size: "w-1 h-1" },
            { top: "75%", left: "6%", size: "w-1.5 h-1.5" },
            { top: "85%", left: "88%", size: "w-1 h-1" },
            { top: "60%", left: "48%", size: "w-1 h-1" },
          ].map((s, i) => (
            <div
              key={i}
              className={`absolute rounded-full bg-[#6E308F] opacity-35 animate-ping ${s.size}`}
              style={{ top: s.top, left: s.left, animationDuration: `${2.5 + i}s` }}
            />
          ))}
        </div>

        {/* ── Section Title (Center with Top Navbar Clearance) ── */}
        <div className="relative z-30 text-center max-w-2xl mx-auto mb-4 sm:mb-6 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-tight flex items-center justify-center flex-wrap gap-2 leading-tight mb-1.5"
          >
            <span className="text-[#2E113C] drop-shadow-xs">About</span>
            <span className="px-3.5 sm:px-4 py-1 rounded-xl bg-[#6E308F] text-white shadow-[0_6px_16px_rgba(110,48,143,0.35)] border border-[#8A57A6]/40 text-lg sm:text-xl lg:text-2xl inline-block tracking-tight">
              WAEN
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[10px] sm:text-[11px] font-black text-[#6E308F] tracking-[0.2em] uppercase font-mono"
          >
            WESTERN AUSTRALIAN EDUCATION NETWORK
          </motion.p>
        </div>

        {/* ── 3D Isometric Global Map Canvas with Glowing Routes ── */}
        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6">
          <div className="relative w-full min-h-[340px] lg:min-h-[360px] flex items-center justify-center">
            {/* ── Dynamic Moving Animations Canvas ── */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
              {/* 1. Moving Drifting Aurora Fluid Glows */}
              <div className="absolute top-[10%] left-[20%] w-[580px] h-[400px] bg-gradient-to-tr from-[#9333EA]/08 via-[#A855F7]/05 to-transparent rounded-full blur-[110px] animate-aurora-1 pointer-events-none" />
              <div className="absolute bottom-[15%] right-[15%] w-[520px] h-[380px] bg-gradient-to-bl from-[#C084FC]/06 via-[#DFBE7A]/06 to-transparent rounded-full blur-[100px] animate-aurora-2 pointer-events-none" />
              <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[420px] h-[300px] bg-gradient-to-r from-[#F472B6]/18 via-[#FBBF24]/12 to-transparent rounded-full blur-[90px] animate-pulse pointer-events-none" />

              {/* 2. Dynamic Shooting Stars */}
              <div className="absolute top-12 right-[15%] pointer-events-none animate-streak-vanish-1">
                <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-white rotate-[-35deg] shadow-[0_0_12px_#38BDF8]" />
              </div>
              <div className="absolute top-28 right-[38%] pointer-events-none animate-streak-vanish-2">
                <div className="w-32 h-[1.5px] bg-gradient-to-r from-transparent via-purple-300 to-white rotate-[-30deg] shadow-[0_0_10px_#C084FC]" />
              </div>

              {/* 3. High-Tech Animated Vector Laser Pathways & Sonar Beacons */}
              <svg
                className="w-full h-full absolute inset-0 pointer-events-none"
                viewBox="0 0 1200 620"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  {/* Glowing Laser Gradients */}
                  <linearGradient id="neonLaserGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#FB7185" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#A855F7" stopOpacity="0.95" />
                  </linearGradient>

                  <linearGradient id="neonLaserCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#818CF8" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#C084FC" stopOpacity="0.95" />
                  </linearGradient>

                  <linearGradient id="neonLaserPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C084FC" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.9" />
                  </linearGradient>

                  {/* Glow filter */}
                  <filter id="laserBeamGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="4" result="blur1" />
                    <feGaussianBlur stdDeviation="10" result="blur2" />
                    <feMerge>
                      <feMergeNode in="blur2" />
                      <feMergeNode in="blur1" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>



                {/* ── PATHWAY 1: Top-Left Card (Curriculum) -> Center Card (Academic Standards) ── */}
                <path
                  id="path-tl-center"
                  d="M 200 140 C 360 170, 460 240, 600 295"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                  opacity="0.25"
                />
                <path
                  d="M 200 140 C 360 170, 460 240, 600 295"
                  stroke="url(#neonLaserCyan)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-laser-flow"
                  filter="url(#laserBeamGlow)"
                />
                <circle r="4" fill="#38BDF8" filter="url(#laserBeamGlow)">
                  <animateMotion repeatCount="indefinite" dur="5s">
                    <mpath href="#path-tl-center" />
                  </animateMotion>
                </circle>

                {/* ── PATHWAY 2: Bottom-Left Card (SCSA) -> Center Card (Academic Standards) ── */}
                <path
                  id="path-bl-center"
                  d="M 200 480 C 360 450, 460 350, 600 295"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                  opacity="0.25"
                />
                <path
                  d="M 200 480 C 360 450, 460 350, 600 295"
                  stroke="url(#neonLaserCyan)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-laser-flow"
                  filter="url(#laserBeamGlow)"
                />
                <circle r="4" fill="#38BDF8" filter="url(#laserBeamGlow)">
                  <animateMotion repeatCount="indefinite" dur="5s">
                    <mpath href="#path-bl-center" />
                  </animateMotion>
                </circle>

                {/* ── PATHWAY 3: Top-Right Card (Continuous Innovation) -> Center Card ── */}
                <path
                  id="path-tr-center"
                  d="M 1000 140 C 840 170, 740 240, 600 295"
                  stroke="#C084FC"
                  strokeWidth="1.5"
                  opacity="0.25"
                />
                <path
                  d="M 1000 140 C 840 170, 740 240, 600 295"
                  stroke="url(#neonLaserPurple)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-laser-flow-reverse"
                  filter="url(#laserBeamGlow)"
                />
                <circle r="4" fill="#C084FC" filter="url(#laserBeamGlow)">
                  <animateMotion repeatCount="indefinite" dur="5s">
                    <mpath href="#path-tr-center" />
                  </animateMotion>
                </circle>

                {/* ── PATHWAY 4: Bottom-Right Card (Empowering Students) -> Center Card ── */}
                <path
                  id="path-br-center"
                  d="M 1000 480 C 840 450, 740 350, 600 295"
                  stroke="#C084FC"
                  strokeWidth="1.5"
                  opacity="0.25"
                />
                <path
                  d="M 1000 480 C 840 450, 740 350, 600 295"
                  stroke="url(#neonLaserPurple)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-laser-flow-reverse"
                  filter="url(#laserBeamGlow)"
                />
                <circle r="4" fill="#A855F7" filter="url(#laserBeamGlow)">
                  <animateMotion repeatCount="indefinite" dur="5s">
                    <mpath href="#path-br-center" />
                  </animateMotion>
                </circle>

                {/* ── Radiant Central Core Sonar Beacon (Symmetrically anchored behind Center Card) ── */}
                <g transform="translate(600, 295)">
                  <circle r="36" stroke="#C084FC" strokeWidth="1.8" fill="none" className="animate-sonar-1" />
                  <circle r="36" stroke="#38BDF8" strokeWidth="1.4" fill="none" className="animate-sonar-2" />
                  <circle r="8" fill="#C084FC" filter="url(#laserBeamGlow)" />
                </g>
              </svg>
            </div>

            {/* ── 5 Floating Glass Cards (Left 2, Center 1, Right 2 Architecture) ── */}
            <div className="w-full relative z-30 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-5 items-center">
              {/* ── LEFT COLUMN (Cols 1-4): Card 1 (Curriculum) & Card 4 (SCSA Status) ── */}
              <div className="col-span-1 md:col-span-1 lg:col-span-4 flex flex-col gap-3.5 sm:gap-4 justify-between">
                {/* ── CARD 1: Curriculum Delivery ── */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="h-[145px] sm:h-[155px] lg:h-[150px] rounded-2xl p-3.5 sm:p-4 glass-card-light animate-card-float-1 text-[#2B1B3D] relative overflow-hidden group cursor-pointer flex flex-col justify-between shadow-md"
                >
                  <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-white/70 via-white/20 to-transparent rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />
                  <div className="absolute top-2.5 right-3 text-xl sm:text-2xl filter drop-shadow-xs group-hover:scale-110 transition-transform">
                    📜
                  </div>

                  <div className="relative z-10 pr-6">
                    <div className="w-6 h-6 rounded-md bg-white/70 backdrop-blur-md text-[#6E308F] flex items-center justify-center mb-1.5 border border-white/70 shadow-2xs">
                      <Globe className="w-3 h-3 text-[#6E308F]" />
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-black text-[#2B1B3D] tracking-tight mb-1">
                      Curriculum Delivery
                    </h3>

                    <ul className="space-y-1 text-[11px] text-[#453654] leading-snug">
                      <li className="flex items-start gap-1">
                        <span className="text-[#6E308F] font-bold mt-0.5">•</span>
                        <span>Internationally recognized WA Curriculum.</span>
                      </li>
                      <li className="flex items-start gap-1">
                        <span className="text-[#6E308F] font-bold mt-0.5">•</span>
                        <span>Delivering world-class learning opportunities.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="relative z-10 self-end text-sm">📘</div>
                </motion.div>

                {/* ── CARD 4: SCSA Affiliate Status ── */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="h-[145px] sm:h-[155px] lg:h-[150px] rounded-2xl p-3.5 sm:p-4 glass-card-light animate-card-float-4 text-[#2B1B3D] relative overflow-hidden group cursor-pointer flex flex-col justify-between shadow-md"
                >
                  <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-white/70 via-white/20 to-transparent rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />
                  <div className="absolute top-2.5 right-3 text-xl sm:text-2xl filter drop-shadow-xs group-hover:scale-110 transition-transform">
                    🤝
                  </div>

                  <div className="relative z-10 pr-6">
                    <div className="w-6 h-6 rounded-md bg-white/70 backdrop-blur-md text-[#6E308F] flex items-center justify-center mb-1 border border-white/70 shadow-2xs">
                      <Award className="w-3 h-3 text-[#6E308F]" />
                    </div>

                    <div className="text-[9px] font-black uppercase tracking-wider text-[#6E308F] mb-0.5">
                      SCSA
                    </div>
                    <h3 className="text-sm sm:text-[15px] font-black text-[#2B1B3D] tracking-tight mb-1">
                      Affiliate Status
                    </h3>

                    <ul className="space-y-1 text-[11px] text-[#453654] leading-snug">
                      <li className="flex items-start gap-1">
                        <span className="text-[#6E308F] font-bold mt-0.5">•</span>
                        <span>Official affiliate of SCSA, Western Australia.</span>
                      </li>
                      <li className="flex items-start gap-1">
                        <span className="text-[#6E308F] font-bold mt-0.5">•</span>
                        <span>Defining a leading school education system.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="relative z-10 self-end text-xs">📜</div>
                </motion.div>
              </div>

              {/* ── CENTER COLUMN (Cols 5-8): Card 2 (Academic Standards) ── */}
              <div className="col-span-1 md:col-span-2 lg:col-span-4 flex flex-col justify-center items-center py-1">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="w-full max-w-[320px] h-[145px] sm:h-[155px] lg:h-[150px] rounded-2xl p-3.5 sm:p-4 glass-card-light-purple animate-card-float-2 text-[#2B1B3D] relative overflow-hidden group cursor-pointer flex flex-col justify-between shadow-lg border border-purple-200/60"
                >
                  <div className="absolute -top-16 -right-16 w-36 h-36 bg-gradient-to-br from-white/75 via-purple-300/35 to-transparent rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />
                  <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-gradient-to-tr from-purple-400/25 via-white/20 to-transparent rounded-full blur-xl pointer-events-none" />

                  <div className="absolute top-2.5 right-3 text-xl sm:text-2xl filter drop-shadow-xs group-hover:scale-110 transition-transform z-10">
                    ⚖️
                  </div>

                  <div className="relative z-10 pr-6">
                    <div className="w-6 h-6 rounded-md bg-white/70 backdrop-blur-md text-[#6E308F] flex items-center justify-center mb-1.5 border border-purple-200/80 shadow-2xs">
                      <Scale className="w-3 h-3 text-[#6E308F]" />
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-black text-[#2B1B3D] tracking-tight mb-1">
                      Academic Standards
                    </h3>

                    <ul className="space-y-1 text-[11px] text-[#3E254F] font-medium leading-snug">
                      <li className="flex items-start gap-1">
                        <span className="text-[#6E308F] font-bold mt-0.5">•</span>
                        <span>Upholding rigorous quality assurance.</span>
                      </li>
                      <li className="flex items-start gap-1">
                        <span className="text-[#6E308F] font-bold mt-0.5">•</span>
                        <span>Ensuring international educational excellence.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="relative z-10 self-end text-xs">🏅</div>
                </motion.div>
              </div>

              {/* ── RIGHT COLUMN (Cols 9-12): Card 3 (Innovation) & Card 5 (Students) ── */}
              <div className="col-span-1 md:col-span-1 lg:col-span-4 flex flex-col gap-3.5 sm:gap-4 justify-between">
                {/* ── CARD 3: Continuous Innovation ── */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                  className="h-[145px] sm:h-[155px] lg:h-[150px] rounded-2xl p-3.5 sm:p-4 glass-card-dark animate-card-float-3 text-white relative overflow-hidden group cursor-pointer flex flex-col justify-between shadow-md"
                >
                  <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-purple-300/35 via-white/15 to-transparent rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />
                  <div className="absolute top-2.5 right-3 text-xl sm:text-2xl filter drop-shadow-xs group-hover:scale-110 transition-transform">
                    🌍
                  </div>

                  <div className="relative z-10 pr-6">
                    <div className="w-6 h-6 rounded-md bg-white/15 backdrop-blur-md text-white flex items-center justify-center mb-1.5 border border-white/25 shadow-2xs">
                      <Sparkles className="w-3 h-3 text-[#FDE68A]" />
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-black text-white tracking-tight mb-1">
                      Continuous Innovation
                    </h3>

                    <ul className="space-y-1 text-[11px] text-purple-100/95 leading-snug">
                      <li className="flex items-start gap-1">
                        <span className="text-[#FDE68A] font-bold mt-0.5">•</span>
                        <span>Quality education extends beyond classroom.</span>
                      </li>
                      <li className="flex items-start gap-1">
                        <span className="text-[#FDE68A] font-bold mt-0.5">•</span>
                        <span>Through strategic partnerships.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="relative z-10 self-end text-xs opacity-80">💡</div>
                </motion.div>

                {/* ── CARD 5: Empowering Students ── */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="h-[145px] sm:h-[155px] lg:h-[150px] rounded-2xl p-3.5 sm:p-4 glass-card-dark animate-card-float-5 text-white relative overflow-hidden group cursor-pointer flex flex-col justify-between shadow-md"
                >
                  <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-br from-purple-300/35 via-white/15 to-transparent rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />
                  <div className="absolute top-2.5 right-3 text-xl sm:text-2xl filter drop-shadow-xs group-hover:scale-110 transition-transform">
                    🎓
                  </div>

                  <div className="relative z-10 pr-6">
                    <div className="w-6 h-6 rounded-md bg-white/15 backdrop-blur-md text-white flex items-center justify-center mb-1.5 border border-white/25 shadow-2xs">
                      <GraduationCap className="w-3.5 h-3.5 text-purple-300" />
                    </div>

                    <h3 className="text-sm sm:text-[15px] font-black text-white tracking-tight mb-1">
                      Empowering Students
                    </h3>

                    <ul className="space-y-1 text-[11px] text-purple-100/95 leading-snug">
                      <li className="flex items-start gap-1">
                        <span className="text-[#FDE68A] font-bold mt-0.5">•</span>
                        <span>Equipping students with future-ready skills.</span>
                      </li>
                      <li className="flex items-start gap-1">
                        <span className="text-[#FDE68A] font-bold mt-0.5">•</span>
                        <span>Building confidence for an interconnected world.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="relative z-10 self-end text-xs">📡</div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 2: CORE SERVICES & TARGET AUDIENCE (ANIMATED CONSTELLATION & CONDUITS)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        ref={section2Ref}
        id="core-services-section"
        className="relative w-full rounded-t-[36px] overflow-hidden shadow-[0_-20px_50px_rgba(110,48,143,0.06)]"
      >
        <CoreServicesAudienceSection />
      </section>


      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 3: OUR CORE VALUES (7 VALUES) - ANIMATED CONVERGENCE TREE
      ══════════════════════════════════════════════════════════════════════ */}
      <CoreValuesTreeSection />


      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 4: OUR VISION & OUR MISSION (3D ANIMATED SHOWCASE)
      ══════════════════════════════════════════════════════════════════════ */}
      <VisionMission3DSection />



      {/* ── Dark Footer ── */}
      <Footer />
    </div>
  );
}
