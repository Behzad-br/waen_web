import { useRef } from "react";
import { gsap, useGSAP } from "../../../controllers/motion";
import "./SCSARedesignSection.css";

const duties = [
  {
    title: "Curriculum",
    text: "Develops and accredits school curriculum.",
    icon: "M16 7c-5-3-9-3-12-2v20c3-1 7-1 12 2 5-3 9-3 12-2V5c-3-1-7-1-12 2ZM16 7v20",
  },
  {
    title: "Assessment",
    text: "Oversees assessment and examinations.",
    icon: "M12 5h-4v22h19V5h-4M12 3h8v5h-8zM12 15l2 2 4-4M12 22h11",
  },
  {
    title: "Moderation",
    text: "Checks that marking and grades are fair and consistent across schools.",
    icon: "M16 3 27 8v8c0 7-5 11-11 13C10 27 5 23 5 16V8l11-5Zm-5 13 3 3 7-7",
  },
  {
    title: "Certification",
    text: "Certifies senior secondary achievement, including the WACE.",
    icon: "M5 5h22v17H5zM11 11h10M11 15h7M16 22l-5 7 5-2 5 2-5-7Z",
  },
];

export default function SCSARedesignSection() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // wide screens: the logo arrives large, then scrolling brings each responsibility to it
      mm.add("(min-width: 1001px) and (prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: scope.current, start: "top 70%", end: "bottom bottom", scrub: 0.6 },
        });
        timeline
          .fromTo(".sx-plate", { scale: 1.7, rotationX: 48, autoAlpha: 0, transformPerspective: 1200 }, { scale: 1.18, rotationX: 0, autoAlpha: 1, duration: 1.2 }, 0)
          .fromTo(".sx-logo", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "none" }, 0.35)
          .fromTo(".sx-ring", { scale: 0.3, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, stagger: 0.18 }, 0.6)
          .to(".sx-plate", { scale: 1, duration: 0.8, ease: "power2.inOut" }, 1.6);
        gsap.utils.toArray<HTMLElement>(".sx-card").forEach((card, i) => {
          const left = i % 2 === 0;
          const at = 2 + i * 0.65;
          timeline
            .fromTo(card, { x: left ? -260 : 260, rotationY: left ? 55 : -55, autoAlpha: 0, transformPerspective: 1000 }, { x: 0, rotationY: 0, autoAlpha: 1, duration: 0.8 }, at)
            .fromTo(card.querySelector(".sx-link"), { scaleX: 0 }, { scaleX: 1, duration: 0.35 }, at + 0.55);
        });
        timeline
          .fromTo(".sx-foot", { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, 4.5)
          .to({}, { duration: 0.6 });
      });

      mm.add("(max-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".sx-plate, .sx-card, .sx-foot").forEach((el) => {
          gsap.from(el, { y: 60, autoAlpha: 0, duration: 0.8, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        });
      });
    },
    { scope },
  );

  return (
    <section className="sx" id="scsa" aria-labelledby="scsa-title" ref={scope}>
      <div className="sx-stage">
        <h2 id="scsa-title" className="sx-title">
          School Curriculum <span>&amp; Standards Authority</span>
        </h2>

        <div className="sx-orbit">
          <div className="sx-center">
            <span className="sx-ring sx-ring--1" aria-hidden="true" />
            <span className="sx-ring sx-ring--2" aria-hidden="true" />
            <div className="sx-plate">
              <img className="sx-logo" src="/images/scsa-international-logo.png" alt="School Curriculum and Standard Authority - SCSA International" />
              <small>Government of Western Australia · Statutory Authority</small>
            </div>
          </div>
          {duties.map((d, i) => (
            <article className={`sx-card sx-card--${i + 1}`} key={d.title}>
              <i aria-hidden="true">
                <svg viewBox="0 0 32 32"><path d={d.icon} /></svg>
              </i>
              <div>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
              <span className="sx-link" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="sx-foot">
          <p>
            The School Curriculum and Standards Authority (SCSA) is an independent statutory authority of the Government of Western
            Australia, responsible for curriculum, assessment, achievement standards and certification from Kindergarten
            to Year 12. SCSA licenses eligible international schools to deliver Western Australian curriculum programs.
          </p>
          <a href="https://www.scsa.wa.edu.au/" target="_blank" rel="noopener noreferrer">
            Discover SCSA <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
