import { Suspense, lazy, useEffect, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import {
  ContentPage,
  Metadata,
  NotFoundPage,
  SiteFooter,
  TeamPage,
} from "./views/components/Pages";
import {
  MagneticField,
  Navigation,
  RouteTransition,
  ScrollMeter,
  SoundProvider,
  CursorRing,
} from "./views/components/Systems";
import { pageBySlug, pages, redirectMap } from "./models/content";
import { SmoothScroll } from "./controllers/smooth";
import PageSkyline from "./views/components/PageSkyline";
import AboutHeader from "./views/components/AboutHeader";
import CurriculumHeader from "./views/components/CurriculumHeader";
import { pageLoaders, prefetchLightPages } from "./controllers/pageLoaders";
import { useAnimationGate } from "./controllers/animationGate";

// When the site is opened on the home page, its code starts downloading immediately.
if (window.location.pathname === "/") void pageLoaders.home();

const HomePage = lazy(pageLoaders.home);
const WaenAboutApp = lazy(pageLoaders.about);
const CurriculumPage = lazy(pageLoaders.curriculum);
const CommunityPage = lazy(pageLoaders.community);
const ContactScrollPage = lazy(pageLoaders.contact);
const SchoolEoiPage = lazy(pageLoaders.eoi);
const CeoMessagePage = lazy(pageLoaders.ceo);
const OpportunitiesScrollPage = lazy(pageLoaders.opportunities);
const ForSchoolsPage = lazy(pageLoaders.forSchools);
const IbccPage = lazy(pageLoaders.ibcc);
const ScsaJourneyPage = lazy(pageLoaders.scsa);
const WacePage = lazy(pageLoaders.wace);
const SiteChat = lazy(() => import("./views/components/chat/SiteChat"));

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
        "Contact the WAEN head office in Gujranwala and ask about curriculum, support or services.",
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
    "curriculumeducation-pathways": {
      title: "Education Pathways · WAEN",
      description:
        "Western Australian education offers a structured progression from Kindergarten through senior secondary schooling, with clearly defined learning expectations at each stage.",
      canonical: "https://waen.com.au/curriculum/education-pathways/",
    },
    "curriculumlearning-areas": {
      title: "Learning Areas · WAEN",
      description:
        "The Western Australian Curriculum provides a broad education through eight learning areas, enabling students to develop knowledge, practical skills and capabilities across different disciplines.",
      canonical: "https://waen.com.au/curriculum/learning-areas/",
    },
    "curriculumassessment-grading": {
      title: "Assessment & Grading · WAEN",
      description:
        "The Western Australian Curriculum promotes a balanced approach to assessment, focusing on students' understanding, skills and academic progress rather than relying on a single examination.",
      canonical: "https://waen.com.au/curriculum/assessment-grading/",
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
    location.pathname.startsWith("/ceo-message") || location.pathname.startsWith("/our-team") ||
    location.pathname.startsWith("/team");

  const isWaenExplore =
    (location.pathname.startsWith("/what-is-waen") ||
      location.pathname.startsWith("/about")) &&
    (currentHash === "#/explore-waen" || currentHash === "#explore-waen");

  if (isScsa || isTeam || isWaenExplore) {
    return <AboutHeader />;
  }

  if (location.pathname.startsWith("/curriculum")) {
    return <CurriculumHeader />;
  }

  return null;
}

function ConditionalFooter() {
  const location = useLocation();
  const isExcluded =
    location.pathname.startsWith("/what-is-waen") ||
    location.pathname.startsWith("/about") ||
    location.pathname.startsWith("/wace") ||
    location.pathname.startsWith("/ausmat") ||
    location.pathname.startsWith("/wam");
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
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#fff" }} aria-hidden="true" />}>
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
      <Route path="/curriculum/education-pathways/" element={<CurriculumPage />} />
      <Route path="/curriculum/education-pathways" element={<CurriculumPage />} />
      <Route path="/curriculum/learning-areas/" element={<CurriculumPage />} />
      <Route path="/curriculum/learning-areas" element={<CurriculumPage />} />
      <Route path="/curriculum/assessment-grading/" element={<CurriculumPage />} />
      <Route path="/curriculum/assessment-grading" element={<CurriculumPage />} />
      <Route path="/wace" element={<WacePage />} />
      <Route path="/wace/" element={<WacePage />} />
      <Route path="/ausmat" element={<WacePage />} />
      <Route path="/ausmat/" element={<WacePage />} />
      <Route path="/wam" element={<WacePage />} />
      <Route path="/wam/" element={<WacePage />} />
      <Route path="/opportunities" element={<OpportunitiesScrollPage />} />
      <Route path="/opportunities/" element={<OpportunitiesScrollPage />} />
      <Route path="/opportunities/parents/" element={<OpportunitiesScrollPage />} />
      <Route path="/opportunities/parents" element={<OpportunitiesScrollPage />} />
      <Route path="/opportunities/students/" element={<OpportunitiesScrollPage />} />
      <Route path="/opportunities/students" element={<OpportunitiesScrollPage />} />
      <Route path="/opportunities/faqs/" element={<OpportunitiesScrollPage />} />
      <Route path="/opportunities/faqs" element={<OpportunitiesScrollPage />} />
      <Route path="/for-schools/" element={<ForSchoolsPage />} />
      <Route path="/for-schools" element={<ForSchoolsPage />} />
      <Route path="/pathways/" element={<IbccPage />} />
      <Route path="/pathways" element={<IbccPage />} />
      <Route path="/education-pathways/" element={<IbccPage />} />
      <Route path="/education-pathways" element={<IbccPage />} />
      <Route path="/crowd" element={<CommunityPage />} />
      <Route path="/crowd/" element={<CommunityPage />} />
      <Route path="/community" element={<CommunityPage />} />
      <Route path="/community/" element={<CommunityPage />} />
      {contentPages.map((page) => (
        <Route
          path={`/${page.slug}/`}
          key={page.slug}
          element={<ContentPage page={page} />}
        />
      ))}
      <Route path="/our-team/" element={<TeamPage />} />
      <Route path="/ceo-message/" element={<CeoMessagePage />} />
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
      <Route path="/contact-us/" element={<ContactScrollPage />} />
      <Route path="/eoi-form/" element={<SchoolEoiPage />} />
      <Route path="/for-schools/eoi/" element={<SchoolEoiPage />} />
      {Object.entries(redirectMap).map(([from, to]) => (
        <Route
          path={from}
          key={from}
          element={<Navigate to={to} replace />}
        />
      ))}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
      <ConditionalFooter />
    </Suspense>
  );
}

export default function App() {
  useEffect(() => prefetchLightPages(), []);
  useAnimationGate();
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
        <PageSkyline />
        <RouteMetadata />
        <AppRoutes />
        <Suspense fallback={null}><SiteChat /></Suspense>
      </SmoothScroll>
    </SoundProvider>
  );
}
