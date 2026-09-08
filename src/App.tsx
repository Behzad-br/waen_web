import { useEffect } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import HomePage from "./components/HomePage";
import {
  ContactPage,
  ContentPage,
  EoiPage,
  Metadata,
  NotFoundPage,
  SiteFooter,
  TeamPage,
} from "./components/Pages";
import {
  MagneticField,
  Navigation,
  RouteTransition,
  ScrollMeter,
  SoundProvider,
  CursorRing,
} from "./components/Systems";
import { pageBySlug, pages, redirectMap } from "./data/content";
import { SmoothScroll } from "./lib/smooth";

function RoyalShell() {
  const location = useLocation();

  useEffect(() => {
    document.body.classList.add("royal-on", "royal-at-top");
    document.body.classList.remove("sheet-on");
    document.documentElement.classList.remove("cinema-cursor");

    const onScroll = () => {
      document.body.classList.toggle("royal-at-top", window.scrollY < 56);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.body.classList.remove("royal-on", "royal-at-top");
      window.removeEventListener("scroll", onScroll);
    };
  }, [location.pathname]);

  return null;
}

function RouteAnnouncer() {
  const location = useLocation();

  useEffect(() => {
    const heading = window.setTimeout(() => {
      const title = document.querySelector("h1")?.textContent?.trim();
      const region = document.getElementById("route-announcer");
      if (region && title) region.textContent = `${title} page loaded`;
    }, 180);
    return () => window.clearTimeout(heading);
  }, [location.pathname]);

  return (
    <div
      id="route-announcer"
      className="sr-only"
      aria-live="polite"
      aria-atomic="true"
    />
  );
}

function RouteMetadata() {
  const location = useLocation();
  const slug = location.pathname.replaceAll("/", "");
  const contentSlug = location.pathname.startsWith(
    "/faqs/certification-and-recognition-in-pakistan/",
  )
    ? "certification-and-recognition-in-pakistan"
    : slug;
  const specialMetadata: Record<
    string,
    { title: string; description: string; canonical: string }
  > = {
    "contact-us": {
      title: "Contact WAEN · Western Australian Education Network",
      description:
        "Contact WAEN in Gujranwala, Lahore or Islamabad and ask about curriculum, support or services.",
      canonical: "https://waen.com.au/contact-us/",
    },
    "eoi-form": {
      title: "School Expression of Interest · WAEN",
      description:
        "Prepare a school expression of interest for Western Australian curriculum pathways with WAEN.",
      canonical: "https://waen.com.au/eoi-form/",
    },
  };
  const special = specialMetadata[slug];

  if (special) {
    return <Metadata {...special} />;
  }
  return <Metadata page={pageBySlug[contentSlug]} />;
}

function AppRoutes() {
  const contentPages = pages.filter(
    (page) =>
      page.slug !== "our-team" &&
      page.slug !== "certification-and-recognition-in-pakistan",
  );
  const certificationPage =
    pageBySlug["certification-and-recognition-in-pakistan"];

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {contentPages.map((page) => (
        <Route
          path={`/${page.slug}/`}
          key={page.slug}
          element={<ContentPage page={page} />}
        />
      ))}
      <Route path="/our-team/" element={<TeamPage />} />
      <Route
        path="/faqs/certification-and-recognition-in-pakistan/"
        element={<ContentPage page={certificationPage} />}
      />
      <Route
        path="/certification-and-recognition-in-pakistan/"
        element={
          <Navigate
            to="/faqs/certification-and-recognition-in-pakistan/"
            replace
          />
        }
      />
      <Route path="/contact-us/" element={<ContactPage />} />
      <Route path="/eoi-form/" element={<EoiPage />} />
      {Object.entries(redirectMap).map(([from, to]) => (
        <Route
          path={from}
          key={from}
          element={<Navigate to={to} replace />}
        />
      ))}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <SoundProvider>
      <SmoothScroll>
        <RoyalShell />
        <CursorRing />
        <Navigation />
        <MagneticField />
        <RouteTransition />
        <ScrollMeter />
        <RouteAnnouncer />
        <RouteMetadata />
        <AppRoutes />
        <SiteFooter />
      </SmoothScroll>
    </SoundProvider>
  );
}
