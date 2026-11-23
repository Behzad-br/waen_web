import { useRef, useState, useEffect } from "react";
import {
  BookOpen,
  Bookmark,
  ChevronRight,
  ChevronLeft,
  X,
  Sparkles,
  ExternalLink,
  CheckCircle2
} from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/motion";
import { academicBooksData, wacePathwaysTableData, BookRecord } from "../data/curriculumData";

export default function CurriculumBookshelf() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shelfRef = useRef<HTMLDivElement>(null);
  const bookElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeBookIndex, setActiveBookIndex] = useState(0);
  const [modalBook, setModalBook] = useState<BookRecord | null>(null);

  const totalBooks = academicBooksData.length;

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 1024;
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (isMobile || isReduced) return;

      const books = bookElementsRef.current.filter(Boolean);
      if (books.length === 0) return;

      // Master scroll-driven timeline coordinating the 6 books
      // Each book has a phase: pulls forward, turns, opens details, returns to shelf
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${totalBooks * 450}`,
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          onUpdate: (self) => {
            const rawProgress = self.progress;
            const index = Math.min(
              totalBooks - 1,
              Math.floor(rawProgress * totalBooks)
            );
            setActiveBookIndex(index);
          }
        }
      });

      books.forEach((book, idx) => {
        const bookStepTime = idx * 1.5;

        // Active book emerges from shelf forward in 3D
        masterTl
          .to(
            book,
            {
              z: 70,
              y: -30,
              rotationY: -25,
              scale: 1.08,
              boxShadow: "0 25px 50px rgba(0,0,0,0.6)",
              duration: 0.6,
              ease: "power2.out"
            },
            bookStepTime
          )
          // Settles briefly for reading
          .to(
            book,
            {
              z: 70,
              y: -30,
              rotationY: -25,
              scale: 1.08,
              duration: 0.5
            },
            bookStepTime + 0.6
          )
          // Returns gently to the shelf as next book prepares
          .to(
            book,
            {
              z: 0,
              y: 0,
              rotationY: 0,
              scale: 1,
              boxShadow: "-4px 0 10px rgba(0,0,0,0.25)",
              duration: 0.4,
              ease: "power2.in"
            },
            bookStepTime + 1.1
          );
      });

      return () => {
        masterTl.scrollTrigger?.kill();
      };
    },
    { scope: containerRef }
  );

  const activeBook = academicBooksData[activeBookIndex];
  const activePathwayData = activeBook.pathwayKey
    ? wacePathwaysTableData.find((p) =>
        p.group.toLowerCase().includes(activeBook.pathwayKey?.replace("pre-", "") || "")
      )
    : null;

  return (
    <section
      ref={containerRef}
      id="interactive-bookshelf"
      className="relative min-h-screen py-20 px-6 sm:px-10 lg:px-16 bg-[#151022] text-white overflow-hidden flex flex-col justify-center"
    >
      {/* Cinematic Ambient Glows */}
      <div className="cinematic-glow w-[600px] h-[600px] bg-[#7952C7]/20 -top-20 -left-20" />
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#DFBE7A]/20 -bottom-20 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Top Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7952C7]/30 border border-[#DFBE7A]/30 text-xs font-bold uppercase tracking-wider text-[#DFBE7A] mb-3">
              <BookOpen className="w-3.5 h-3.5 text-[#DFBE7A]" />
              Academic Library
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FAF9FD] tracking-tight">
              Interactive Academic Bookshelf
            </h2>
            <p className="text-sm sm:text-base text-[#EDE5FA]/70 mt-2 max-w-xl">
              Six curated senior secondary volumes detailing the official WACE qualification, specialized academic pathways, and the accelerated AUSMAT route.
            </p>
          </div>

          {/* Quick Select Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {academicBooksData.map((b, bIdx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setActiveBookIndex(bIdx);
                  // Animate active book manually
                  const targetEl = bookElementsRef.current[bIdx];
                  if (targetEl) {
                    gsap.fromTo(
                      targetEl,
                      { z: 0, y: 0, scale: 1 },
                      { z: 60, y: -25, scale: 1.06, duration: 0.4, yoyo: true, repeat: 1 }
                    );
                  }
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                  activeBookIndex === bIdx
                    ? "bg-[#DFBE7A] text-[#151022] shadow-lg scale-105"
                    : "bg-white/10 text-white/80 hover:bg-white/20 border border-white/10"
                }`}
              >
                Vol 0{bIdx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Main Bookshelf Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[500px]">
          {/* Left Column: 3D Bookshelf Rack */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="bookshelf-stage">
              <div ref={shelfRef} className="bookshelf-rack">
                {academicBooksData.map((book: BookRecord, idx: number) => {
                  const isActive = activeBookIndex === idx;

                  return (
                    <div
                      key={book.id}
                      ref={(el) => {
                        bookElementsRef.current[idx] = el;
                      }}
                      onClick={() => setActiveBookIndex(idx)}
                      className={`book-item-3d ${isActive ? "z-30" : "z-10"}`}
                      style={{
                        transformStyle: "preserve-3d"
                      }}
                    >
                      {/* Book Spine */}
                      <div
                        className="book-spine"
                        style={{
                          backgroundColor: book.color,
                          borderColor: isActive ? "#DFBE7A" : "rgba(223, 190, 122, 0.3)"
                        }}
                      >
                        {/* Top Spine Foil Mark */}
                        <div className="w-5 h-5 rounded-full border border-[#DFBE7A]/70 flex items-center justify-center text-[10px] font-mono text-[#DFBE7A]">
                          {idx + 1}
                        </div>

                        {/* Vertical Title */}
                        <div className="book-spine-text">
                          {book.title}
                        </div>

                        {/* Bottom Insignia */}
                        <div className="w-6 h-1 bg-[#DFBE7A]/80 rounded-full" />
                      </div>
                    </div>
                  );
                })}

                {/* Wooden Mahogany Plank Shelf Base */}
                <div className="bookshelf-plank" />
              </div>
            </div>

            <div className="text-xs text-[#EDE5FA]/60 mt-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#DFBE7A]" />
              <span>Scroll down or click any volume to pull from the shelf</span>
            </div>
          </div>

          {/* Right Column: Open Volume Reading Surface */}
          <div className="lg:col-span-6">
            <div className="waen-glass-dark p-8 rounded-3xl border border-[#DFBE7A]/30 shadow-2xl relative overflow-hidden">
              {/* Background ambient badge */}
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <BookOpen className="w-48 h-48 text-[#DFBE7A]" />
              </div>

              {/* Volume Meta */}
              <div className="flex items-center justify-between mb-4 relative z-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#DFBE7A] bg-[#DFBE7A]/15 px-3 py-1 rounded-full border border-[#DFBE7A]/30">
                  Volume 0{activeBookIndex + 1} · {activeBook.subtitle}
                </span>
                <button
                  type="button"
                  onClick={() => setModalBook(activeBook)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBE7A] hover:underline cursor-pointer"
                >
                  <span>Expanded View</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Main Heading & Description */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FAF9FD] mb-4 leading-tight relative z-10">
                {activeBook.heading}
              </h3>

              <div className="text-sm sm:text-base text-[#EDE5FA]/90 leading-relaxed space-y-3 mb-6 relative z-10">
                {activeBook.description.split("\n\n").map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {/* Key Volume Details */}
              {activeBook.details && (
                <div className="pt-4 border-t border-white/10 relative z-10">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#DFBE7A] mb-3">
                    Curriculum Specification Highlights:
                  </h5>
                  <ul className="space-y-2">
                    {activeBook.details.map((detail, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#EDE5FA]/80 leading-normal"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pathway Link to Exact Table */}
              {activeBook.isPathway && (
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between relative z-10">
                  <span className="text-xs text-[#EDE5FA]/70">
                    Official IBCC Equivalence Combination
                  </span>
                  <a
                    href="#wace-pathways-table"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#DFBE7A] text-[#151022] text-xs font-bold hover:bg-white transition-colors"
                  >
                    <span>View Subject Matrix</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full Modal Reader when requested */}
      {modalBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="waen-glass-dark max-w-2xl w-full p-8 rounded-3xl border border-[#DFBE7A]/40 shadow-2xl relative max-h-[90vh] overflow-y-auto waen-custom-scroll">
            <button
              type="button"
              onClick={() => setModalBook(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold uppercase tracking-widest text-[#DFBE7A] bg-[#DFBE7A]/15 px-3 py-1 rounded-full">
              Academic Reader · {modalBook.title}
            </span>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FAF9FD] mt-4 mb-2">
              {modalBook.heading}
            </h3>
            <p className="text-sm font-semibold text-[#DFBE7A] mb-6">
              {modalBook.subtitle}
            </p>

            <div className="text-sm sm:text-base text-[#EDE5FA]/90 leading-relaxed space-y-4 mb-6">
              {modalBook.description.split("\n\n").map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {modalBook.details && (
              <div className="pt-4 border-t border-white/15">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#DFBE7A] mb-3">
                  Full Academic Specifications:
                </h4>
                <ul className="space-y-2.5">
                  {modalBook.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#EDE5FA]">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
