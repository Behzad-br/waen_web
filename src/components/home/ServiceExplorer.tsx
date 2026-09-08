import { Link } from "react-router-dom";
import { services } from "../../data/content";

export function ServiceExplorer() {
  return (
    <section className="world-services" id="services">
      <div className="world-services-head">
        <p className="world-kicker">Services</p>
        <h2>Ways through</h2>
      </div>
      <div className="world-service-rail">
        {services.map((service) => (
          <Link
            className="world-service"
            to={service.href}
            key={service.id}
            data-cursor="EXPLORE"
          >
            <img src={service.image} alt="" />
            <div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
