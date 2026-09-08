import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { nav } from "../../data/content";
import { useSound } from "../Systems";

const menu = nav.filter((item) => item.label !== "Home" && item.label !== "EOI");

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const location = useLocation();
  const { playUi } = useSound();

  useEffect(() => {
    setOpen(false);
    setActive(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className="world-nav">
      <Link
        to="/"
        className="world-nav-brand"
        aria-label="WAEN home"
        data-cursor="OPEN"
        onClick={() => playUi("open")}
      >
        <img src="/assets/waen-logo.png" alt="WAEN" />
      </Link>
      <div className="world-nav-actions">
        <Link
          className="world-nav-cta"
          to="/contact-us/"
          data-cursor="OPEN"
          data-magnetic
        >
          Enquire
        </Link>
        <button
          className="world-nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="world-menu"
          data-cursor="OPEN"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="world-menu"
        className={`world-menu ${open ? "is-open" : ""}`}
        aria-label="Primary"
        aria-hidden={!open}
      >
        <div className="world-menu-links">
          {menu.map((item) =>
            item.items ? (
              <div className="world-menu-group" key={item.label}>
                <button
                  type="button"
                  aria-expanded={active === item.label}
                  data-cursor="OPEN"
                  onClick={() =>
                    setActive((current) =>
                      current === item.label ? null : item.label,
                    )
                  }
                >
                  {item.label}
                </button>
                {active === item.label ? (
                  <div className="world-menu-sub">
                    {item.items.map((child) => (
                      <Link
                        to={child.href}
                        key={child.href}
                        data-cursor="OPEN"
                        onClick={() => playUi("open")}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                to={item.href ?? "/"}
                key={item.label}
                data-cursor="OPEN"
                onClick={() => playUi("open")}
              >
                {item.label}
              </Link>
            ),
          )}
        </div>
      </nav>
    </header>
  );
}
