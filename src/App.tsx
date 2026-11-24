import { useEffect, useState } from "react";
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
import WaenAboutApp from "./about/App";
import CurriculumPage from "./curriculum/pages/CurriculumPage";
import Skiper39 from "./components/Skiper39";
import OpportunitiesPortfolioPage from "./opportunities/components/OpportunitiesPortfolioPage";
import ParentsPage from "./opportunities/components/ParentsPage";
import StudentsPage from "./opportunities/components/StudentsPage";
import FAQsPage from "./opportunities/components/FAQsPage";
import ForSchoolsPage from "./components/ForSchoolsPage";
import EducationPathwaysPage from "./components/pathways/EducationPathwaysPage";
import ScsaJourneyPage from "./components/scsa/ScsaJourneyPage";
import AboutHeader from "./components/AboutHeader";
import WacePage from "./components/WacePage";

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
    "curriculum": {
      title: "Western Australian Curriculum · WAEN",
      description:
        "Explore the Western Australian Curriculum: K-12 learning areas, WACE pathways, AUSMAT, ATAR standards, and official IBCC equivalence in Pakistan.",
      canonical: "https://waen.com.au/curriculum/",
    },
    "opportunities": {
      title: "Opportunities · Western Australian Education Network",
      description:
        "Explore academic opportunities, university pathways in Pakistan and abroad, WACE streams, and IBCC equivalence.",
      canonical: "https://waen.com.au/opportunities/",
    },
    "opportunitiesparents": {
      title: "Opportunities For Parents · WAEN",
      description:
        "Guide for parents on senior secondary pathways, IBCC equivalence, and global higher education choices.",
      canonical: "https://waen.com.au/opportunities/parents/",
    },
    "opportunitiesstudents": {
      title: "Opportunities For Students · WAEN",
      description:
        "Explore WACE subject streams, Pakistani university admissions, ATAR rankings, and international scholarships.",
      canonical: "https://waen.com.au/opportunities/students/",
    },
    "opportunitiesfaqs": {
      title: "Opportunities FAQs · WAEN",
      description:
        "Frequently asked questions on WACE recognition, IBCC equivalence, ATAR, and university admissions.",
      canonical: "https://waen.com.au/opportunities/faqs/",
    },
    "wace": {
      title: "WACE & AUSMAT · Western Australia Education Network",
      description:
        "Recognized Qualifications. Specialised Pathways. Global Opportunities. Explore WACE and AUSMAT pathways, assessment, and IBCC equivalence.",
      canonical: "https://waen.com.au/wace/",
    },
    "ausmat": {
      title: "AUSMAT · Western Australia Education Network",
      description:
        "Australian Matriculation (AUSMAT) accelerated one-year Year 12 pathway to WACE.",
      canonical: "https://waen.com.au/wace/#ausmat",
    },
    "wam": {
      title: "AUSMAT · Western Australia Education Network",
      description:
        "Australian Matriculation (AUSMAT) accelerated one-year Year 12 pathway to WACE.",
      canonical: "https://waen.com.au/wace/#ausmat",
    },
  };
  const special = specialMetadata[slug];

  if (special) {
    return <Metadata {...special} />;
  }
  return <Metadata page={pageBySlug[contentSlug]} />;
}

function ConditionalAboutHeader() {
  const location = useLocation();
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash);
    };
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    window.addEventListener("resetAboutHome", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
      window.removeEventListener("resetAboutHome", onHashChange);
    };
  }, []);

  const currentHash = location.hash || hash;

  const isScsa =
    location.pathname.startsWith("/what-is-scsa") ||
    location.pathname.startsWith("/scsa");

  const isTeam =
    location.pathname.startsWith("/our-team") ||
    location.pathname.startsWith("/team");

  const isWaenExplore =
    (location.pathname.startsWith("/what-is-waen") ||
      location.pathname.startsWith("/about")) &&
    (currentHash === "#/explore-waen" || currentHash === "#explore-waen");

  if (isScsa || isTeam || isWaenExplore) {
    return <AboutHeader />;
  }

  return null;
}

function ConditionalFooter() {
  const location = useLocation();
  const isExcluded =
    location.pathname.startsWith("/what-is-waen") ||
    location.pathname.startsWith("/about") ||
    location.pathname.startsWith("/pathways") ||
    location.pathname.startsWith("/education-pathways") ||
    location.pathname.startsWith("/for-schools") ||
    location.pathname.startsWith("/wace") ||
    location.pathname.startsWith("/ausmat") ||
    location.pathname.startsWith("/wam") ||
    location.pathname.startsWith("/opportunities");
  if (isExcluded) return null;
  return <SiteFooter />;
}

function AppRoutes() {
  const contentPages = pages.filter(
    (page) =>
      page.slug !== "our-team" &&
      page.slug !== "certification-and-recognition-in-pakistan" &&
      page.slug !== "what-is-waen" &&
      page.slug !== "what-is-scsa" &&
      page.slug !== "wace" &&
      page.slug !== "wam",
  );
  const certificationPage =
    pageBySlug["certification-and-recognition-in-pakistan"];

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/what-is-waen/" element={<WaenAboutApp />} />
      <Route path="/what-is-waen" element={<WaenAboutApp />} />
      <Route path="/about/" element={<WaenAboutApp />} />
      <Route path="/about" element={<WaenAboutApp />} />
      <Route path="/what-is-scsa/" element={<ScsaJourneyPage />} />
      <Route path="/what-is-scsa" element={<ScsaJourneyPage />} />
      <Route path="/scsa/" element={<ScsaJourneyPage />} />
      <Route path="/scsa" element={<ScsaJourneyPage />} />
      <Route path="/curriculum/" element={<CurriculumPage />} />
      <Route path="/curriculum" element={<CurriculumPage />} />
      <Route path="/wace" element={<WacePage />} />
      <Route path="/wace/" element={<WacePage />} />
      <Route path="/ausmat" element={<WacePage />} />
      <Route path="/ausmat/" element={<WacePage />} />
      <Route path="/wam" element={<WacePage />} />
      <Route path="/wam/" element={<WacePage />} />
      <Route path="/opportunities" element={<OpportunitiesPortfolioPage />} />
      <Route path="/opportunities/" element={<OpportunitiesPortfolioPage />} />
      <Route path="/opportunities/parents/" element={<OpportunitiesPortfolioPage />} />
      <Route path="/opportunities/parents" element={<OpportunitiesPortfolioPage />} />
      <Route path="/opportunities/students/" element={<OpportunitiesPortfolioPage />} />
      <Route path="/opportunities/students" element={<OpportunitiesPortfolioPage />} />
      <Route path="/opportunities/faqs/" element={<OpportunitiesPortfolioPage />} />
      <Route path="/opportunities/faqs" element={<OpportunitiesPortfolioPage />} />
      <Route path="/for-schools/" element={<ForSchoolsPage />} />
      <Route path="/for-schools" element={<ForSchoolsPage />} />
      <Route path="/pathways/" element={<EducationPathwaysPage />} />
      <Route path="/pathways" element={<EducationPathwaysPage />} />
      <Route path="/education-pathways/" element={<EducationPathwaysPage />} />
      <Route path="/education-pathways" element={<EducationPathwaysPage />} />
      <Route path="/crowd" element={<Skiper39 />} />
      <Route path="/crowd/" element={<Skiper39 />} />
      <Route path="/community" element={<Skiper39 />} />
      <Route path="/community/" element={<Skiper39 />} />
      {contentPages.map((page) => (
        <Route
          path={`/${page.slug}/`}
          key={page.slug}
          element={<ContentPage page={page} />}
        />
      ))}
      <Route path="/our-team/" element={<TeamPage />} />
      <Route path="/our-team" element={<Navigate to="/our-team/" replace />} />
      <Route path="/team/" element={<Navigate to="/our-team/" replace />} />
      <Route path="/team" element={<Navigate to="/our-team/" replace />} />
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
        <ConditionalAboutHeader />
        <MagneticField />
        <RouteTransition />
        <ScrollMeter />
        <RouteAnnouncer />
        <RouteMetadata />
        <AppRoutes />
        <ConditionalFooter />
      </SmoothScroll>
    </SoundProvider>
  );
}
