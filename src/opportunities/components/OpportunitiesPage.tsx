import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Users,
  GraduationCap,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  Cpu,
  Code2,
  Briefcase,
  Globe2,
  CheckCircle2,
  Search,
  ChevronDown,
  Sparkles,
  Award,
  Layers,
  School,
  Building2,
  ExternalLink,
  BookOpen,
  ArrowUpRight
} from "lucide-react";
import { Metadata } from "../../components/Pages";
import {
  PARENTS_CONTENT,
  STUDENTS_CONTENT,
  FAQS_CONTENT,
} from "../data/opportunitiesContent";
import "./OpportunitiesPage.css";

export default function OpportunitiesPage() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<"all" | "parents" | "students" | "faqs">("all");
  const [faqSearchQuery, setFaqSearchQuery] = useState("");
  const [activeFaqCategory, setActiveFaqCategory] = useState<string>("all");
  const [openFaqIds, setOpenFaqIds] = useState<Set<string>>(new Set(["q1", "q4", "q7"]));

  const parentsRef = useRef<HTMLDivElement>(null);
  const studentsRef = useRef<HTMLDivElement>(null);
  const faqsRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to section on direct hash or URL parameter
  useEffect(() => {
    const hash = window.location.hash.toLowerCase();
    const pathname = location.pathname.toLowerCase();

    if (hash === "#parents" || pathname.includes("/parents")) {
      setActiveTab("parents");
      setTimeout(() => {
        parentsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    } else if (hash === "#students" || pathname.includes("/students")) {
      setActiveTab("students");
      setTimeout(() => {
        studentsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    } else if (hash === "#faqs" || hash === "#faq" || pathname.includes("/faqs")) {
      setActiveTab("faqs");
      setTimeout(() => {
        faqsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const scrollToSection = (target: "all" | "parents" | "students" | "faqs") => {
    setActiveTab(target);
    if (target === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (target === "parents") {
      parentsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (target === "students") {
      studentsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (target === "faqs") {
      faqsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllFaqs = () => {
    if (openFaqIds.size > 5) {
      setOpenFaqIds(new Set());
    } else {
      const allIds = new Set<string>();
      FAQS_CONTENT.categories.forEach((cat) => cat.questions.forEach((q) => allIds.add(q.id)));
      setOpenFaqIds(allIds);
    }
  };

  // Filtered FAQs
  const filteredFaqCategories = useMemo(() => {
    return FAQS_CONTENT.categories
      .map((cat) => {
        if (activeFaqCategory !== "all" && cat.id !== activeFaqCategory) return null;
        const qList = cat.questions.filter((q) => {
          if (!faqSearchQuery.trim()) return true;
          const needle = faqSearchQuery.toLowerCase();
          return q.question.toLowerCase().includes(needle) || q.answer.toLowerCase().includes(needle);
        });
        if (qList.length === 0) return null;
        return { ...cat, questions: qList };
      })
      .filter(Boolean);
  }, [activeFaqCategory, faqSearchQuery]);

  const totalFilteredCount = useMemo(() => {
    return filteredFaqCategories.reduce((acc, cat) => acc + (cat ? cat.questions.length : 0), 0);
  }, [filteredFaqCategories]);

  return (
    <div className="opp-page">
      <Metadata
        title="Opportunities · Western Australian Education Network"
        description="Explore Western Australian education pathways after Year 10, WACE, and university options in Pakistan and internationally. Strategic guide for parents, students, and 15 FAQs."
        canonical="https://waen.com.au/opportunities/"
      />

      {/* Decorative Aurora Ambient Orbs */}
      <div className="opp-ambient-glow-1" />
      <div className="opp-ambient-glow-2" />
      <div className="opp-ambient-glow-3" />

      {/* ── STICKY FLOATING DOCK (Theme Matched) ── */}
      <div className="pt-24 pb-4">
        <div className="opp-floating-dock flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 px-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7c3aed] shadow-[0_0_8px_#7c3aed]" />
            <span className="text-xs font-black uppercase tracking-widest text-[#24133f]">
              WAEN OPPORTUNITIES
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2" aria-label="Opportunities Sections">
            <button
              onClick={() => scrollToSection("all")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                activeTab === "all"
                  ? "bg-[#7c3aed] text-white shadow-md shadow-purple-500/25"
                  : "text-gray-600 hover:bg-purple-100/60 hover:text-purple-900"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => scrollToSection("parents")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                activeTab === "parents"
                  ? "bg-[#7c3aed] text-white shadow-md shadow-purple-500/25"
                  : "text-gray-600 hover:bg-purple-100/60 hover:text-purple-900"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>For Parents</span>
              <span className={`hidden sm:inline rounded-full px-1.5 py-0.2 text-[9.5px] ${
                activeTab === "parents" ? "bg-white/20 text-white" : "bg-purple-100 text-purple-700 font-semibold"
              }`}>
                01-04
              </span>
            </button>

            <button
              onClick={() => scrollToSection("students")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                activeTab === "students"
                  ? "bg-[#7c3aed] text-white shadow-md shadow-purple-500/25"
                  : "text-gray-600 hover:bg-purple-100/60 hover:text-purple-900"
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>For Students</span>
              <span className={`hidden sm:inline rounded-full px-1.5 py-0.2 text-[9.5px] ${
                activeTab === "students" ? "bg-white/20 text-white" : "bg-purple-100 text-purple-700 font-semibold"
              }`}>
                01-05
              </span>
            </button>

            <button
              onClick={() => scrollToSection("faqs")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                activeTab === "faqs"
                  ? "bg-[#7c3aed] text-white shadow-md shadow-purple-500/25"
                  : "text-gray-600 hover:bg-purple-100/60 hover:text-purple-900"
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>15 FAQs</span>
              <span className={`hidden sm:inline rounded-full px-1.5 py-0.2 text-[9.5px] ${
                activeTab === "faqs" ? "bg-white/20 text-white" : "bg-purple-100 text-purple-700 font-semibold"
              }`}>
                Q&A
              </span>
            </button>
          </nav>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── MASTER HERO SECTION ── */}
        <header className="pt-10 pb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200/90 bg-white/95 px-4 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#7c3aed] shadow-[0_0_8px_#7c3aed]" />
            <span className="text-xs font-black uppercase tracking-widest text-[#4c1d95]">
              WAEN GLOBAL OPPORTUNITIES · COMPREHENSIVE GUIDE
            </span>
          </div>

          <h1 className="mt-6 text-center font-black tracking-tight leading-[1.14]">
            <span className="opp-shine-blk text-[clamp(2.1rem,4.2vw,3.8rem)]">
              International Education.
            </span>{" "}
            <span className="opp-shine-pur text-[clamp(2.1rem,4.2vw,3.8rem)]">
              Opportunities at Home & Abroad.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base sm:text-lg font-medium leading-relaxed text-[#5e5272]">
            Western Australian education offers a structured journey from foundational learning to senior
            secondary qualifications, with recognized pathways that support higher education in Pakistan,
            Australia, and internationally.
          </p>

          {/* 3 Quick Navigation Hero Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <button
              onClick={() => scrollToSection("parents")}
              className="opp-glass-card group p-6 text-left transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-[#7c3aed] transition-transform group-hover:scale-110">
                  <Users className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-bold text-[#7c3aed]">
                  01-04 Pathways
                </span>
              </div>
              <h3 className="mt-4 text-lg font-black text-[#180d2b] group-hover:text-[#7c3aed] transition-colors">
                Page 1 — For Parents
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5e5272]">
                Strategic advice on options after Year 10, intermediate equivalence, and higher education in Pakistan & abroad.
              </p>
              <div className="mt-4 flex items-center gap-1 text-xs font-bold text-[#7c3aed]">
                <span>Explore Parents Guide</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>

            <button
              onClick={() => scrollToSection("students")}
              className="opp-glass-card group p-6 text-left transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-[#7c3aed] transition-transform group-hover:scale-110">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-bold text-[#7c3aed]">
                  01-05 Journey
                </span>
              </div>
              <h3 className="mt-4 text-lg font-black text-[#180d2b] group-hover:text-[#7c3aed] transition-colors">
                Page 2 — For Students
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5e5272]">
                Detailed roadmap of Year 10 options, 4 WACE subject pathways, Pakistani universities, and ATAR scholarships.
              </p>
              <div className="mt-4 flex items-center gap-1 text-xs font-bold text-[#7c3aed]">
                <span>Discover Students Journey</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>

            <button
              onClick={() => scrollToSection("faqs")}
              className="opp-glass-card group p-6 text-left transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-[#7c3aed] transition-transform group-hover:scale-110">
                  <HelpCircle className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-bold text-[#7c3aed]">
                  15 Questions
                </span>
              </div>
              <h3 className="mt-4 text-lg font-black text-[#180d2b] group-hover:text-[#7c3aed] transition-colors">
                Page 3 — 15 FAQs
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5e5272]">
                Instant answers to qualification equivalence, medical/engineering admissions, ATAR vs WACE, and planning.
              </p>
              <div className="mt-4 flex items-center gap-1 text-xs font-bold text-[#7c3aed]">
                <span>Read 15 Answers</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          </div>
        </header>

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* PAGE 1: FOR PARENTS                                                   */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section ref={parentsRef} id="parents" className="scroll-mt-32 pt-16 pb-20 border-t border-purple-100/80">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-4 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
              <span className="text-xs font-black uppercase tracking-widest text-[#4c1d95]">
                PAGE 1 — FOR PARENTS
              </span>
            </div>

            <h2 className="mt-5 text-center font-black tracking-tight leading-[1.16]">
              <span className="opp-shine-blk text-[clamp(1.9rem,3.4vw,2.9rem)]">
                {PARENTS_CONTENT.hero.headline}
              </span>
            </h2>

            <div className="mt-4 max-w-3xl space-y-3 text-base font-medium leading-relaxed text-[#5e5272]">
              {PARENTS_CONTENT.hero.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-12 space-y-10">
            {/* 01 | AFTER YEAR 10 — OPTIONS IN PAKISTAN */}
            <div className="opp-glass-card p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-100 pb-5">
                <div className="flex items-center gap-4">
                  <div className="opp-step-badge">{PARENTS_CONTENT.section1.number}</div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#7c3aed]">
                      {PARENTS_CONTENT.section1.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#180d2b]">
                      {PARENTS_CONTENT.section1.title}
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-1 text-xs font-bold text-[#4c1d95]">
                  <ShieldCheck className="h-4 w-4 text-[#7c3aed]" />
                  <span>IBCC SSC Equivalence</span>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base font-medium text-[#4c1d95]">
                {PARENTS_CONTENT.section1.intro}
              </p>
              <p className="mt-2 text-sm text-[#5e5272]">
                {PARENTS_CONTENT.section1.leadSentence}
              </p>

              {/* 3 Pathway Cards */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {PARENTS_CONTENT.section1.options.map((opt, i) => (
                  <div key={i} className="rounded-2xl border border-purple-100/90 bg-white/80 p-5 shadow-sm">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-xs font-black text-[#7c3aed]">
                        {i + 1}
                      </span>
                      <h4 className="font-bold text-[#180d2b] text-base">{opt.title}</h4>
                    </div>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5e5272]">
                      {opt.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-purple-50/70 px-4 py-3 border border-purple-100 text-xs sm:text-sm font-semibold text-[#4c1d95]">
                💡 {PARENTS_CONTENT.section1.conclusion}
              </div>
            </div>

            {/* 02 | AFTER WACE — HIGHER EDUCATION IN PAKISTAN */}
            <div className="opp-glass-card p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-100 pb-5">
                <div className="flex items-center gap-4">
                  <div className="opp-step-badge">{PARENTS_CONTENT.section2.number}</div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#7c3aed]">
                      {PARENTS_CONTENT.section2.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#180d2b]">
                      {PARENTS_CONTENT.section2.title}
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-1 text-xs font-bold text-[#4c1d95]">
                  <School className="h-4 w-4 text-[#7c3aed]" />
                  <span>HSSC Progression</span>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base font-medium text-[#4c1d95]">
                {PARENTS_CONTENT.section2.intro}
              </p>
              <p className="mt-2 text-sm text-[#5e5272]">
                {PARENTS_CONTENT.section2.fieldsIntro}
              </p>

              {/* 4 Fields Grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PARENTS_CONTENT.section2.fields.map((f, i) => {
                  const icons = [Stethoscope, Cpu, Code2, Briefcase];
                  const Icon = icons[i % icons.length];
                  return (
                    <div key={i} className="rounded-2xl border border-purple-100/90 bg-white/90 p-5 shadow-sm transition-all hover:border-purple-300">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-[#7c3aed]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="mt-3.5 font-black text-[#180d2b] text-base">{f.field}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5e5272]">{f.desc}</p>
                    </div>
                  );
                })}
              </div>

              <p className="mt-6 text-xs text-[#716885] italic">
                * {PARENTS_CONTENT.section2.qualifier}
              </p>
            </div>

            {/* 03 | OPPORTUNITIES BEYOND PAKISTAN */}
            <div className="opp-glass-card p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-100 pb-5">
                <div className="flex items-center gap-4">
                  <div className="opp-step-badge">{PARENTS_CONTENT.section3.number}</div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#7c3aed]">
                      {PARENTS_CONTENT.section3.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#180d2b]">
                      {PARENTS_CONTENT.section3.title}
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-1 text-xs font-bold text-[#4c1d95]">
                  <Globe2 className="h-4 w-4 text-[#7c3aed]" />
                  <span>Global University Entry</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {PARENTS_CONTENT.section3.paragraphs.map((para, i) => {
                  const titles = ["Global Recognition", "ATAR Undergraduate Selection", "International Scholarships"];
                  return (
                    <div key={i} className="rounded-2xl border border-purple-100/90 bg-white/90 p-5 shadow-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#7c3aed]" />
                        <h4 className="font-bold text-[#180d2b] text-sm">{titles[i]}</h4>
                      </div>
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5e5272]">{para}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 04 | MAKING INFORMED EDUCATION DECISIONS */}
            <div className="opp-glass-card p-6 sm:p-9">
              <div className="flex items-center gap-4 border-b border-purple-100 pb-5">
                <div className="opp-step-badge">{PARENTS_CONTENT.section4.number}</div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#7c3aed]">
                    {PARENTS_CONTENT.section4.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#180d2b]">
                    {PARENTS_CONTENT.section4.title}
                  </h3>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {PARENTS_CONTENT.section4.paragraphs.map((p, i) => (
                  <p key={i} className="text-sm sm:text-base font-medium leading-relaxed text-[#44385a]">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* PARENTS CTA BANNER (Brand Dark Theme) */}
            <div className="opp-dark-card p-8 sm:p-10">
              <div className="max-w-3xl">
                <span className="text-xs font-black uppercase tracking-widest text-purple-300">
                  DECISION GUIDE
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-black text-white">
                  {PARENTS_CONTENT.cta.headline}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-purple-100/90 leading-relaxed">
                  {PARENTS_CONTENT.cta.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => scrollToSection("students")}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#24133f] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-purple-50"
                  >
                    <span>Explore Student Opportunities</span>
                    <ArrowRight className="h-4 w-4 text-[#7c3aed]" />
                  </button>

                  <Link
                    to="/certification-and-recognition-in-pakistan/"
                    className="inline-flex items-center gap-2 rounded-full border border-purple-300/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    <ShieldCheck className="h-4 w-4 text-purple-300" />
                    <span>Understand IBCC Equivalence</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* PAGE 2: FOR STUDENTS                                                  */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section ref={studentsRef} id="students" className="scroll-mt-32 pt-20 pb-20 border-t border-purple-100/80">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-4 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
              <span className="text-xs font-black uppercase tracking-widest text-[#4c1d95]">
                PAGE 2 — FOR STUDENTS
              </span>
            </div>

            <h2 className="mt-5 text-center font-black tracking-tight leading-[1.16]">
              <span className="opp-shine-blk text-[clamp(1.9rem,3.4vw,2.9rem)]">
                {STUDENTS_CONTENT.hero.headline}
              </span>
            </h2>

            <div className="mt-4 max-w-3xl space-y-3 text-base font-medium leading-relaxed text-[#5e5272]">
              {STUDENTS_CONTENT.hero.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-12 space-y-10">
            {/* 01 | YOUR OPTIONS AFTER YEAR 10 */}
            <div className="opp-glass-card p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-100 pb-5">
                <div className="flex items-center gap-4">
                  <div className="opp-step-badge">{STUDENTS_CONTENT.section1.number}</div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#7c3aed]">
                      {STUDENTS_CONTENT.section1.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#180d2b]">
                      {STUDENTS_CONTENT.section1.title}
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-1 text-xs font-bold text-[#4c1d95]">
                  <Layers className="h-4 w-4 text-[#7c3aed]" />
                  <span>4 Pathways</span>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base font-medium text-[#4c1d95]">
                {STUDENTS_CONTENT.section1.intro}
              </p>

              {/* 4 Options Grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STUDENTS_CONTENT.section1.options.map((opt, i) => (
                  <div key={i} className="rounded-2xl border border-purple-100/90 bg-white/90 p-5 shadow-sm">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-100 text-xs font-black text-[#7c3aed]">
                      {i + 1}
                    </span>
                    <h4 className="mt-3 font-bold text-[#180d2b] text-base">{opt.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#5e5272]">{opt.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-purple-50/70 px-4 py-3 border border-purple-100 text-xs sm:text-sm font-semibold text-[#4c1d95]">
                ⚠️ {STUDENTS_CONTENT.section1.note}
              </div>
            </div>

            {/* 02 | CHOOSE YOUR WACE PATHWAY */}
            <div className="opp-glass-card p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-100 pb-5">
                <div className="flex items-center gap-4">
                  <div className="opp-step-badge">{STUDENTS_CONTENT.section2.number}</div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#7c3aed]">
                      {STUDENTS_CONTENT.section2.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#180d2b]">
                      {STUDENTS_CONTENT.section2.title}
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-1 text-xs font-bold text-[#4c1d95]">
                  <Award className="h-4 w-4 text-[#7c3aed]" />
                  <span>IBCC Recognized</span>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base font-medium text-[#4c1d95]">
                {STUDENTS_CONTENT.section2.intro}
              </p>

              {/* 4 WACE Pathway Cards */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {STUDENTS_CONTENT.section2.pathways.map((pw, i) => {
                  const icons = [Stethoscope, Cpu, Code2, Briefcase];
                  const Icon = icons[i % icons.length];
                  return (
                    <div key={pw.id} className="rounded-2xl border border-purple-100 bg-white/95 p-5 shadow-sm transition-all hover:border-purple-300 hover:shadow-md">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-[#7c3aed]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h4 className="mt-4 font-black text-[#180d2b] text-lg">{pw.name}</h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#5e5272]">{pw.desc}</p>
                    </div>
                  );
                })}
              </div>

              <p className="mt-6 text-xs text-[#716885] italic">
                * {STUDENTS_CONTENT.section2.closing}
              </p>
            </div>

            {/* 03 | STUDY AT UNIVERSITIES IN PAKISTAN */}
            <div className="opp-glass-card p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-100 pb-5">
                <div className="flex items-center gap-4">
                  <div className="opp-step-badge">{STUDENTS_CONTENT.section3.number}</div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#7c3aed]">
                      {STUDENTS_CONTENT.section3.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#180d2b]">
                      {STUDENTS_CONTENT.section3.title}
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-1 text-xs font-bold text-[#4c1d95]">
                  <School className="h-4 w-4 text-[#7c3aed]" />
                  <span>MDCAT & Merit</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {STUDENTS_CONTENT.section3.paragraphs.map((p, i) => {
                  const titles = ["Undergraduate Eligibility", "Diverse Fields", "Admission Tests & Merit"];
                  return (
                    <div key={i} className="rounded-2xl border border-purple-100/90 bg-white/90 p-5 shadow-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#7c3aed]" />
                        <h4 className="font-bold text-[#180d2b] text-sm">{titles[i]}</h4>
                      </div>
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5e5272]">{p}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 04 | STUDY IN AUSTRALIA & INTERNATIONALLY */}
            <div className="opp-glass-card p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-100 pb-5">
                <div className="flex items-center gap-4">
                  <div className="opp-step-badge">{STUDENTS_CONTENT.section4.number}</div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#7c3aed]">
                      {STUDENTS_CONTENT.section4.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#180d2b]">
                      {STUDENTS_CONTENT.section4.title}
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-1 text-xs font-bold text-[#4c1d95]">
                  <Globe2 className="h-4 w-4 text-[#7c3aed]" />
                  <span>ATAR Pathway</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {STUDENTS_CONTENT.section4.paragraphs.map((p, i) => {
                  const titles = ["International Recognition", "ATAR Course Results", "Scholarships & Awards"];
                  return (
                    <div key={i} className="rounded-2xl border border-purple-100/90 bg-white/90 p-5 shadow-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#7c3aed]" />
                        <h4 className="font-bold text-[#180d2b] text-sm">{titles[i]}</h4>
                      </div>
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5e5272]">{p}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 05 | SCHOLARSHIPS & FUTURE OPPORTUNITIES */}
            <div className="opp-glass-card p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-100 pb-5">
                <div className="flex items-center gap-4">
                  <div className="opp-step-badge">{STUDENTS_CONTENT.section5.number}</div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#7c3aed]">
                      {STUDENTS_CONTENT.section5.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#180d2b]">
                      {STUDENTS_CONTENT.section5.title}
                    </h3>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-1 text-xs font-bold text-[#4c1d95]">
                  <Award className="h-4 w-4 text-[#7c3aed]" />
                  <span>Financial Awards</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {STUDENTS_CONTENT.section5.paragraphs.map((p, i) => {
                  const titles = ["Academic Criteria", "Substantial Tuition Support", "Eligibility & Deadlines"];
                  return (
                    <div key={i} className="rounded-2xl border border-purple-100/90 bg-white/90 p-5 shadow-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#7c3aed]" />
                        <h4 className="font-bold text-[#180d2b] text-sm">{titles[i]}</h4>
                      </div>
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5e5272]">{p}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* STUDENTS CTA BANNER (Brand Dark Theme) */}
            <div className="opp-dark-card p-8 sm:p-10">
              <div className="max-w-3xl">
                <span className="text-xs font-black uppercase tracking-widest text-purple-300">
                  STUDENT JOURNEY
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-black text-white">
                  {STUDENTS_CONTENT.cta.headline}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-purple-100/90 leading-relaxed">
                  {STUDENTS_CONTENT.cta.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/pathways/"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#24133f] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-purple-50"
                  >
                    <span>Explore WACE Pathways</span>
                    <ArrowRight className="h-4 w-4 text-[#7c3aed]" />
                  </Link>

                  <Link
                    to="/certification-and-recognition-in-pakistan/"
                    className="inline-flex items-center gap-2 rounded-full border border-purple-300/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    <ShieldCheck className="h-4 w-4 text-purple-300" />
                    <span>Discover IBCC Equivalence</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════ */}
        {/* PAGE 3: FREQUENTLY ASKED QUESTIONS (15 Q&As)                           */}
        {/* ═══════════════════════════════════════════════════════════════════════ */}
        <section ref={faqsRef} id="faqs" className="scroll-mt-32 pt-20 pb-28 border-t border-purple-100/80">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-4 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
              <span className="text-xs font-black uppercase tracking-widest text-[#4c1d95]">
                PAGE 3 — FREQUENTLY ASKED QUESTIONS
              </span>
            </div>

            <h2 className="mt-5 text-center font-black tracking-tight leading-[1.16]">
              <span className="opp-shine-blk text-[clamp(1.9rem,3.4vw,2.9rem)]">
                {FAQS_CONTENT.hero.headline}
              </span>
            </h2>

            <p className="mt-4 max-w-3xl text-base font-medium leading-relaxed text-[#5e5272]">
              {FAQS_CONTENT.hero.paragraphs[0]}
            </p>
          </div>

          {/* Interactive Search Bar & Controls */}
          <div className="mt-12 opp-glass-card p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Search input */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-600" />
                <input
                  type="text"
                  value={faqSearchQuery}
                  onChange={(e) => setFaqSearchQuery(e.target.value)}
                  placeholder="Search all 15 questions & answers..."
                  className="w-full rounded-full border border-purple-200 bg-white/90 py-2.5 pl-10 pr-4 text-xs sm:text-sm text-[#180d2b] placeholder-[#8b849c] outline-none transition-all focus:border-[#7c3aed] focus:ring-2 focus:ring-purple-200"
                />
                {faqSearchQuery && (
                  <button
                    onClick={() => setFaqSearchQuery("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400 hover:text-purple-600"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Expand / Collapse All */}
              <button
                onClick={toggleAllFaqs}
                className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white/90 px-4 py-2 text-xs font-bold text-[#4c1d95] shadow-sm hover:bg-purple-50 transition-colors"
              >
                <span>{openFaqIds.size > 5 ? "Collapse All" : "Expand All"}</span>
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-purple-100 pt-5">
              <button
                onClick={() => setActiveFaqCategory("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                  activeFaqCategory === "all"
                    ? "bg-[#7c3aed] text-white shadow-sm"
                    : "bg-purple-50/80 text-[#5e5272] hover:bg-purple-100"
                }`}
              >
                All Questions (15)
              </button>

              {FAQS_CONTENT.categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFaqCategory(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    activeFaqCategory === cat.id
                      ? "bg-[#7c3aed] text-white shadow-sm"
                      : "bg-purple-50/80 text-[#5e5272] hover:bg-purple-100"
                  }`}
                >
                  {cat.number} · {cat.title} ({cat.questions.length})
                </button>
              ))}
            </div>
          </div>

          {/* 15 FAQs Rendered in Accordions */}
          <div className="mt-8 space-y-8">
            {filteredFaqCategories.length === 0 ? (
              <div className="opp-glass-card p-12 text-center">
                <HelpCircle className="mx-auto h-12 w-12 text-purple-300" />
                <h3 className="mt-4 text-lg font-bold text-[#180d2b]">No matching questions found</h3>
                <p className="mt-2 text-xs text-[#5e5272]">
                  Try searching with different terms or reset your filter.
                </p>
                <button
                  onClick={() => {
                    setFaqSearchQuery("");
                    setActiveFaqCategory("all");
                  }}
                  className="mt-4 rounded-full bg-[#7c3aed] px-4 py-2 text-xs font-bold text-white shadow"
                >
                  Reset Search
                </button>
              </div>
            ) : (
              filteredFaqCategories.map((cat) => {
                if (!cat) return null;
                return (
                  <div key={cat.id} className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-100 text-xs font-black text-[#7c3aed]">
                        {cat.number}
                      </span>
                      <h3 className="text-base font-black uppercase tracking-wider text-[#4c1d95]">
                        {cat.title}
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {cat.questions.map((q) => {
                        const isOpen = openFaqIds.has(q.id);
                        return (
                          <div
                            key={q.id}
                            className={`opp-glass-card transition-all ${
                              isOpen ? "border-purple-300 bg-white" : ""
                            }`}
                          >
                            <button
                              onClick={() => toggleFaq(q.id)}
                              className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left"
                              aria-expanded={isOpen}
                            >
                              <div className="flex items-start gap-3 sm:gap-4">
                                <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-[11px] font-black text-[#7c3aed] shrink-0">
                                  {q.id.toUpperCase()}
                                </span>
                                <h4 className="font-bold text-[#180d2b] text-sm sm:text-base leading-snug">
                                  {q.question}
                                </h4>
                              </div>

                              <div className={`flex h-8 w-8 items-center justify-center rounded-full bg-purple-50 text-[#7c3aed] transition-transform duration-300 shrink-0 ${
                                isOpen ? "rotate-180 bg-purple-100" : ""
                              }`}>
                                <ChevronDown className="h-4 w-4" />
                              </div>
                            </button>

                            <div className={`opp-accordion-content ${isOpen ? "is-open" : ""}`}>
                              <div className="opp-accordion-inner px-5 pb-6 sm:px-6 pt-1 border-t border-purple-50 text-xs sm:text-sm leading-relaxed text-[#5e5272]">
                                <div className="rounded-xl bg-purple-50/50 p-4 border border-purple-100/60">
                                  {q.answer}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* FAQS CTA BANNER (Brand Dark Theme) */}
          <div className="mt-12 opp-dark-card p-8 sm:p-10">
            <div className="max-w-3xl">
              <span className="text-xs font-black uppercase tracking-widest text-purple-300">
                NEED ADVICE?
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-black text-white">
                {FAQS_CONTENT.cta.headline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-purple-100/90 leading-relaxed">
                {FAQS_CONTENT.cta.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/pathways/"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#24133f] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-purple-50"
                >
                  <span>Explore WACE Pathways</span>
                  <ArrowRight className="h-4 w-4 text-[#7c3aed]" />
                </Link>

                <Link
                  to="/contact-us/"
                  className="inline-flex items-center gap-2 rounded-full border border-purple-300/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  <span>Contact WAEN</span>
                  <ArrowUpRight className="h-4 w-4 text-purple-300" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
