import { useRef } from "react";
import { gsap, useGSAP } from "../../../controllers/motion";
import { BadgeDefs, CertificationBadge, CurriculumBadge, DevelopmentBadge, ExaminationBadge } from "./ScsaBadges";
import "./SCSARedesignSection.css";

const duties = [
  { title: "Curriculum", Badge: CurriculumBadge },
  { title: "Examination", Badge: ExaminationBadge },
  { title: "Certification", Badge: CertificationBadge },
  { title: "Development", Badge: DevelopmentBadge },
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
          .fromTo(".sx-title", { y: -40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0)
          .fromTo(".sx-plate", { scale: 1.7, rotationX: 48, autoAlpha: 0, transformPerspective: 1200 }, { scale: 1.18, rotationX: 0, autoAlpha: 1, duration: 1.2 }, 0)
          .fromTo(".sx-logo", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "none" }, 0.35)
          .fromTo(".sx-ring", { scale: 0.3, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, stagger: 0.18 }, 0.6)
          .to(".sx-plate", { scale: 1, duration: 0.8, ease: "power2.inOut" }, 1.6);
        gsap.utils.toArray<HTMLElement>(".sx-card").forEach((card, i) => {
          const left = i % 2 === 0;
          const at = 2 + i * 0.65;
          timeline
            .fromTo(card, { x: left ? -260 : 260, rotationY: left ? 55 : -55, autoAlpha: 0, transformPerspective: 1000 }, { x: 0, rotationY: 0, autoAlpha: 1, duration: 0.8 }, at)
            .fromTo(card.querySelector(".sx-badge"), { scale: 0.35, rotation: left ? -120 : 120 }, { scale: 1, rotation: 0, duration: 0.9, ease: "back.out(1.8)" }, at + 0.1)
            .fromTo(card.querySelector("h3"), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45 }, at + 0.5)
            .fromTo(card.querySelector(".sx-link"), { scaleX: 0 }, { scaleX: 1, duration: 0.35 }, at + 0.55);
        });
        timeline
          .fromTo(".sx-foot", { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, 4.5)
          .fromTo(".sx-note p", { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.35 }, 4.75)
          .fromTo(".sx-foot a", { scale: 0.7, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(2)" }, 5.2)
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
        <BadgeDefs />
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
          {duties.map(({ title, Badge }, i) => (
            <article className={`sx-card sx-card--${i + 1}`} key={title}>
              <span className="sx-badge">
                <Badge />
              </span>
              <h3>{title}</h3>
              <span className="sx-link" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="sx-foot">
          <div className="sx-note">
            <p>
              The School Curriculum and Standards Authority (SCSA) is an independent statutory authority that is responsible to
              the Western Australian Minister for Education, Government of Western Australia. It is administered by a board of
              educators with experience in curriculum and assessment from early childhood to postgraduate university level. The
              SCSA has been licensing international schools to deliver its curriculum programs overseas for around 40 years.
            </p>
            <p>Successfully delivering the Western Australian Curriculum to thousands of schools internationally, including Pakistan.</p>
          </div>
          <a href="https://www.scsa.wa.edu.au/" target="_blank" rel="noopener noreferrer">
            Discover SCSA <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
