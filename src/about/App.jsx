import React, { useState, useEffect } from "react";
import "./index.css";
import Footer from "./components/Footer";
import FlowingRibbonWaves from "./components/FlowingRibbonWaves";
import HeroSection from "./sections/HeroSection";
import CTASection from "./sections/CTASection";
import ExploreWAENPage from "./pages/ExploreWAENPage";

export default function App() {
  const getInitialRoute = () => {
    const hash = window.location.hash;
    if (hash === "#/explore-waen" || hash === "#explore-waen") {
      return "explore-waen";
    }
    return "home";
  };

  const [currentRoute, setCurrentRoute] = useState(getInitialRoute);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#/explore-waen" || hash === "#explore-waen") {
        setCurrentRoute("explore-waen");
      } else {
        setCurrentRoute("home");
      }
    };

    const handleResetHome = () => {
      window.location.hash = "";
      setCurrentRoute("home");
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("popstate", handleHashChange);
    window.addEventListener("resetAboutHome", handleResetHome);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handleHashChange);
      window.removeEventListener("resetAboutHome", handleResetHome);
    };
  }, []);

  const navigateToExploreWAEN = () => {
    window.location.hash = "#/explore-waen";
    setCurrentRoute("explore-waen");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const navigateToHome = () => {
    window.location.hash = "#/";
    setCurrentRoute("home");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // If user navigates to Explore WAEN, show the dedicated Explore WAEN Page
  if (currentRoute === "explore-waen") {
    return <ExploreWAENPage onNavigateHome={navigateToHome} />;
  }

  // Otherwise show the clean Home Page
  return (
    <div className="relative font-sans antialiased min-h-screen bg-white overflow-x-hidden selection:bg-[#EEE5F6] selection:text-[#6E308F]">
      {/* 3D Flowing Silk Waves & Chrome Spheres throughout */}
      <FlowingRibbonWaves />

      {/* Main Sections */}
      <main className="relative z-10">
        <HeroSection onExploreWAEN={navigateToExploreWAEN} />
        <CTASection />
      </main>

      {/* Dark Contact Footer */}
      <Footer />
    </div>
  );
}
