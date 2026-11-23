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
import { nav, preloadAssets } from "../data/content";
import { gsap, ScrollTrigger, useGSAP } from "../lib/motion";
import "./Navigation.css";

type SoundContextValue = {
  enabled: boolean;
  setSoundEnabled: (value: boolean) => void;
  toggleSound: () => void;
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

const BACKGROUND_TRACK = "/assets/waen-background.mp3";

export function SoundProvider({ children }: PropsWithChildren) {
  const [enabled, setEnabled] = useState(true);
  const audioRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const trackRef = useRef<HTMLAudioElement | null>(null);

  const startEngine = useCallback(() => {
    const AudioContextClass =
      window.AudioContext ??
      (
        window as typeof window & {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;

    if (!AudioContextClass) return null;

    if (!audioRef.current) {
      const context = new AudioContextClass();
      const master = context.createGain();
      master.gain.value = 0;
      master.connect(context.destination);
      audioRef.current = context;
      masterRef.current = master;
    }

    const context = audioRef.current;
    const master = masterRef.current;
    if (!context || !master) return null;

    void context.resume();

    return { context, master };
  }, []);

  const setSoundEnabled = useCallback(
    (value: boolean) => {
      const track = trackRef.current;
      if (track) {
        if (value) {
          track.volume = 0.45;
          void track.play().catch(() => undefined);
        } else {
          track.pause();
        }
      }

      if (value) {
        const engine = startEngine();
        if (engine) {
          engine.master.gain.setTargetAtTime(1, engine.context.currentTime, 0.05);
        }
      } else if (audioRef.current && masterRef.current) {
        masterRef.current.gain.setTargetAtTime(
          0,
          audioRef.current.currentTime,
          0.12,
        );
      }
      setEnabled(value);
      sessionStorage.setItem("waen-sound", value ? "on" : "off");
    },
    [startEngine],
  );

  const toggleSound = useCallback(() => {
    const track = trackRef.current;
    if (!enabled) {
      setSoundEnabled(true);
      return;
    }
    if (track && track.paused) {
      void track.play().catch(() => undefined);
      return;
    }
    setSoundEnabled(false);
  }, [enabled, setSoundEnabled]);

  const playUi = useCallback(
    (tone: "soft" | "open" | "success" = "soft") => {
      if (!enabled) return;
      const engine = startEngine();
      if (!engine) return;

      const { context, master } = engine;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const frequencies = { soft: 420, open: 560, success: 720 };
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(
        frequencies[tone],
        context.currentTime,
      );
      oscillator.frequency.exponentialRampToValueAtTime(
        frequencies[tone] * 1.16,
        context.currentTime + 0.12,
      );
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        tone === "success" ? 0.12 : 0.055,
        context.currentTime + 0.018,
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        context.currentTime + 0.2,
      );
      oscillator.connect(gain).connect(master);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.22);
    },
    [enabled, startEngine],
  );

  useEffect(() => {
    // Music completely disabled as requested.
  }, []);

  const value = useMemo(
    () => ({ enabled, setSoundEnabled, toggleSound, playUi }),
    [enabled, playUi, setSoundEnabled, toggleSound],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function EntryGate() {
  const { setSoundEnabled, playUi } = useSound();
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const gateRef = useRef<HTMLDivElement | null>(null);
  const seenBefore = useRef(sessionStorage.getItem("waen-entered") === "yes");

  useEffect(() => {
    const startedAt = performance.now();
    let completed = 0;
    let cancelled = false;

    const finishOne = () => {
      completed += 1;
      if (cancelled) return;
      const next = Math.round((completed / preloadAssets.length) * 100);
      setProgress(next);
      if (completed === preloadAssets.length) {
        const minimum = seenBefore.current ? 180 : 900;
        const elapsed = performance.now() - startedAt;
        window.setTimeout(() => {
          if (cancelled) return;
          if (seenBefore.current) {
            setVisible(false);
          } else {
            setReady(true);
          }
        }, Math.max(0, minimum - elapsed));
      }
    };

    preloadAssets.forEach((asset) => {
      const image = new Image();
      image.onload = finishOne;
      image.onerror = finishOne;
      image.src = asset;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-gated", visible);
    const gate = gateRef.current;
    const siblings = Array.from(
      document.querySelector("#root")?.children ?? [],
    ).filter((element) => element !== gate);

    if (visible) {
      siblings.forEach((element) => {
        element.setAttribute("inert", "");
        element.setAttribute("aria-hidden", "true");
      });
    }

    return () => {
      document.body.classList.remove("is-gated");
      siblings.forEach((element) => {
        element.removeAttribute("inert");
        element.removeAttribute("aria-hidden");
      });
    };
  }, [visible]);

  useEffect(() => {
    if (ready) {
      gateRef.current
        ?.querySelector<HTMLButtonElement>("button:not(:disabled)")
        ?.focus();
    }
  }, [ready]);

  useGSAP(
    () => {
      if (!gateRef.current || seenBefore.current) return;
      const timeline = gsap.timeline();
      timeline
        .fromTo(
          ".entry-point",
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(2)" },
        )
        .fromTo(
          ".entry-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: "waen-flow" },
          0.25,
        )
        .fromTo(
          ".entry-letter",
          { opacity: 0, yPercent: 80, rotateX: -75 },
          {
            opacity: 1,
            yPercent: 0,
            rotateX: 0,
            stagger: 0.09,
            duration: 0.75,
            ease: "waen-snap",
          },
          0.48,
        );
    },
    { scope: gateRef },
  );

  const enter = (withSound: boolean) => {
    setSoundEnabled(withSound);
    if (withSound) playUi("success");
    sessionStorage.setItem("waen-entered", "yes");
    window.setTimeout(() => setVisible(false), 1400);

    if (!gateRef.current) {
      setVisible(false);
      return;
    }

    gsap
      .timeline({ onComplete: () => setVisible(false) })
      .to(".entry-actions, .entry-progress", {
        opacity: 0,
        y: -8,
        duration: 0.22,
      })
      .to(".entry-mark", {
        scale: 1.06,
        letterSpacing: "0.18em",
        duration: 0.45,
        ease: "waen-flow",
      })
      .to(gateRef.current, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.9,
        ease: "waen-flow",
      });
  };

  if (!visible) return null;

  return (
    <div
      className="entry-gate"
      ref={gateRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-title"
    >
      <div className="entry-ambient" aria-hidden="true" />
      <div className="entry-inner">
        <div className="entry-build" aria-hidden="true">
          <span className="entry-point" />
          <span className="entry-line" />
        </div>
        <h1 className="entry-mark" id="entry-title" aria-label="WAEN">
          {"WAEN".split("").map((letter) => (
            <span className="entry-letter" key={letter}>
              {letter}
            </span>
          ))}
        </h1>
        <p className="entry-name">Western Australian Education Network</p>
        <div
          className="entry-progress"
          aria-live="polite"
          aria-label={`Loading experience: ${progress}%`}
        >
          <span>Preparing WAEN</span>
          <span>{String(progress).padStart(3, "0")}%</span>
          <i style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <div className={`entry-actions ${ready ? "is-ready" : ""}`}>
          <button
            type="button"
            onClick={() => enter(false)}
            disabled={!ready}
            data-cursor="ENTER"
          >
            Enter experience
          </button>
        </div>
      </div>
    </div>
  );
}

function SoundToggle() {
  const { enabled, toggleSound, playUi } = useSound();

  return (
    <button
      className="sound-toggle"
      type="button"
      aria-pressed={enabled}
      onClick={() => {
        if (!enabled) {
          toggleSound();
          window.setTimeout(() => playUi("open"), 80);
        } else {
          toggleSound();
        }
      }}
      data-cursor="LISTEN"
    >
      <span className="sound-bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>Sound {enabled ? "on" : "off"}</span>
    </button>
  );
}

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { playUi } = useSound();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (item: any) => {
    if (item.href) {
      if (item.href === "/") {
        return location.pathname === "/";
      }
      if (
        (item.label === "ABOUT" || item.href === "/what-is-waen/") &&
        (location.pathname.startsWith("/what-is-scsa") || location.pathname.startsWith("/scsa"))
      ) {
        return true;
      }
      return location.pathname.startsWith(item.href);
    }
    return false;
  };

  const handleLinkClick = (item: any) => {
    playUi("open");
    setMenuOpen(false);
    if (item.label === "ABOUT" || item.href === "/what-is-waen/") {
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
                    if (!isCurrentlyActive) e.currentTarget.style.color = "#4a2b86";
                  }}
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
            <span
              style={{
                color: "#222222",
                fontSize: "1.25rem",
                fontWeight: 900,
                letterSpacing: "0.01em",
                marginBottom: "2px",
                textTransform: "lowercase",
                textShadow: "0 1px 2px rgba(255,255,255,0.8)",
              }}
            >
              nurturing
            </span>

            <div style={{ display: "flex", alignItems: "baseline" }}>
              <span
                style={{
                  color: "#7e22ce",
                  fontSize: "1.45rem",
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  textShadow: "0 2px 6px rgba(126, 34, 206, 0.2)",
                  lineHeight: 0.9,
                  paddingBottom: "3px",
                }}
              >
                generations
              </span>

              {/* Minimal pulsing dot */}
              <div
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  backgroundColor: "#a855f7",
                  marginLeft: "6px",
                  animation: "softPulse 2.5s ease-in-out infinite",
                }}
              />
            </div>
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

export function FloatingDock() {
  return (
    <nav className="float-dock" aria-label="Quick actions">
      <Link
        to="/what-is-waen/"
        onClick={() => {
          window.dispatchEvent(new CustomEvent("resetAboutHome"));
          if (window.location.hash) {
            window.history.replaceState(null, "", "/what-is-waen/");
          }
          window.scrollTo({ top: 0, behavior: "instant" });
        }}
      >
        What is WAEN
      </Link>
      <Link to="/eoi-form/">EOI</Link>
      <Link to="/contact-us/">Contact</Link>
    </nav>
  );
}

export function LearningLine() {
  const lineRef = useRef<SVGPathElement | null>(null);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useGSAP(
    () => {
      if (!isHome || !lineRef.current) return;
      const media = gsap.matchMedia();
      media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          lineRef.current,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "max",
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          },
        );
      });
      return () => media.revert();
    },
    { dependencies: [isHome, location.pathname], revertOnUpdate: true },
  );

  if (!isHome) {
    return null;
  }

  return (
    <svg
      className="learning-line-fixed"
      viewBox="0 0 100 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="learning-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe6f7" />
          <stop offset="35%" stopColor="#9b72c0" />
          <stop offset="70%" stopColor="#653e8a" />
          <stop offset="100%" stopColor="#3d2460" />
        </linearGradient>
      </defs>
      <path
        className="learning-line-shadow"
        d="M54 -30 C14 70 90 130 48 225 C10 312 88 374 49 472 C12 566 91 635 48 723 C9 808 86 897 43 1030"
      />
      <path
        ref={lineRef}
        className="learning-line-path"
        pathLength="1"
        d="M54 -30 C14 70 90 130 48 225 C10 312 88 374 49 472 C12 566 91 635 48 723 C9 808 86 897 43 1030"
      />
      <circle className="learning-line-seed" cx="54" cy="4" r="3.5" />
    </svg>
  );
}

export function LearningOrb() {
  const orbRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches || !orbRef.current) return;

    const orb = orbRef.current;
    const xTo = gsap.quickTo(orb, "x", { duration: 0.24, ease: "power3.out" });
    const yTo = gsap.quickTo(orb, "y", { duration: 0.24, ease: "power3.out" });
    let previousX = 0;
    let previousY = 0;

    const setState = (target: Element | null) => {
      const interactive = target?.closest(
        "[data-cursor], a, button, input, textarea, select",
      );
      const label =
        interactive?.getAttribute("data-cursor") ??
        (interactive?.matches("input,textarea,select") ? "TYPE" : "OPEN");
      orb.classList.toggle("is-active", Boolean(interactive));
      if (labelRef.current) {
        labelRef.current.textContent = interactive ? label : "";
      }
    };

    const onMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      const velocity = Math.min(
        1.8,
        Math.hypot(event.clientX - previousX, event.clientY - previousY) / 24,
      );
      const angle =
        Math.atan2(event.clientY - previousY, event.clientX - previousX) *
        (180 / Math.PI);
      gsap.to(orb, {
        scaleX: 1 + velocity * 0.35,
        scaleY: 1 - velocity * 0.1,
        rotation: angle,
        duration: 0.18,
        overwrite: true,
      });
      previousX = event.clientX;
      previousY = event.clientY;
      document.documentElement.style.setProperty(
        "--lens-x",
        `${event.clientX}px`,
      );
      document.documentElement.style.setProperty(
        "--lens-y",
        `${event.clientY}px`,
      );
      const lens = (event.target as Element).closest<HTMLElement>(
        "[data-knowledge-lens]",
      );
      if (lens) {
        const lensBounds = lens.getBoundingClientRect();
        lens.style.setProperty(
          "--lens-local-x",
          `${event.clientX - lensBounds.left}px`,
        );
        lens.style.setProperty(
          "--lens-local-y",
          `${event.clientY - lensBounds.top}px`,
        );
      }
      setState(event.target as Element);
    };

    const onDown = () => gsap.to(orb, { scale: 0.72, duration: 0.1 });
    const onUp = () => gsap.to(orb, { scale: 1, duration: 0.28, ease: "back.out(3)" });
    const onLeave = () => orb.classList.add("is-hidden");
    const onEnter = () => orb.classList.remove("is-hidden");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    const settle = window.setInterval(() => {
      gsap.to(orb, {
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        duration: 0.45,
        overwrite: "auto",
      });
    }, 280);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      window.clearInterval(settle);
    };
  }, []);

  return (
    <div className="learning-orb" ref={orbRef} aria-hidden="true">
      <span ref={labelRef} />
    </div>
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
