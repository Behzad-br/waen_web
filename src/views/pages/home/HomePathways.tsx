import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, useGSAP } from "../../../controllers/motion";
import "./HomePathways.css";

// the four stages published on the WA Curriculum page
const pathways = [
  {
    id: "k8",
    years: "Kindergarten – Year 8",
    title: "Building Foundations",
    text: "Developing literacy, numeracy, creativity, subject knowledge and essential learning capabilities.",
  },
  {
    id: "y910",
    photo: "y910-hall",
    years: "Years 9 – 10",
    title: "Senior Secondary Preparation",
    text: "Strengthening academic understanding, practical skills and readiness for senior secondary education.",
  },
  {
    id: "wace",
    years: "Years 11 – 12",
    title: "WACE",
    text: "Senior secondary courses leading towards the Western Australian Certificate of Education and future study pathways.",
  },
  {
    id: "ausmat",
    years: "Year 12 · One Year",
    title: "AUSMAT",
    text: "An accelerated senior secondary programme for eligible students, with WACE certification subject to applicable requirements.",
  },
];

export default function HomePathways() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // wide screens: the section stays in place while scrolling raises one column after another
      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const cols = gsap.utils.toArray<HTMLElement>(".hp-col");
        const timeline = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: scope.current, start: "top 75%", end: "bottom bottom", scrub: 0.6 },
        });
        cols.forEach((col, i) => {
          const at = i * 0.8;
          timeline
            .fromTo(col, { clipPath: "inset(100% 0% 0% 0%)", y: 120 }, { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 1.1 }, at)
            .fromTo(col.querySelector(".hp-photo"), { scale: 1.5, yPercent: 14 }, { scale: 1, yPercent: 0, duration: 1.5 }, at)
            .fromTo(col.querySelector(".hp-top"), { y: -60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, at + 0.55);
        });
        timeline.to({}, { duration: 0.7 });
      });

      mm.add("(max-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".hp-col").forEach((col) => {
          gsap.from(col, { y: 70, autoAlpha: 0, duration: 0.8, scrollTrigger: { trigger: col, start: "top 90%", once: true } });
        });
      });
    },
    { scope },
  );

  return (
    <section className="hp" ref={scope} aria-labelledby="hp-title">
      <div className="hp-stage">
        <header className="hp-head">
          <h2 id="hp-title">
            Curriculum <span>Pathways.</span>
          </h2>
        </header>
        <div className="hp-cols">
          {pathways.map((p) => (
            <Link to={`/curriculum/education-pathways/#${p.id}`} className="hp-col" key={p.id}>
              <img className="hp-photo" src={`/assets/pathways/${p.photo ?? p.id}.webp`} alt="" loading="lazy" />
              <span className="hp-shade" aria-hidden="true" />
              <span className="hp-top">
                <em>{p.years}</em>
                <strong>{p.title}</strong>
              </span>
              <span className="hp-more">
                <span>{p.text}</span>
                <b>Explore pathway →</b>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
