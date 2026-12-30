"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LogoPlaceholder from "./LogoPlaceholder";
import { onScrollProgress } from "../../../../controllers/for-schools/scrollStore";
import { toggleTheme, onThemeChange, getThemeMode, type ThemeMode } from "../../../../controllers/for-schools/themeStore";
import { nav, navTargetFor, ui, journey } from "../../../../models/forSchoolsConfig";

const ALL_LINKS = [...nav.links, nav.cta];

const NAV_TARGETS: Record<string, number> = Object.fromEntries(
  ALL_LINKS.map((l) => [l.label, navTargetFor(l.target)]),
);

const ACTIVE_MAP = ALL_LINKS.map((l) => ({ min: l.from, max: l.to, key: l.label }));

const EXPO = [0.16, 1, 0.3, 1] as const;

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [theme, setThemeMode] = useState<ThemeMode>(() => getThemeMode());
  const lastY = useRef(0);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => onThemeChange(setThemeMode), []);

  useEffect(() => onScrollProgress((p) => {
    const pct = Math.round(Math.max(0, Math.min(1, p)) * 100);
    if (pctRef.current) pctRef.current.textContent = `${pct}%`;
    if (barRef.current) barRef.current.style.width = `${pct}%`;
  }), []);

  useEffect(() => {
    return onScrollProgress((p) => {
      const match = ACTIVE_MAP.find((s) => p >= s.min && p <= s.max);
      setActiveLink(match?.key ?? null);
    });
  }, []);

  useEffect(() => {
    let ticking = false;
    const handle = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (!menuOpen) {
          if (y > lastY.current + 6 && y > 200) setHidden(true);
          else if (y < lastY.current - 6) setHidden(false);
        }
        lastY.current = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, [menuOpen]);

  // Opening the menu always reveals the bar (done in the click handler, not an effect).
  const toggleMenu = useCallback(() => {
    if (!menuOpen) setHidden(false);
    setMenuOpen(!menuOpen);
  }, [menuOpen]);

  const scrollTo = useCallback((link: string) => {
    const frac = NAV_TARGETS[link] ?? 0;
    const maxJourneyScroll = (journey.pages - 1) * window.innerHeight;
    window.scrollTo({ top: Math.round(frac * maxJourneyScroll), behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  return (
    <>
      {/* Floating glass pill docked at bottom */}
      <motion.nav
        className="fixed left-1/2 z-30 bottom-5 sm:bottom-6"
        initial={{ opacity: 0, y: 30, filter: "blur(10px)", x: "-50%" }}
        animate={{
          opacity: hidden ? 0 : 1,
          y: hidden ? 80 : 0,
          filter: "blur(0px)",
          x: "-50%",
        }}
        transition={{ duration: 0.9, ease: EXPO }}
      >
        <motion.div
          className="glass-panel flex items-center"
          animate={{
            paddingTop: scrolled ? 6 : 8,
            paddingBottom: scrolled ? 6 : 8,
            paddingLeft: 18,
            paddingRight: 16,
          }}
          transition={{ duration: 0.5, ease: EXPO }}
          whileHover={{ y: -2 }}
          style={{
            gap: 10,
            borderRadius: "9999px",
            overflow: "hidden",
            background: "linear-gradient(180deg, rgba(34,16,46,0.85) 0%, rgba(18,8,26,0.94) 100%)",
            border: "1px solid rgba(223,190,122,0.35)",
            backdropFilter: "blur(22px) saturate(1.3)",
            WebkitBackdropFilter: "blur(22px) saturate(1.3)",
            boxShadow: "0 18px 45px rgba(0,0,0,0.7), 0 0 35px rgba(110,48,143,0.35), inset 0 1px 0 rgba(255,255,255,0.18)",
          }}
        >
          {/* Chapter Links */}
          <ul className="hidden md:flex items-center gap-2.5 list-none m-0 p-0">
            {nav.links.map(({ label }) => {
              const isActive = activeLink === label;
              return (
                <li key={label} className="relative">
                  <button
                    onClick={() => scrollTo(label)}
                    className="relative bg-transparent border-none flex items-center px-3 py-1.5 rounded-full cursor-pointer"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 500,
                      fontSize: "0.64rem",
                      letterSpacing: "0.1em",
                      textTransform: "capitalize",
                      color: isActive ? "#ffffff" : "rgba(255,255,255,0.6)",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.color = "#DFBE7A"; }}
                    onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)"; }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: "linear-gradient(135deg, rgba(147,51,234,0.45) 0%, rgba(110,48,143,0.55) 100%)",
                          border: "1px solid rgba(223,190,122,0.4)",
                          boxShadow: "0 0 18px rgba(147,51,234,0.4)",
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="flex-none inline-flex items-center justify-center cursor-pointer"
            aria-label="Toggle theme"
            style={{
              width: 30,
              height: 30,
              borderRadius: "999px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(223,190,122,0.25)",
              color: "#DFBE7A",
              transition: "transform 0.3s ease, background 0.3s ease",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.08)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
          >
            {theme === "night" ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            )}
          </button>

          {/* CTA Button (EOI FORM) - perfectly recessed inside the pill */}
          <button
            onClick={() => scrollTo(nav.cta.label)}
            className="hidden md:inline-flex items-center flex-none cursor-pointer"
            style={{
              borderRadius: "9999px",
              background: activeLink === nav.cta.label
                ? "linear-gradient(135deg, #DFBE7A 0%, #D4AF37 100%)"
                : "linear-gradient(135deg, #9333EA 0%, #6E308F 100%)",
              color: activeLink === nav.cta.label ? "#240E34" : "#ffffff",
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: "0.62rem",
              letterSpacing: "0.2em",
              textTransform: "capitalize",
              padding: "7px 18px",
              marginRight: "2px",
              border: "1px solid rgba(223,190,122,0.35)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25), 0 6px 18px rgba(110,48,143,0.4)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.transform = "translateY(-1px) scale(1.03)";
              el.style.boxShadow = "0 8px 22px rgba(223,190,122,0.45)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.transform = "translateY(0) scale(1)";
              el.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.25), 0 6px 18px rgba(110,48,143,0.4)";
            }}
          >
            {nav.cta.label}
          </button>

          {/* Menu toggle for mobile */}
          <button
            className="md:hidden flex-none inline-flex items-center justify-center cursor-pointer"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            style={{
              width: 32,
              height: 32,
              borderRadius: "999px",
              background: menuOpen ? "rgba(124,79,232,0.22)" : "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: menuOpen ? "var(--purple-soft)" : "#fff",
              transition: "background 0.3s ease, color 0.3s ease",
            }}
          >
            {menuOpen ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6 18 18M18 6 6 18" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 18 18" fill="currentColor">
                <circle cx="5" cy="5" r="1.7" />
                <circle cx="13" cy="5" r="1.7" />
                <circle cx="5" cy="13" r="1.7" />
                <circle cx="13" cy="13" r="1.7" />
              </svg>
            )}
          </button>
        </motion.div>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-1 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EXPO }}
            style={{
              background: "rgba(20,8,30,0.96)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <div className="mb-6"><LogoPlaceholder size="lg" /></div>
            <div className="w-20 h-px bg-[var(--gold)] mb-6 opacity-60" />
            {ALL_LINKS.map(({ label }, i) => {
              const isCta = label === nav.cta.label;
              return (
                <motion.button
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.5, ease: EXPO }}
                  onClick={() => scrollTo(label)}
                  className="bg-transparent border-none py-2.5 cursor-pointer"
                  style={{
                    fontFamily: isCta ? "var(--font-sans)" : "var(--font-serif)",
                    fontWeight: isCta ? 600 : 300,
                    fontSize: isCta ? "0.75rem" : "1.8rem",
                    letterSpacing: isCta ? "0.3em" : "0.02em",
                    textTransform: isCta ? "uppercase" : "none",
                    color: activeLink === label ? "#DFBE7A" : "rgba(255,255,255,0.75)",
                  }}
                >
                  {label}
                </motion.button>
              );
            })}
            <button
              className="absolute bottom-8 bg-transparent border-none cursor-pointer"
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 400,
                fontSize: "0.6rem",
                letterSpacing: "0.35em",
                textTransform: "capitalize",
                color: "#DFBE7A",
              }}
            >
              {ui.closeLabel}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
