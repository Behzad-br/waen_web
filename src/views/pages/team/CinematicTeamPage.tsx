import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import zahoorImg from "../../../assets/team/zahoor-elahi.webp";
import saleemImg from "../../../assets/team/saleem-shaheen.webp";
import gulsanaImg from "../../../assets/team/gulsana-mansha.webp";
import hiraImg from "../../../assets/team/hira-zulfiqar.webp";
import "./CinematicTeamPage.css";

/* ══════════════════════════════════════════════════════════════
   WAEN CINEMATIC SCROLL TEAM PAGE
   Direct 1:1 Implementation of WAEN_Exact_Brand_Scroll_Standalone
   - Native 60fps Scrub Engine (Sticky + RAF + Ease Math)
   - 190vh Hero Scrub with 3D Avatar Separation & Transition Quote
   - 178vh Pinned Person Sections with 3D Parallax & Clip Circle
   - 140vh Pinned Closing Commitment Section
   ══════════════════════════════════════════════════════════════ */

export default function CinematicTeamPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
    const ease = (a: number, b: number, x: number) => {
      const t = clamp((x - a) / (b - a));
      return t * t * (3 - 2 * t);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const progress = progressRef.current;
    const hero = root.querySelector<HTMLElement>("#hero");
    const heroCopy = root.querySelector<HTMLElement>(".hero-copy");
    const heroPeople = root.querySelector<HTMLElement>(".hero-people");
    const heroTransition = root.querySelector<HTMLElement>(".hero-transition");
    const people = Array.from(root.querySelectorAll<HTMLElement>(".person-section"));
    const closing = root.querySelector<HTMLElement>(".closing");
    const closingInner = root.querySelector<HTMLElement>(".closing-inner");

    let height = window.innerHeight;
    let mobile = window.innerWidth <= 800;
    let ticking = false;

    const getProgress = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - height));
    };

    const isNear = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return r.bottom > -height * 0.2 && r.top < height * 1.2;
    };

    function update() {
      ticking = false;
      const y = window.scrollY || 0;
      const max = document.documentElement.scrollHeight - height;

      if (progress) {
        progress.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
      }

      if (reduce.matches) return;

      // ── HERO SCROLL SCRUB (190vh) ──
      if (hero && isNear(hero) && heroCopy && heroPeople) {
        const p = getProgress(hero);
        const leave = ease(0.14, 0.61, p);
        const reveal = ease(0.48, 0.85, p);

        heroCopy.style.opacity = (1 - leave).toFixed(3);
        heroCopy.style.transform = `translate3d(0, ${(-78 * leave).toFixed(1)}px, 0) scale(${(1 - 0.035 * leave).toFixed(3)})`;
        heroPeople.style.opacity = (1 - ease(0.32, 0.8, p)).toFixed(3);

        if (mobile) {
          heroPeople.style.transform = `translate3d(${(13 * p).toFixed(1)}px, ${(-12 * p).toFixed(1)}px, 0) scale(${(1 - 0.1 * p).toFixed(3)})`;
        } else {
          heroPeople.style.transform = `translate3d(${(18 * p).toFixed(1)}px, calc(-40% + ${(-24 * p).toFixed(1)}px), 0) rotate(${(7 * p).toFixed(2)}deg) scale(${(1 - 0.08 * p).toFixed(3)})`;
        }

        const portraits = heroPeople.querySelectorAll<HTMLElement>(".hero-person");
        portraits.forEach((el, i) => {
          el.style.transform = `translate3d(${((i % 2 ? -1 : 1) * 24 * p).toFixed(1)}px, ${((i % 2 ? 1 : -1) * 22 * p).toFixed(1)}px, 0)`;
        });

        if (heroTransition) {
          heroTransition.style.opacity = reveal.toFixed(3);
          heroTransition.style.transform = `translateY(${((1 - reveal) * 42).toFixed(1)}px)`;
        }
      }

      // ── PERSON STICKY SCRUB (178vh each) ──
      people.forEach((el) => {
        if (!isNear(el)) return;
        const rect = el.getBoundingClientRect();
        const p = mobile
          ? clamp((height - rect.top) / (height + rect.height * 0.35))
          : getProgress(el);

        const portrait = el.querySelector<HTMLElement>(".person-portrait-wrap");
        const avatar = el.querySelector<HTMLElement>(".person-avatar");
        const img = el.querySelector<HTMLElement>(".person-avatar img");
        const copy = el.querySelector<HTMLElement>(".person-copy");
        const track = el.querySelector<HTMLElement>(".person-trace span");

        const enter = ease(0, 0.28, p);
        const appear = 0.78 + 0.22 * enter;

        if (portrait && copy) {
          if (!mobile) {
            portrait.style.transform = `translate3d(0, ${((0.5 - p) * 52).toFixed(1)}px, 0) rotate(${((0.5 - p) * 3).toFixed(1)}deg)`;
            copy.style.opacity = appear.toFixed(3);
            copy.style.transform = `translate3d(0, ${((1 - enter) * 24 - (p - 0.5) * 8).toFixed(1)}px, 0)`;
          } else {
            portrait.style.transform = `translate3d(0, ${((0.5 - p) * 17).toFixed(1)}px, 0)`;
            copy.style.opacity = "1";
            copy.style.transform = "none";
          }
        }

        if (avatar) {
          avatar.style.clipPath = `circle(${(44 + 3 * enter).toFixed(2)}% at 50% 50%)`;
        }
        if (img) {
          img.style.transform = `scale(${(1.1 - 0.07 * enter + 0.028 * p).toFixed(3)})`;
        }
        if (track) {
          track.style.transform = `scaleX(${p.toFixed(4)})`;
        }
      });

      // ── CLOSING SCRUB (140vh) ──
      if (closing && closingInner && isNear(closing)) {
        const p = getProgress(closing);
        closingInner.style.opacity = (0.8 + 0.2 * ease(0, 0.5, p)).toFixed(3);
        closingInner.style.transform = `translate3d(0, ${((0.5 - p) * 28).toFixed(1)}px, 0)`;
      }
    }

    function schedule() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", schedule, { passive: true });
    const handleResize = () => {
      height = window.innerHeight;
      mobile = window.innerWidth <= 800;
      schedule();
    };
    window.addEventListener("resize", handleResize, { passive: true });

    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="ct-cinematic-body" ref={rootRef} id="top">
      {/* ── Top Scroll Progress ── */}
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} id="progressFill"></span>
      </div>

      <main id="top-content">
        {/* ── 1. HERO PINNED SCROLL SECTION (190vh) ── */}
        <section className="hero-scroll" id="hero" aria-labelledby="heroTitle">
          <div className="hero-sticky">
            <div className="ambient-orb" aria-hidden="true"></div>
            <div className="ambient-gold" aria-hidden="true"></div>

            <div className="hero-inner">
              <div className="hero-copy">
                <h1 id="heroTitle">
                  <span>THE PEOPLE</span>
                  <span>
                    BEHIND <span className="gradient-word">WAEN</span>
                  </span>
                </h1>
                <p className="hero-tagline">
                  LEADERSHIP. ACADEMIC EXPERTISE. SHARED PURPOSE.
                </p>
                <p className="hero-description">
                  Meet the team connecting schools in Pakistan with Western Australian Curriculum through strategic leadership, institutional partnerships and academic support.
                </p>
              </div>

              <div
                className="hero-people"
                aria-label="Illustrative avatars of the four WAEN team profiles"
              >
                <div className="hero-orbit-line" aria-hidden="true"></div>
                <div className="hero-person hero-person-1" aria-hidden="true">
                  <img
                    src={zahoorImg}
                    alt="Zahoor Elahi"
                    loading="eager"
                    width="627"
                    height="627"
                  />
                </div>
                <div className="hero-person hero-person-2" aria-hidden="true">
                  <img
                    src={saleemImg}
                    alt="Saleem Shaheen"
                    loading="eager"
                    width="627"
                    height="627"
                  />
                </div>
                <div className="hero-person hero-person-3" aria-hidden="true">
                  <img
                    src={gulsanaImg}
                    alt="Gulsana Mansha"
                    loading="eager"
                    width="627"
                    height="627"
                  />
                </div>
                <div className="hero-person hero-person-4" aria-hidden="true">
                  <img
                    src={hiraImg}
                    alt="Hira Zulfiqar"
                    loading="eager"
                    width="627"
                    height="627"
                  />
                </div>
              </div>
            </div>

            <div className="hero-transition" id="executive" aria-label="Executive Leadership">
              <div className="hero-transition-inner">
                <h2>
                  Executive <em>Leadership</em>
                </h2>
              </div>
            </div>

            <span className="hero-scroll-label">SCROLL TO MEET THE TEAM</span>
            <span className="hero-hairline" aria-hidden="true"></span>
            <span className="hero-indicator" aria-hidden="true">
              <i></i>
            </span>
          </div>
        </section>

        {/* ── PERSON 1: ZAHOOR ELAHI (178vh) ── */}
        <section className="person-section" id="zahoor" aria-labelledby="name-zahoor">
          <div className="person-sticky">
            <div className="person-container">
              <div className="person-portrait-column">
                <div className="person-portrait-wrap">
                  <span className="portrait-ring" aria-hidden="true"></span>
                  <span className="portrait-arc" aria-hidden="true"></span>
                  <div className="person-avatar">
                    <img
                      src={zahoorImg}
                      alt="Zahoor Elahi"
                      loading="lazy"
                      width="627"
                      height="627"
                    />
                  </div>
                  <span className="portrait-accent" aria-hidden="true"></span>
                </div>
              </div>
              <div className="person-copy">
                <h3 id="name-zahoor">Zahoor Elahi</h3>
                <p className="person-role">Chief Executive Officer</p>
                <p className="person-specialty">
                  Strategic Leadership &amp; International Relations
                </p>
                <div className="person-bio-card">
                  <p className="person-bio">
                    Leads WAEN Pakistan’s strategic direction, international engagement and institutional partnerships, advancing access to the Western Australian Curriculum and supporting its development within Pakistan.
                  </p>
                </div>
              </div>
            </div>
            <div className="person-trace" aria-hidden="true">
              <span></span>
            </div>
          </div>
        </section>

        {/* ── PERSON 2: SALEEM SHAHEEN (REVERSE 178vh) ── */}
        <section
          className="person-section person-reverse"
          id="saleem"
          aria-labelledby="name-saleem"
        >
          <div className="person-sticky">
            <div className="person-container">
              <div className="person-portrait-column">
                <div className="person-portrait-wrap">
                  <span className="portrait-ring" aria-hidden="true"></span>
                  <span className="portrait-arc" aria-hidden="true"></span>
                  <div className="person-avatar">
                    <img
                      src={saleemImg}
                      alt="Saleem Shaheen"
                      loading="lazy"
                      width="627"
                      height="627"
                    />
                  </div>
                  <span className="portrait-accent" aria-hidden="true"></span>
                </div>
              </div>
              <div className="person-copy">
                <h3 id="name-saleem">Saleem Shaheen</h3>
                <p className="person-role">Managing Director</p>
                <p className="person-specialty">
                  Operations &amp; Institutional Development
                </p>
                <div className="person-bio-card">
                  <p className="person-bio">
                    Oversees organisational management, operational coordination and institutional development, supporting WAEN’s engagement with schools and the effective execution of its strategic objectives.
                  </p>
                </div>
              </div>
            </div>
            <div className="person-trace" aria-hidden="true">
              <span></span>
            </div>
          </div>
        </section>

        {/* ── 3. GROUP INTRO: ACADEMIC LEADERSHIP ── */}
        <section
          className="group-intro academic"
          id="academic"
          aria-labelledby="academicTitle"
        >
          <div className="group-intro-inner">
            <h2 id="academicTitle">
              Academic Leadership <em>&amp; Support</em>
            </h2>
          </div>
        </section>

        {/* ── PERSON 3: GULSANA MANSHA (178vh) ── */}
        <section className="person-section" id="gulsana" aria-labelledby="name-gulsana">
          <div className="person-sticky">
            <div className="person-container">
              <div className="person-portrait-column">
                <div className="person-portrait-wrap">
                  <span className="portrait-ring" aria-hidden="true"></span>
                  <span className="portrait-arc" aria-hidden="true"></span>
                  <div className="person-avatar">
                    <img
                      src={gulsanaImg}
                      alt="Gulsana Mansha"
                      loading="lazy"
                      width="627"
                      height="627"
                    />
                  </div>
                  <span className="portrait-accent" aria-hidden="true"></span>
                </div>
              </div>
              <div className="person-copy">
                <h3 id="name-gulsana">Gulsana Mansha</h3>
                <p className="person-role">Head of Academics</p>
                <p className="person-specialty">
                  Academic Leadership &amp; School Readiness
                </p>
                <div className="person-bio-card">
                  <p className="person-bio">
                    Leads academic coordination, school readiness initiatives and educational support, helping participating schools prepare for the implementation of Western Australian curriculum programmes.
                  </p>
                </div>
              </div>
            </div>
            <div className="person-trace" aria-hidden="true">
              <span></span>
            </div>
          </div>
        </section>

        {/* ── PERSON 4: HIRA ZULFIQAR (REVERSE 178vh) ── */}
        <section className="person-section person-reverse" id="hira" aria-labelledby="name-hira">
          <div className="person-sticky">
            <div className="person-container">
              <div className="person-portrait-column">
                <div className="person-portrait-wrap">
                  <span className="portrait-ring" aria-hidden="true"></span>
                  <span className="portrait-arc" aria-hidden="true"></span>
                  <div className="person-avatar">
                    <img
                      src={hiraImg}
                      alt="Hira Zulfiqar"
                      loading="lazy"
                      width="627"
                      height="627"
                    />
                  </div>
                  <span className="portrait-accent" aria-hidden="true"></span>
                </div>
              </div>
              <div className="person-copy">
                <h3 id="name-hira">Hira Zulfiqar</h3>
                <p className="person-role">Academic Associate</p>
                <p className="person-specialty">
                  Academic Research &amp; Programme Coordination
                </p>
                <div className="person-bio-card">
                  <p className="person-bio">
                    Supports academic research, curriculum resource coordination and school readiness activities, contributing to WAEN’s academic engagement and implementation-support initiatives.
                  </p>
                </div>
              </div>
            </div>
            <div className="person-trace" aria-hidden="true">
              <span></span>
            </div>
          </div>
        </section>

        {/* ── 4. CLOSING COMMITMENT SECTION (140vh) ── */}
        <section className="closing" id="commitment" aria-labelledby="commitTitle">
          <div className="closing-sticky">
            <div className="closing-inner">
              <h2 id="commitTitle">
                <span>ONE TEAM.</span>
                <span className="closing-highlight">ONE COMMITMENT.</span>
              </h2>
              <p>
                Supporting schools in Pakistan through institutional leadership, academic coordination and meaningful engagement with Western Australian Curriculum.
              </p>
              <div className="closing-cta-wrap">
                <Link to="/contact-us/" className="closing-cta-btn">
                  <span>Contact Us Now</span>
                  <svg
                    className="closing-cta-arrow"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
