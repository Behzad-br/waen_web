import { useState } from "react";
import { Link } from "react-router-dom";
import { team } from "../../data/content";

export function LeadershipStory() {
  const [active, setActive] = useState(0);
  const person = team[active];

  return (
    <section className="world-leaders" id="leadership">
      <p className="world-kicker">Leadership</p>
      <article className="world-leader">
        <img src={person.image} alt={person.name} />
        <div>
          <p>{person.role}</p>
          <h2>{person.name}</h2>
          <p>{person.bio}</p>
          <Link to="/our-team/" data-cursor="VIEW">
            View profile
          </Link>
        </div>
      </article>
      <div className="world-leader-switch" role="tablist" aria-label="Leadership">
        {team.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={index === active}
            data-cursor="VIEW"
            onClick={() => setActive(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </section>
  );
}
