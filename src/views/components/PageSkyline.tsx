import { useLocation } from "react-router-dom";
import "./PageSkyline.css";

// Pages whose first screen gets the skyline picture (the home page has its own).
const SKYLINE_ROUTES = /^\/(curriculum|pathways|education-pathways|opportunities|contact-us|eoi-form|for-schools\/eoi|ceo-message|our-team|team)(\/|$)/;

export default function PageSkyline() {
  const { pathname } = useLocation();
  if (!SKYLINE_ROUTES.test(pathname)) return null;
  return (
    <div className="page-skyline" aria-hidden="true">
      <i />
    </div>
  );
}
