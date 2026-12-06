import React, { useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  ChevronDown,
  Search,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  BookOpen,
  School,
  GraduationCap,
  Globe2,
  Layers,
} from "lucide-react";
import { gsap, useGSAP } from "../../../controllers/motion";
import { FAQS_CONTENT } from "../../../models/opportunitiesContent";
import OpportunitiesHeader from "./OpportunitiesHeader";

export default function FAQsPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>("q1");

  const { hero, categories, cta } = FAQS_CONTENT;

  // Category Icon helper
  const categoryIcons: Record<string, typeof HelpCircle> = {
    "qualifications-recognition": ShieldCheck,
    "opportunities-pakistan": School,
    "wace-ausmat-atar": Layers,
    "universities-scholarships": GraduationCap,
    "subject-selection-future": Globe2,
  };

  // Filtered Questions based on category tab & search query
  const filteredCategories = useMemo(() => {
    return categories
      .map((cat) => {
        if (activeCategory !== "all" && cat.id !== activeCategory) {
          return null;
        }

        const filteredQuestions = cat.questions.filter((q) => {
          if (!searchQuery.trim()) return true;
          const query = searchQuery.toLowerCase();
          return (
            q.question.toLowerCase().includes(query) ||
            q.answer.toLowerCase().includes(query)
          );
        });

        if (filteredQuestions.length === 0) return null;

        return {
          ...cat,
          questions: filteredQuestions,
        };
      })
      .filter(Boolean);
  }, [categories, activeCategory, searchQuery]);

  const toggleAccordion = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // GSAP Animations
  useGSAP(
    () => {
      if (!containerRef.current) return;
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      gsap.fromTo(
        ".faq-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
        }
      );
    },
    { scope: containerRef, dependencies: [filteredCategories] }
  );

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#FAF9FE] text-[#1c162e]">
      {/* Sub-Navigation for Opportunities */}
      <OpportunitiesHeader />

      {/* ── HERO SECTION ── */}
      <header className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-b from-purple-200/50 via-indigo-100/30 to-transparent blur-3xl" />

        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purple-800 shadow-sm">
            <HelpCircle className="h-3.5 w-3.5 text-purple-600" />
            <span>FAQS & ANSWERS</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight text-[#160d29] sm:text-5xl lg:text-[52px] lg:leading-[1.14]">
            {hero.headline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4b435f]">
            {hero.paragraphs[0]}
          </p>

          {/* Search Bar */}
          <div className="relative mx-auto mt-8 max-w-xl">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across all questions, IBCC, ATAR, scholarships..."
              className="w-full rounded-full border border-purple-200 bg-white/90 py-3.5 pl-12 pr-5 text-sm font-medium text-gray-800 shadow-md backdrop-blur-md transition-all placeholder:text-gray-400 focus:border-purple-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-purple-200/50"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400 hover:text-gray-600"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── STICKY CATEGORY FILTER BAR ── */}
      <nav
        aria-label="FAQ Category Navigation"
        className="sticky top-20 z-20 border-y border-purple-100/80 bg-white/85 backdrop-blur-md shadow-xs py-3"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                activeCategory === "all"
                  ? "bg-purple-700 text-white shadow-sm"
                  : "bg-purple-50 text-purple-900 hover:bg-purple-100/80"
              }`}
            >
              All Questions (15)
            </button>

            {categories.map((cat) => {
              const IconComp = categoryIcons[cat.id] || HelpCircle;
              const isSel = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                    isSel
                      ? "bg-purple-700 text-white shadow-sm"
                      : "bg-purple-50/80 text-[#3c2f58] hover:bg-purple-100/80"
                  }`}
                >
                  <IconComp className="h-3.5 w-3.5" />
                  <span>
                    {cat.number} | {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ── MAIN ACCORDION LIST ── */}
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {filteredCategories.length === 0 ? (
          <div className="rounded-3xl border border-purple-100 bg-white p-12 text-center shadow-sm">
            <HelpCircle className="mx-auto h-12 w-12 text-purple-300" />
            <h3 className="mt-4 text-lg font-bold text-gray-800">No matching questions found</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your search terms or clearing the filter to see all FAQs.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="mt-6 rounded-full bg-purple-600 px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-purple-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {filteredCategories.map((cat: any) => {
              const IconComp = categoryIcons[cat.id] || HelpCircle;
              return (
                <section key={cat.id} className="faq-reveal">
                  {/* Category Section Header */}
                  <div className="mb-5 flex items-center gap-3 border-b border-purple-100 pb-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
                      <IconComp className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-purple-600">
                        CATEGORY {cat.number}
                      </span>
                      <h2 className="text-lg font-black text-[#160d29] tracking-tight">
                        {cat.title}
                      </h2>
                    </div>
                  </div>

                  {/* Accordion Questions in Category */}
                  <div className="space-y-3">
                    {cat.questions.map((item: any) => {
                      const isExpanded = expandedId === item.id;
                      return (
                        <div
                          key={item.id}
                          className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                            isExpanded
                              ? "border-purple-300/80 bg-white shadow-md ring-1 ring-purple-200/50"
                              : "border-white/80 bg-white/70 hover:border-purple-200 hover:bg-white"
                          }`}
                        >
                          <button
                            onClick={() => toggleAccordion(item.id)}
                            aria-expanded={isExpanded}
                            className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors"
                          >
                            <span className="text-base font-bold text-[#160d29] sm:text-[17px] leading-snug">
                              {item.question}
                            </span>
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                                isExpanded
                                  ? "rotate-180 bg-purple-100 text-purple-700"
                                  : "bg-purple-50 text-gray-500"
                              }`}
                            >
                              <ChevronDown className="h-4 w-4" />
                            </span>
                          </button>

                          {isExpanded && (
                            <div className="border-t border-purple-50 px-5 pt-3 pb-5 sm:px-6">
                              <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-[#4b435f]">
                                {item.answer}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      {/* ── FINAL FAQ CTA ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#160d29] via-[#231542] to-[#120a22] py-20 text-white lg:py-24">
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-purple-300">
            STILL HAVE QUESTIONS?
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            {cta.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-purple-100/90">
            {cta.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {cta.buttons.map((btn, idx) => (
              <Link
                key={btn.label}
                to={btn.href}
                className={`inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-bold transition-all ${
                  idx === 0
                    ? "bg-purple-500 text-white shadow-lg shadow-purple-900/50 hover:bg-purple-400 hover:scale-105"
                    : "border border-purple-300/40 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
                }`}
              >
                <span>{btn.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

