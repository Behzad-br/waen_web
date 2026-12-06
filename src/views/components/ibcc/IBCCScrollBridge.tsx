import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./IBCCScrollBridge.css";

interface IBCCScrollBridgeProps {
  ctaUrl?: string;
}

export default function IBCCScrollBridge({
  ctaUrl = "/pathways",
}: IBCCScrollBridgeProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bridgeRef = useRef<SVGSVGElement>(null);
  const runnerRef = useRef<SVGCircleElement>(null);
  const haloRef = useRef<SVGCircleElement>(null);
  const cardSscRef = useRef<HTMLElement>(null);
  const cardHsscRef = useRef<HTMLElement>(null);
  const bottomRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const bridge = bridgeRef.current;
    const runner = runnerRef.current;
    const halo = haloRef.current;
    if (!section || !stage || !bridge || !runner || !halo) return;

    const pathSelectors = [
      ".bridge-arc",
      ".bridge-edge",
      ".bridge-rail",
      ".bridge-rail-highlight",
    ];
    const paths = pathSelectors
      .map((s) => bridge.querySelector(s) as SVGPathElement | null)
      .filter((p): p is SVGPathElement => p !== null);

    const spindles = [
      ...bridge.querySelectorAll<SVGLineElement>(".bridge-spindles line"),
    ];
    const trace = bridge.querySelector(".bridge-arc") as SVGPathElement | null;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const mobile = window.matchMedia("(max-width: 620px)");

    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    const ease = (n: number) => {
      const t = clamp(n);
      return t * t * (3 - 2 * t);
    };
    const range = (value: number, start: number, end: number) =>
      ease((value - start) / (end - start));

    let frame = 0;
    const lengths = paths.map((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      return length;
    });

    function showComplete() {
      if (!stage || !runner || !halo) return;
      stage.style.setProperty("--headerY", "0px");
      stage.style.setProperty("--bridgeOpacity", "1");
      stage.style.setProperty("--bridgeY", "0px");
      stage.style.setProperty("--flagOpacity", "1");
      stage.style.setProperty("--flagY", "0px");
      stage.style.setProperty("--flagScale", "1");
      stage.style.setProperty("--card1Opacity", "1");
      stage.style.setProperty("--card2Opacity", "1");
      stage.style.setProperty("--card1Y", "0px");
      stage.style.setProperty("--card2Y", "0px");
      stage.style.setProperty("--card1Scale", "1");
      stage.style.setProperty("--card2Scale", "1");
      stage.style.setProperty("--bottomOpacity", "1");
      stage.style.setProperty("--bottomY", "0px");
      stage.style.setProperty("--cueOpacity", "0");
      paths.forEach((path) => (path.style.strokeDashoffset = "0"));
      spindles.forEach((line) => {
        line.style.opacity = "1";
      });
      runner.setAttribute("opacity", "0");
      halo.setAttribute("opacity", "0");
    }

    function update() {
      frame = 0;
      if (!section || !stage || !runner || !halo) return;
      if (reducedMotion.matches) {
        showComplete();
        return;
      }

      if (mobile.matches) {
        const total = Math.max(1, section.offsetHeight - window.innerHeight);
        const p = clamp(-section.getBoundingClientRect().top / total);
        const headerShift = range(p, 0.08, 0.28);
        const bridgeReveal = range(p, 0.10, 0.35);
        const flags = range(p, 0.16, 0.42);
        const arch = range(p, 0.24, 0.68);
        stage.style.setProperty("--headerY", `${-8 * headerShift}px`);
        stage.style.setProperty("--bridgeOpacity", String(bridgeReveal));
        stage.style.setProperty("--bridgeY", `${20 * (1 - bridgeReveal)}px`);
        stage.style.setProperty("--flagOpacity", String(flags));
        stage.style.setProperty("--flagY", `${25 * (1 - flags)}px`);
        stage.style.setProperty("--flagScale", String(0.88 + 0.12 * flags));
        paths.forEach(
          (path, i) =>
            (path.style.strokeDashoffset = String(
              lengths[i] * (1 - range(arch, i * 0.04, 0.86 + i * 0.04))
            ))
        );
        spindles.forEach((line, i) => {
          line.style.opacity = String(
            range(
              arch,
              0.25 + (i / spindles.length) * 0.38,
              0.48 + (i / spindles.length) * 0.38
            )
          );
        });

        if (trace && lengths[0]) {
          const point = trace.getPointAtLength(lengths[0] * arch);
          runner.setAttribute("cx", String(point.x));
          runner.setAttribute("cy", String(point.y));
          halo.setAttribute("cx", String(point.x));
          halo.setAttribute("cy", String(point.y));
          const visible = arch > 0.04 && arch < 0.98 ? 0.95 : 0;
          runner.setAttribute("opacity", String(visible));
          halo.setAttribute("opacity", String(visible * 0.55));
        }

        const c1 = cardSscRef.current;
        const c2 = cardHsscRef.current;
        const foot = bottomRef.current;
        if (c1 && p > 0.52 && c1.getBoundingClientRect().top < window.innerHeight * 0.82) {
          c1.classList.add("mobile-visible");
        }
        if (c2 && p > 0.72 && c2.getBoundingClientRect().top < window.innerHeight * 0.78) {
          c2.classList.add("mobile-visible");
        }
        if (foot && foot.getBoundingClientRect().top < window.innerHeight * 0.84) {
          foot.classList.add("mobile-visible");
        }
        return;
      }

      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = clamp(-section.getBoundingClientRect().top / total);

      // ── CHOREOGRAPHED SCROLL PHASES (Matching user request: First Header+Card, Then scroll reveals bridge & pathways) ──
      // Phase 1 (0.00 -> 0.16): Header & Intro Card are prominently showcased front and center
      // Phase 2 (0.16 -> 0.40): Header gently docks; Bridge showcase & floating flags glide into view
      // Phase 3 (0.30 -> 0.66): Bridge arch draws from Australia to Pakistan; Runner beacon sweeps
      // Phase 4 (0.60 -> 0.86): Pathway cards (SSC & HSSC) reveal into position
      // Phase 5 (0.82 -> 0.98): Bottom official verification note & CTA button appear

      const headerShift = range(progress, 0.14, 0.36);
      const bridgeReveal = range(progress, 0.16, 0.40);
      const flags = range(progress, 0.22, 0.46);
      const arch = range(progress, 0.30, 0.66);
      const spindlesProgress = range(progress, 0.42, 0.68);
      const card1 = range(progress, 0.62, 0.78);
      const card2 = range(progress, 0.70, 0.86);
      const bottom = range(progress, 0.82, 0.98);

      stage.style.setProperty("--headerY", `${-12 * headerShift}px`);
      stage.style.setProperty("--bridgeOpacity", String(bridgeReveal));
      stage.style.setProperty("--bridgeY", `${32 * (1 - bridgeReveal)}px`);
      stage.style.setProperty("--flagOpacity", String(flags));
      stage.style.setProperty("--flagY", `${38 * (1 - flags)}px`);
      stage.style.setProperty("--flagScale", String(0.84 + 0.16 * flags));
      stage.style.setProperty("--card1Opacity", String(card1));
      stage.style.setProperty("--card1Y", `${50 * (1 - card1)}px`);
      stage.style.setProperty("--card1Scale", String(0.95 + 0.05 * card1));
      stage.style.setProperty("--card2Opacity", String(card2));
      stage.style.setProperty("--card2Y", `${50 * (1 - card2)}px`);
      stage.style.setProperty("--card2Scale", String(0.95 + 0.05 * card2));
      stage.style.setProperty("--bottomOpacity", String(bottom));
      stage.style.setProperty("--bottomY", `${14 * (1 - bottom)}px`);
      stage.style.setProperty("--cueOpacity", String(1 - range(progress, 0.02, 0.26)));

      paths.forEach(
        (path, i) =>
          (path.style.strokeDashoffset = String(
            lengths[i] * (1 - range(arch, i * 0.04, 0.86 + i * 0.04))
          ))
      );
      spindles.forEach((line, i) => {
        line.style.opacity = String(
          range(
            spindlesProgress,
            (i / spindles.length) * 0.65,
            0.38 + (i / spindles.length) * 0.65
          )
        );
      });

      if (trace && lengths[0]) {
        const point = trace.getPointAtLength(lengths[0] * arch);
        runner.setAttribute("cx", String(point.x));
        runner.setAttribute("cy", String(point.y));
        halo.setAttribute("cx", String(point.x));
        halo.setAttribute("cy", String(point.y));
        const visible = arch > 0.03 && arch < 0.98 ? 0.95 : 0;
        runner.setAttribute("opacity", String(visible));
        halo.setAttribute("opacity", String(visible * 0.55));
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    stage.classList.add("js-ibcc");
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMotion.addEventListener?.("change", schedule);
    mobile.addEventListener?.("change", schedule);

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              stage.classList.add("mobile-active");
              observer?.disconnect();
            }
          });
        },
        { threshold: 0.12 }
      );
      observer.observe(section);
    } else {
      stage.classList.add("mobile-active");
    }

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener?.("change", schedule);
      mobile.removeEventListener?.("change", schedule);
      if (observer) observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isMobile = window.matchMedia("(max-width: 620px)").matches;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isMobile && !isReduced && sectionRef.current) {
      e.preventDefault();
      const dest =
        sectionRef.current.getBoundingClientRect().top +
        window.scrollY +
        Math.max(0, sectionRef.current.offsetHeight - window.innerHeight) * 0.96;
      window.scrollTo({ top: dest, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="ibcc-scroll-section"
      id="ibcc-equivalence"
      aria-labelledby="ibcc-title"
    >
      <div ref={stageRef} className="ibcc-sticky-stage" id="ibcc-stage">
        {/* Subtle Purple Dot Matrix Background & Ambient Backlight Glows */}
        <div className="ibcc-dot-bg pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="pointer-events-none absolute left-1/2 top-[40%] -z-10 h-[750px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2e7ff]/75 blur-[150px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-48 top-[20%] -z-10 h-[600px] w-[600px] rounded-full bg-[#ede0ff]/55 blur-[140px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-48 top-[40%] -z-10 h-[600px] w-[600px] rounded-full bg-[#ede0ff]/55 blur-[140px]" aria-hidden="true" />

        <div className="glow glow-left" aria-hidden="true" />
        <div className="glow glow-right" aria-hidden="true" />

        <div className="ibcc-inner">
          <header className="ibcc-heading">
            <h2 id="ibcc-title" className="waen-shine-title-wrap ibcc-title-custom">
              <span className="waen-shine-blk ibcc-title-dark mr-2 sm:mr-3">
                International Education.
              </span>
              <span className="waen-shine-pur ibcc-title-purple">
                Recognised in Pakistan.
              </span>
            </h2>

            {/* SCSA/IBCC Intro Box: Luxurious Frosted Glassmorphism Card matching WAENSection */}
            <div className="waen-glass-intro-card ibcc-intro-card-wrap relative mx-auto mt-2 sm:mt-2.5 max-w-[960px] rounded-2xl p-[1px] transition-all duration-300 w-full">
              {/* Ambient subtle backlight glow */}
              <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#8b5cf6]/25 via-[#c084fc]/20 to-[#8b5cf6]/25 blur-xl opacity-80" />

              {/* Frosted Glass Container */}
              <div
                className="relative rounded-2xl px-5 py-2.5 sm:px-7 sm:py-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.36) 100%)',
                  backdropFilter: 'blur(26px) saturate(190%)',
                  WebkitBackdropFilter: 'blur(26px) saturate(190%)',
                  border: '1.5px solid rgba(255, 255, 255, 0.88)',
                  boxShadow:
                    '0 20px 40px -12px rgba(117, 65, 207, 0.2), 0 6px 18px -6px rgba(0, 0, 0, 0.04), inset 0 2px 3px rgba(255, 255, 255, 0.95), inset 0 -1.5px 2px rgba(138, 92, 246, 0.12)',
                }}
              >
                <p className="text-[12px] sm:text-[13px] lg:text-[13.5px] font-semibold leading-[1.55] text-[#24133f] text-center tracking-[-0.01em] m-0">
                  The Western Australian Curriculum offers pathways to SSC and HSSC
                  equivalence through IBCC, subject to prescribed requirements.
                </p>
              </div>
            </div>
          </header>

          <div
            className="bridge-showcase"
            role="group"
            aria-label="Scroll-revealed academic bridge connecting the flags of Australia and Pakistan"
          >
            <div className="bridge-aura" aria-hidden="true" />

            {/* ── Left Flag: Australia ── */}
            <div
              className="flag-station australia"
              id="flag-au"
              role="img"
              aria-label="Flag of Australia"
            >
              <div className="flag-floating-wrap flag-float-au">
                <div className="flag-frame">
                  <div className="flag-cloth flag-waving-au">
                    <svg
                      viewBox="0 0 120 78"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <rect width="120" height="78" fill="#012169" />
                      <svg width="57" height="39" viewBox="0 0 60 40">
                        <rect width="60" height="40" fill="#012169" />
                        <path
                          d="M0 0 60 40 M60 0 0 40"
                          stroke="#fff"
                          strokeWidth="9"
                        />
                        <path
                          d="M0 0 60 40 M60 0 0 40"
                          stroke="#C8102E"
                          strokeWidth="3.6"
                        />
                        <path d="M30 0V40 M0 20H60" stroke="#fff" strokeWidth="13" />
                        <path
                          d="M30 0V40 M0 20H60"
                          stroke="#C8102E"
                          strokeWidth="6"
                        />
                      </svg>
                      <polygon
                        points="80.00,10.00 81.49,14.90 86.25,13.01 83.35,17.23 87.80,19.78 82.69,20.14 83.47,25.21 80.00,21.44 76.53,25.21 77.31,20.14 72.20,19.78 76.65,17.23 73.75,13.01 78.51,14.90"
                        fill="#fff"
                      />
                      <polygon
                        points="58.00,40.00 58.93,43.06 61.91,41.88 60.10,44.52 62.87,46.11 59.68,46.34 60.17,49.50 58.00,47.15 55.83,49.50 56.32,46.34 53.13,46.11 55.90,44.52 54.09,41.88 57.07,43.06"
                        fill="#fff"
                      />
                      <polygon
                        points="92.00,43.00 93.12,46.68 96.69,45.26 94.52,48.43 97.85,50.34 94.02,50.61 94.60,54.41 92.00,51.58 89.40,54.41 89.98,50.61 86.15,50.34 89.48,48.43 87.31,45.26 90.88,46.68"
                        fill="#fff"
                      />
                      <polygon
                        points="69.00,61.00 69.93,64.06 72.91,62.88 71.10,65.52 73.87,67.11 70.68,67.34 71.17,70.50 69.00,68.15 66.83,70.50 67.32,67.34 64.13,67.11 66.90,65.52 65.09,62.88 68.07,64.06"
                        fill="#fff"
                      />
                      <polygon
                        points="106.00,59.00 106.93,62.06 109.91,60.88 108.10,63.52 110.87,65.11 107.68,65.34 108.17,68.50 106.00,66.15 103.83,68.50 104.32,65.34 101.13,65.11 103.90,63.52 102.09,60.88 105.07,62.06"
                        fill="#fff"
                      />
                      <polygon
                        points="31.00,58.00 32.49,62.90 37.25,61.01 34.35,65.23 38.80,67.78 33.69,68.14 34.47,73.21 31.00,69.44 27.53,73.21 28.31,68.14 23.20,67.78 27.65,65.23 24.75,61.01 29.51,62.90"
                        fill="#fff"
                      />
                    </svg>
                    <div className="flag-sheen-wave" aria-hidden="true" />
                    <div className="flag-cloth-ripple" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <div className="flag-plinth flag-plinth-au" />
            </div>

            {/* ── Architectural SVG Bridge ── */}
            <svg
              ref={bridgeRef}
              className="bridge-illustration"
              id="ibcc-bridge"
              viewBox="0 0 1080 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="bridgeFloor"
                  x1="148"
                  y1="151"
                  x2="929"
                  y2="151"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#DFBE7A" />
                  <stop offset=".24" stopColor="#BA7DDA" />
                  <stop offset=".62" stopColor="#8735B2" />
                  <stop offset="1" stopColor="#DFBE7A" />
                </linearGradient>
                <linearGradient
                  id="bridgeArch"
                  x1="150"
                  y1="240"
                  x2="930"
                  y2="240"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#E4C789" />
                  <stop offset=".48" stopColor="#9D6CC0" />
                  <stop offset="1" stopColor="#E4C789" />
                </linearGradient>
                <linearGradient
                  id="bridgeRailing"
                  x1="155"
                  y1="145"
                  x2="930"
                  y2="145"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#DFBE7A" />
                  <stop offset=".48" stopColor="#9333EA" />
                  <stop offset="1" stopColor="#DFBE7A" />
                </linearGradient>
                <filter
                  id="bridgeGlow"
                  x="-30%"
                  y="-50%"
                  width="160%"
                  height="200%"
                >
                  <feGaussianBlur stdDeviation="5" />
                </filter>
              </defs>

              <path
                d="M 105 256 Q 540 286 975 256"
                stroke="#CBAFDD"
                strokeWidth="2"
                strokeDasharray="4 9"
                opacity=".6"
              />
              <ellipse
                cx="540"
                cy="257"
                rx="335"
                ry="17"
                fill="#C084FC"
                opacity=".08"
              />

              <g id="bridge-structure" className="bridge-structure">
                <path
                  className="bridge-arc-shadow"
                  d="M155 241 Q540 -29 925 241"
                  stroke="#A467C7"
                  strokeWidth="30"
                  opacity=".14"
                  filter="url(#bridgeGlow)"
                />
                <path
                  className="bridge-arc"
                  d="M155 240 Q540 -30 925 240"
                  stroke="url(#bridgeFloor)"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
                <path
                  className="bridge-edge"
                  d="M155 232 Q540 -38 925 232"
                  stroke="#F6E2BD"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                <g
                  className="bridge-spindles"
                  stroke="#A978C6"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity=".94"
                >
                  <line x1="198" y1="175.90" x2="198" y2="209.70" />
                  <line x1="227" y1="160.03" x2="227" y2="192.49" />
                  <line x1="256" y1="145.56" x2="256" y2="176.80" />
                  <line x1="285" y1="132.48" x2="285" y2="162.61" />
                  <line x1="314" y1="120.79" x2="314" y2="149.94" />
                  <line x1="343" y1="110.50" x2="343" y2="138.78" />
                  <line x1="372" y1="101.60" x2="372" y2="129.14" />
                  <line x1="401" y1="94.10" x2="401" y2="121.00" />
                  <line x1="430" y1="87.99" x2="430" y2="114.38" />
                  <line x1="459" y1="83.28" x2="459" y2="109.27" />
                  <line x1="488" y1="79.96" x2="488" y2="105.67" />
                  <line x1="517" y1="78.04" x2="517" y2="103.58" />
                  <line x1="546" y1="77.51" x2="546" y2="103.01" />
                  <line x1="575" y1="78.38" x2="575" y2="103.95" />
                  <line x1="604" y1="80.64" x2="604" y2="106.40" />
                  <line x1="633" y1="84.29" x2="633" y2="110.36" />
                  <line x1="662" y1="89.34" x2="662" y2="115.84" />
                  <line x1="691" y1="95.78" x2="691" y2="122.83" />
                  <line x1="720" y1="103.62" x2="720" y2="131.33" />
                  <line x1="749" y1="112.86" x2="749" y2="141.34" />
                  <line x1="778" y1="123.48" x2="778" y2="152.86" />
                  <line x1="807" y1="135.51" x2="807" y2="165.90" />
                  <line x1="836" y1="148.92" x2="836" y2="180.45" />
                  <line x1="865" y1="163.74" x2="865" y2="196.51" />
                  <line x1="894" y1="179.94" x2="894" y2="214.08" />
                </g>

                <path
                  className="bridge-rail"
                  d="M155 202 Q540 -47 925 202"
                  stroke="url(#bridgeRailing)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  className="bridge-rail-highlight"
                  d="M155 196 Q540 -53 925 196"
                  stroke="#F4E3FF"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <path
                  d="M155 203V249 M925 203V249"
                  stroke="#DFBE7A"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <circle cx="155" cy="201" r="9" fill="#FBE7BB" />
                <circle cx="925" cy="201" r="9" fill="#FBE7BB" />
              </g>

              {/* Traveling Runner Beacon along the Arch */}
              <circle
                ref={haloRef}
                id="bridge-runner-halo"
                cx="155"
                cy="239"
                r="15"
                fill="#DFBE7A"
                opacity="0"
                filter="url(#bridgeGlow)"
              />
              <circle
                ref={runnerRef}
                id="bridge-runner"
                cx="155"
                cy="239"
                r="4"
                fill="#FFF"
                opacity="0"
                stroke="#DFBE7A"
                strokeWidth="3"
              />
            </svg>

            {/* ── Right Flag: Pakistan ── */}
            <div
              className="flag-station pakistan"
              id="flag-pk"
              role="img"
              aria-label="Flag of Pakistan"
            >
              <div className="flag-floating-wrap flag-float-pk">
                <div className="flag-frame">
                  <div className="flag-cloth flag-waving-pk">
                    <svg
                      viewBox="0 0 120 78"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <rect width="120" height="78" fill="#01411C" />
                      <rect width="30" height="78" fill="#FFFFFF" />
                      <circle cx="82" cy="38" r="25" fill="#FFFFFF" />
                      <circle cx="92" cy="30" r="22" fill="#01411C" />
                      <polygon
                        points="86.72,7.87 92.07,13.39 99.31,10.80 95.71,17.59 100.42,23.68 92.84,22.36 88.51,28.71 87.43,21.10 80.04,18.94 86.95,15.56"
                        fill="#FFFFFF"
                      />
                    </svg>
                    <div className="flag-sheen-wave" aria-hidden="true" />
                    <div className="flag-cloth-ripple" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <div className="flag-plinth flag-plinth-pk" />
            </div>
          </div>

          {/* ── Two Equivalence Pathway Cards ── */}
          <div className="ibcc-cards" id="ibcc-pathways">
            <article
              ref={cardSscRef}
              className="ibcc-card card-ssc"
              id="card-ssc"
              tabIndex={-1}
            >
              <p className="card-eyebrow">YEAR 10</p>
              <strong className="card-big">SSC</strong>
              <p className="card-subtitle">Science Group</p>
              <p className="card-body">
                For eligible students completing the prescribed SCSA Year 10
                programme.
              </p>
            </article>

            <article
              ref={cardHsscRef}
              className="ibcc-card card-hssc"
              id="card-hssc"
              tabIndex={-1}
            >
              <p className="card-eyebrow">YEARS 11–12 · WACE</p>
              <strong className="card-big">HSSC</strong>
              <p className="card-subtitle">Relevant Academic Group</p>
              <p className="card-body">
                Based on prescribed WACE subjects and assessment requirements.
              </p>
            </article>
          </div>

          {/* ── Footer Disclaimer & Action CTA ── */}
          <footer ref={bottomRef} className="ibcc-bottom" id="ibcc-bottom">
            <p className="ibcc-disclaimer">
              Equivalence is subject to IBCC criteria and is not automatically
              conferred.
            </p>
            <Link
              className="ibcc-cta"
              to={ctaUrl}
              id="ibcc-cta"
              onClick={handleCtaClick}
            >
              EXPLORE IBCC EQUIVALENCE <span aria-hidden="true">↗</span>
            </Link>
          </footer>
        </div>

        {/* Scroll Indicator Cue */}
        <div
          className="ibcc-scroll-cue"
          id="ibcc-scroll-cue"
          aria-hidden="true"
        >
          <span className="cue-wheel" />
        </div>
      </div>
    </section>
  );
}

