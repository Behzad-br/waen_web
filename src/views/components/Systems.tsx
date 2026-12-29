/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useLocation } from "react-router-dom";
import { nav, type NavGroup } from "../../models/content";
import { gsap, ScrollTrigger, useGSAP } from "../../controllers/motion";
import { prefetchRoute } from "../../controllers/pageLoaders";
import "./Navigation.css";

type SoundContextValue = {
  playUi: (tone?: "soft" | "open" | "success") => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

export function useSound() {
  const value = useContext(SoundContext);
  if (!value) {
    throw new Error("useSound must be used within SoundProvider");
  }
  return value;
}

/** Short interface tones on clicks. The audio engine starts on the first click only. */
export function SoundProvider({ children }: PropsWithChildren) {
  const audioRef = useRef<AudioContext | null>(null);

  const playUi = useCallback((tone: "soft" | "open" | "success" = "soft") => {
    const AudioContextClass =
      window.AudioContext ??
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    audioRef.current ??= new AudioContextClass();
    const context = audioRef.current;
    void context.resume();

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const frequencies = { soft: 420, open: 560, success: 720 };
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequencies[tone], context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(frequencies[tone] * 1.16, context.currentTime + 0.12);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(tone === "success" ? 0.12 : 0.055, context.currentTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.2);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.22);
  }, []);

  const value = useMemo(() => ({ playUi }), [playUi]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}
export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { playUi } = useSound();

  const [menuPath, setMenuPath] = useState(location.pathname);
  if (menuPath !== location.pathname) {
    setMenuPath(location.pathname);
    setMenuOpen(false);
  }

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (item: NavGroup) => {
    if (item.href) {
      if (item.href === "/") {
        return location.pathname === "/";
      }
      if (
        (item.label.toUpperCase() === "ABOUT" || item.href === "/what-is-waen/") &&
        (location.pathname.startsWith("/what-is-scsa") || location.pathname.startsWith("/scsa"))
      ) {
        return true;
      }
      return location.pathname.startsWith(item.href);
    }
    return false;
  };

  const handleLinkClick = (item: NavGroup) => {
    playUi("open");
    setMenuOpen(false);
    if (item.label.toUpperCase() === "ABOUT" || item.href === "/what-is-waen/") {
      window.dispatchEvent(new CustomEvent("resetAboutHome"));
      if (window.location.hash) {
        window.history.replaceState(null, "", "/what-is-waen/");
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  return (
    <>
      <header className="site-header custom-floating-header">
        {/* Left: Logo */}
        <div className="nav-logo-box">
          <Link
            to="/"
            aria-label="WAEN home"
            onClick={() => {
              playUi("open");
              setMenuOpen(false);
            }}
            style={{ display: "flex", alignItems: "center" }}
          >
            <img
              src="/assets/waen-logo-full.png"
              alt="WAEN"
              className="nav-logo-img"
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="nav-links-desktop" aria-label="Primary navigation">
          {nav.map((item) => {
            const isCurrentlyActive = isActive(item);

            return (
              <div key={item.label} style={{ position: "relative" }}>
                <Link
                  to={item.href ?? "/"}
                  onClick={() => handleLinkClick(item)}
                  className="nav-link-item"
                  style={{
                    color: isCurrentlyActive ? "#4a2b86" : "#333333",
                    backgroundColor: isCurrentlyActive ? "rgba(139, 92, 246, 0.08)" : "transparent",
                    boxShadow: isCurrentlyActive ? "0 0 16px 2px rgba(139, 92, 246, 0.16)" : "none",
                  }}
                  onMouseEnter={(e) => {
                    prefetchRoute(item.href ?? "/");
                    if (!isCurrentlyActive) e.currentTarget.style.color = "#4a2b86";
                  }}
                  onFocus={() => prefetchRoute(item.href ?? "/")}
                  onMouseLeave={(e) => {
                    if (!isCurrentlyActive) e.currentTarget.style.color = "#222222";
                  }}
                >
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right: nurturing generations - Beautiful Font + Bubbles Design */}
        <div className="nav-badge-box">
          {/* Ambient Flash/Glow */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              right: "20px",
              transform: "translateY(-50%)",
              width: "120px",
              height: "50px",
              background: "radial-gradient(ellipse, rgba(168, 85, 247, 0.3) 0%, transparent 70%)",
              filter: "blur(10px)",
              animation: "flashGlow 3s ease-in-out infinite",
              zIndex: 0,
              pointerEvents: "none",
            }}
          />

          {/* Floating Bubbles */}
          <div
            style={{
              position: "absolute",
              right: "60px",
              bottom: "-10px",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "rgba(192, 132, 252, 0.3)",
              border: "1px solid rgba(168, 85, 247, 0.5)",
              animation: "floatBubble 4s ease-in infinite",
              zIndex: 0,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "30px",
              bottom: "-15px",
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "rgba(147, 51, 234, 0.2)",
              border: "1px solid rgba(147, 51, 234, 0.4)",
              animation: "floatBubble 5s ease-in infinite 1.5s",
              zIndex: 0,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "85px",
              bottom: "-5px",
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "rgba(216, 180, 254, 0.15)",
              border: "1px solid rgba(192, 132, 252, 0.3)",
              animation: "floatBubble 6s ease-in infinite 0.7s",
              zIndex: 0,
            }}
          />

          {/* The Beautiful Text Container */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              lineHeight: 1,
              fontFamily: '"Nunito Sans", "Inter", system-ui, sans-serif',
              paddingBottom: "2px",
              zIndex: 1,
            }}
          >
            <img
              src="/assets/nurturing-generations-logo.jpg"
              alt="Nurturing Generations"
              style={{
                height: "76px",
                width: "auto",
                objectFit: "contain",
                display: "block",
                transform: "scale(1.18)",
                transformOrigin: "center right",
                mixBlendMode: "multiply",
                filter: "contrast(1.06) saturate(1.12)",
              }}
            />
          </div>
        </div>

        {/* Round Hamburger Button for Tablet & Mobile (<= 1180px) */}
        <button
          type="button"
          className={`nav-hamburger-btn ${menuOpen ? "is-open" : ""}`}
          onClick={() => {
            playUi("open");
            setMenuOpen((prev) => !prev);
          }}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          <span className="nav-hamburger-bar" />
          <span className="nav-hamburger-bar" />
          <span className="nav-hamburger-bar" />
        </button>
      </header>

      {/* Mobile Backdrop */}
      {menuOpen && (
        <div
          className="nav-mobile-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Floating Rounded Mobile Menu */}
      {menuOpen && (
        <div className="nav-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {nav.map((item) => {
              const isCurrentlyActive = isActive(item);
              return (
                <Link
                  key={item.label}
                  to={item.href ?? "/"}
                  onClick={() => handleLinkClick(item)}
                  onTouchStart={() => prefetchRoute(item.href ?? "/")}
                  className={`nav-mobile-link ${isCurrentlyActive ? "is-active" : ""}`}
                >
                  <span>{item.label}</span>
                  <span
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 900,
                      color: isCurrentlyActive ? "#7e22ce" : "#999999",
                    }}
                  >
                    ›
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Footer with nurturing generations */}
          <div className="nav-mobile-footer">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                lineHeight: 1,
              }}
            >
              <span
                style={{
                  color: "#222222",
                  fontSize: "1.05rem",
                  fontWeight: 900,
                  textTransform: "lowercase",
                }}
              >
                nurturing
              </span>
              <div style={{ display: "flex", alignItems: "baseline", marginTop: "3px" }}>
                <span
                  style={{
                    color: "#7e22ce",
                    fontSize: "1.25rem",
                    fontWeight: 900,
                    letterSpacing: "-0.02em",
                  }}
                >
                  generations
                </span>
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "#a855f7",
                    marginLeft: "5px",
                    animation: "softPulse 2.5s ease-in-out infinite",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


export function CursorRing() {
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (
      !ring ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.set(ring, { xPercent: -50, yPercent: -50 });

    const move = (event: PointerEvent) => {
      gsap.to(ring, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const over = (event: PointerEvent) => {
      const hot = (event.target as Element).closest(
        "a, button, [data-magnetic]",
      );
      gsap.to(ring, {
        scale: hot ? 1.7 : 1,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, []);

  return <div className="cursor-ring" ref={ringRef} aria-hidden="true" />;
}

export function MagneticField() {
  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let active: HTMLElement | null = null;

    const reset = (element: HTMLElement | null) => {
      if (!element) return;
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.45)",
        overwrite: true,
      });
    };

    const onMove = (event: PointerEvent) => {
      const target = (event.target as Element).closest<HTMLElement>(
        "[data-magnetic]",
      );
      if (active && active !== target) reset(active);
      active = target;
      if (!target) return;
      const bounds = target.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);
      gsap.to(target, {
        x: x * 0.16,
        y: y * 0.16,
        duration: 0.35,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const onOut = (event: PointerEvent) => {
      if (!(event.relatedTarget as Element | null)?.closest?.("[data-magnetic]")) {
        reset(active);
        active = null;
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return null;
}

export function RouteTransition() {
  const location = useLocation();

  useEffect(() => {
    history.scrollRestoration = "manual";
    ScrollTrigger.clearScrollMemory("manual");
    window.scrollTo({ top: 0, behavior: "instant" });
    const resetFrame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    const resetTimer = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      ScrollTrigger.refresh();
    }, 50);

    return () => {
      window.cancelAnimationFrame(resetFrame);
      window.clearTimeout(resetTimer);
    };
  }, [location.pathname]);

  return null;
}

export function ScrollMeter() {
  const meterRef = useRef<HTMLSpanElement | null>(null);
  const location = useLocation();

  useGSAP(
    () => {
      if (!meterRef.current) return;
      gsap.fromTo(
        meterRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: 0.1,
            invalidateOnRefresh: true,
          },
        },
      );
    },
    { dependencies: [location.pathname], revertOnUpdate: true },
  );

  return (
    <div className="scroll-meter" aria-hidden="true">
      <span ref={meterRef} />
    </div>
  );
}
