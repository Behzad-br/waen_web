import { Link } from "react-router-dom";

const principles = [
  "Access to high-quality educational opportunity",
  "Fairness and rigour in standards and assessment",
  "Partnership with schools and educators",
  "Preparation for study, work and life beyond school",
];

export function ScsaTrust() {
  return (
    <section className="world-scsa" id="scsa">
      <p className="world-kicker">SCSA</p>
      <h2>
        Supported by
        <br />
        world-class
        <br />
        educational standards
      </h2>
      <p>
        The School Curriculum and Standards Authority is the Western Australian
        government authority for curriculum, assessment and standards from
        Kindergarten to Year 12. WAEN supports schools engaging with this
        framework.
      </p>
      <ul>
        {principles.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link to="/what-is-scsa/" data-cursor="OPEN">
        Understand SCSA
      </Link>
    </section>
  );
}
