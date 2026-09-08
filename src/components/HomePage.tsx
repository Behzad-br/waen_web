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

const heroSlides = [
  {
    title: "Innovative Learning for a Brighter Future",
    text: "WAEN offers an innovative learning environment that integrates modern teaching methods and technology.",
  },
  {
    title: "Supporting Every Step of Your Educational Journey",
    text: "WAEN provides continuous support to students, educators, and institutions.",
  },
  {
    title: "Open Doors to Global Opportunities",
    text: "WACE and WAM pathways that open toward further study. University-recognition claims are confirmed with official sources before they are restated here.",
  },
];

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

const publishedFacts = [
  { value: 4, label: "Curriculum pathways", note: "K–2, K–10, WACE, WAM" },
  { value: 8, label: "Learning areas", note: "From English to Languages" },
  { value: 3, label: "Pakistan offices", note: "Gujranwala, Lahore, Islamabad" },
  { value: 4, label: "Education services", note: "As listed on WAEN" },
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
  const [slide, setSlide] = useState(0);
  const [spot, setSpot] = useState(hotspots[0].id);
  const [compare, setCompare] = useState(52);
  const mapHeld = useRef(false);
  const mapLockUntil = useRef(0);
  const { playUi } = useSound();
  const current = heroSlides[slide];
  const activeSpot = hotspots.find((item) => item.id === spot) ?? hotspots[0];

  useEffect(() => {
    const videos = root.current?.querySelectorAll<HTMLVideoElement>("video");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videos?.forEach((video) => video.pause());
      return;
    }
    videos?.forEach((video) => {
      void video.play()?.catch(() => undefined);
    });
    const timer = window.setInterval(() => {
      setSlide((value) => (value + 1) % heroSlides.length);
    }, 8000);
    return () => window.clearInterval(timer);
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
          SplitText.create(title, {
            type: "words",
            wordsClass: "story-word",
            aria: "auto",
            onSplit(self) {
              return gsap.from(self.words, {
                yPercent: 120,
                opacity: 0,
                rotateX: 18,
                stagger: 0.12,
                duration: 1.05,
                ease: "power3.out",
              });
            },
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

        const facts = root.current?.querySelector<HTMLElement>(".story-facts");
        if (facts) {
          gsap.from(facts.querySelectorAll(".story-facts-cell"), {
            y: 22,
            opacity: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: facts,
              start: "top 82%",
              once: true,
            },
          });
          gsap.fromTo(
            facts.querySelectorAll(".story-facts-arc"),
            { strokeDashoffset: 188 },
            {
              strokeDashoffset: 58,
              duration: 1.35,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: facts,
                start: "top 82%",
                once: true,
              },
            },
          );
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
      <section className="story-hero royal-hero" aria-labelledby="hero-title">
        <div className="royal-hero-film story-hero-film" aria-hidden="true">
          <img
            src="/assets/atmosphere-hall.png"
            alt=""
            className={slide === 0 ? "is-on" : undefined}
          />
          <img
            src="/assets/au-kids-classroom.png"
            alt=""
            className={slide === 1 ? "is-on" : undefined}
          />
          <img
            src="/assets/career-campus.png"
            alt=""
            className={slide === 2 ? "is-on" : undefined}
          />
          <div className="royal-hero-veil" aria-hidden="true">
            <i className="royal-hero-veil-base" />
            <i className="royal-hero-veil-glow" />
            <i className="royal-hero-veil-sweep" />
          </div>
        </div>

        <div className="story-hero-copy royal-hero-copy">
          <p className="royal-kicker">{current.title}</p>
          <h1 className="story-hero-title" id="hero-title">
            Western Australian
            <br />
            Education Network
          </h1>
          <p className="royal-lead">{current.text}</p>
          <div className="royal-actions">
            <Link className="royal-btn" to="/what-is-waen/" data-magnetic>
              What is WAEN
            </Link>
            <Link className="royal-btn royal-btn--ghost" to="/contact-us/" data-magnetic>
              Enquire
            </Link>
          </div>
        </div>

        <div className="story-hero-pills" role="tablist" aria-label="Hero stories">
          {heroSlides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className="story-pill"
              role="tab"
              aria-selected={index === slide}
              onClick={() => setSlide(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.title}</strong>
              <em>{item.text}</em>
            </button>
          ))}
        </div>
        <a className="royal-scroll" href="#why-waen">
          Scroll to explore
        </a>
      </section>

      <section className="story-facts" aria-label="Published WAEN figures">
        <div className="story-facts-board">
          {publishedFacts.map((fact, index) => (
            <article className="story-facts-cell" key={fact.label}>
              <span className="story-facts-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="story-facts-meter" aria-hidden="true">
                <svg viewBox="0 0 72 72">
                  <circle cx="36" cy="36" r="30" />
                  <circle
                    className="story-facts-arc"
                    cx="36"
                    cy="36"
                    r="30"
                    transform="rotate(-90 36 36)"
                  />
                </svg>
                <strong>
                  <span data-count={fact.value}>{fact.value}</span>
                </strong>
              </div>
              <p>{fact.label}</p>
              <span>{fact.note}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="story-why" id="why-waen" aria-labelledby="about-points-title">
        <div className="story-why-head">
          <p className="royal-kicker">Why WAEN</p>
          <h2 id="about-points-title">Four published strengths</h2>
        </div>
        <div className="story-why-pin">
          <div className="story-why-track">
            {aboutPoints.map((point, index) => (
              <article className="story-why-chapter" key={point.title}>
                <div className="story-why-media">
                  {"video" in point && point.video ? (
                    <video
                      className="story-why-video"
                      autoPlay
                      muted
                      loop
                      playsInline
                      poster={point.image}
                      aria-hidden="true"
                    >
                      <source src={point.video} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={point.image}
                      alt=""
                      style={{
                        objectPosition:
                          "focus" in point ? point.focus : "50% 45%",
                      }}
                    />
                  )}
                </div>
                <div className="story-why-copy">
                  <p className="story-why-index">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(aboutPoints.length).padStart(2, "0")}
                  </p>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                  <ul className="story-why-chips">
                    {point.chips.map((chip) => (
                      <li key={chip.label}>
                        <Link to={chip.href}>{chip.label}</Link>
                      </li>
                    ))}
                  </ul>
                  <Link className="royal-btn" to={point.href} data-magnetic>
                    {point.action}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="story-path" id="curriculum">
        <i className="story-path-aura" aria-hidden="true" />
        <div className="story-path-dust" aria-hidden="true">
          {pathStars.map((star, index) => (
            <i
              key={`${star.side}-${star.y}`}
              className={index % 4 === 0 ? "is-spark" : undefined}
              style={
                star.side === "left"
                  ? { left: star.x, top: star.y }
                  : { right: star.x, top: star.y }
              }
            />
          ))}
        </div>
        <div className="story-path-sky" aria-hidden="true">
          <span className="story-path-glyph is-book">
            <svg viewBox="0 0 24 24">
              <path d="M4 5.5h7.2A3.3 3.3 0 0 1 14.5 8.8V20H7.2A3.2 3.2 0 0 0 4 23.2V5.5Z" />
              <path d="M20 5.5h-7.2A3.3 3.3 0 0 0 9.5 8.8V20h7.3A3.2 3.2 0 0 1 20 23.2V5.5Z" />
            </svg>
          </span>
          <span className="story-path-glyph is-star">
            <svg viewBox="0 0 24 24">
              <path d="M12 3.2 14.4 9h6.3l-5.1 3.8 1.9 6.1L12 15.7 6.5 18.9l1.9-6.1L3.3 9h6.3Z" />
            </svg>
          </span>
          <span className="story-path-glyph is-globe">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="8.2" />
              <path d="M3.8 12h16.4M12 3.8c2.6 2.7 2.6 13.7 0 16.4M12 3.8c-2.6 2.7-2.6 13.7 0 16.4" />
            </svg>
          </span>
          <span className="story-path-glyph is-compass">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="8.2" />
              <path d="M12 5.2v2.4M12 16.4v2.4M5.2 12h2.4M16.4 12h2.4M12 7.6 14.8 16 12 13.4 9.2 16Z" />
            </svg>
          </span>
          <span className="story-path-glyph is-lamp">
            <svg viewBox="0 0 24 24">
              <path d="M8 10.2a4 4 0 1 1 8 0c0 2.1-1.6 3.2-2.1 4.2h-3.8C9.6 13.4 8 12.3 8 10.2Z" />
              <path d="M10.2 16.4h3.6V18a1.8 1.8 0 0 1-3.6 0Z" />
            </svg>
          </span>
        </div>
        <div className="story-path-head">
          <p className="royal-kicker">Curriculum pathway</p>
          <h2>From first years to further study</h2>
        </div>
        <div className="story-path-rail">
          <svg className="story-path-serpent" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 0 C 34 10, 34 18, 50 26 C 66 34, 66 42, 50 50 C 34 58, 34 66, 50 74 C 66 82, 66 90, 50 100" />
          </svg>
          <i className="story-path-line" aria-hidden="true" />
          <i className="story-path-bead" aria-hidden="true" />
          {curriculumStages.map((stage, index) => (
            <Link
              className={`story-path-stop ${index % 2 === 0 ? "is-left" : "is-right"}`}
              to={stage.href}
              key={stage.id}
              style={{ ["--stop-colour" as string]: stage.colour }}
              aria-label={`${stage.years} ${stage.label}. ${stage.title}`}
            >
              <i className="story-path-branch" aria-hidden="true" />
              <span className="story-path-node">
                {String(index + 1).padStart(2, "0")}
              </span>
              <article className="story-path-card">
                <div className="story-path-media">
                  <img src={stage.image} alt="" />
                </div>
                <div className="story-path-copy" data-years={stage.years}>
                  <b>{stage.years}</b>
                  <strong>{stage.label}</strong>
                  <h3>{stage.title}</h3>
                  <p>{stage.summary}</p>
                  <em>Open pathway</em>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section className="story-stage" id="services" aria-labelledby="services-title">
        <video
          className="story-stage-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/au-kids-classroom.png"
          aria-hidden="true"
        >
          <source src="/assets/au-education.mp4" type="video/mp4" />
        </video>
        <i className="story-stage-veil" aria-hidden="true" />
        <div className="story-stage-copy">
          <p className="royal-kicker">Our services</p>
          <h2 id="services-title">Comprehensive educational services</h2>
          <p>
            Curriculum support, language learning, partnerships and cultural
            exchange — published WAEN work, set against Australian classroom
            life.
          </p>
        </div>
        <div className="story-stage-cards">
          {services.map((service, index) => (
            <Link className="story-glass" to={service.href} key={service.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{service.title}</strong>
              <p>{service.detail}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="story-map" aria-labelledby="map-title">
        <div className="royal-band-head">
          <p className="royal-kicker">Learning map</p>
          <h2 id="map-title">Choose a point on the pathway</h2>
        </div>
        <div
          className="story-hotspots"
          onMouseEnter={() => {
            mapHeld.current = true;
          }}
          onMouseLeave={() => {
            mapHeld.current = false;
          }}
          onFocusCapture={() => {
            mapHeld.current = true;
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              mapHeld.current = false;
            }
          }}
        >
          <div className="story-hotspots-stage">
            <img src="/assets/hero-classroom.webp" alt="Students working together in a classroom" />
            <i className="story-map-veil" aria-hidden="true" />
            <svg className="story-map-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path className="story-map-route" d={mapRoute} />
              <path className="story-map-comet" d={mapRoute} />
            </svg>
            {hotspots.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`story-map-pin ${item.id === spot ? "is-on" : ""}`}
                style={{ left: item.x, top: item.y }}
                aria-pressed={item.id === spot}
                aria-label={item.title}
                onClick={() => {
                  mapLockUntil.current = Date.now() + 8000;
                  setSpot(item.id);
                  playUi("open");
                }}
              >
                <span className="story-map-pin-body">
                  <i className="story-map-pin-pulse" aria-hidden="true" />
                  <span className="story-map-pin-core">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <b>{item.short}</b>
                </span>
              </button>
            ))}
          </div>
          <aside className="story-map-panel">
            <div className="story-map-swap" key={spot}>
              <p className="royal-kicker">{activeSpot.short}</p>
              <h3>{activeSpot.title}</h3>
              <p>{activeSpot.text}</p>
              <Link className="royal-btn" to={activeSpot.href} data-magnetic>
                Open {activeSpot.title}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="story-compare" aria-labelledby="compare-title">
        <div className="royal-band-head">
          <p className="royal-kicker">The journey</p>
          <h2 id="compare-title">Early years beside senior study</h2>
        </div>
        <div className="story-compare-stage">
          <img src="/assets/au-kids-kindergarten.png" alt="Early years learning" />
          <img
            src="/assets/slide-wace-students.png"
            alt="Senior secondary students"
            style={{ clipPath: `inset(0 0 0 ${compare}%)` }}
          />
          <label>
            <span className="sr-only">Compare early years and senior study</span>
            <input
              type="range"
              min={8}
              max={92}
              value={compare}
              onChange={(event) => setCompare(Number(event.target.value))}
            />
          </label>
          <b>K–2</b>
          <em>WACE</em>
        </div>
      </section>

      <section className="royal-about story-reveal" id="about">
        <figure className="royal-about-film story-parallax story-reveal-item">
          <img src="/assets/au-kids-classroom.png" alt="Students in a classroom" />
        </figure>
        <div className="royal-about-copy">
          <p className="royal-kicker story-reveal-item">About us</p>
          <h2 className="story-reveal-item">Western Australian Education Network</h2>
          <p className="story-reveal-item">
            WAEN supports schools, educators and learners engaging with Western
            Australian curriculum pathways from Kindergarten to Year 12 —
            curriculum support, language learning, educational partnerships,
            cultural exchange and future study.
          </p>
          <a className="royal-btn story-reveal-item" href={`tel:${contact.offices[2].tel}`} data-magnetic>
            Call us now {contact.offices[2].phone}
          </a>
        </div>
      </section>

      <section className="royal-scsa" id="scsa">
        <img src="/assets/scsa-section.jpg" alt="" />
        <div className="royal-scsa-copy">
          <p className="royal-kicker">SCSA support</p>
          <h2>School Curriculum and Standards Authority</h2>
          <p>
            SCSA is the Western Australian government authority for curriculum,
            assessment and standards from Kindergarten to Year 12. WAEN publishes
            itself as working with that curriculum in Pakistan; current approval
            should be confirmed with SCSA International.
          </p>
          <p className="story-areas">{learningAreas.join(" · ")}</p>
          <Link className="royal-btn royal-btn--ghost" to="/what-is-scsa/" data-magnetic>
            Read What is SCSA
          </Link>
        </div>
      </section>
    </main>
  );
}
