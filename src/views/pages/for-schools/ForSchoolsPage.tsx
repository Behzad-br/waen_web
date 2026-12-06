import { useEffect } from "react";
import Lenis from "lenis";
import World from "./three/World";
import Overlay from "./components/Overlay";
import ScrollContent from "./components/ScrollContent";
import Navigation from "./components/Navigation";
import { journey } from "../../../models/forSchoolsConfig";
import { updateScrollProgress } from "../../../controllers/for-schools/scrollStore";
import "./waen.css";
import "./for-schools-3d.css";

export default function ForSchoolsPage() {
  useEffect(() => {
    document.body.classList.add("for-schools-page");
    window.scrollTo({ top: 0, behavior: "instant" });

    // Initialize ultra-smooth Lenis scrolling for cinematic 3D camera travel
    const lenis = new Lenis({
      lerp: 0.11,
      orientation: "vertical",
      smoothWheel: true,
      syncTouch: false,
      allowNestedScroll: true,
    });

    lenis.on("scroll", ({ scroll, velocity }: { scroll: number; velocity: number }) => {
      const maxScroll = (journey.pages - 1) * window.innerHeight;
      updateScrollProgress(scroll, velocity, maxScroll);
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Initial pass
    const maxScroll = (journey.pages - 1) * window.innerHeight;
    updateScrollProgress(window.scrollY, 0, maxScroll);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      document.body.classList.remove("for-schools-page");
    };
  }, []);

  return (
    <div className="for-schools-root">
      {/* Fixed 3D canvas behind everything */}
      <World />

      {/* Cinematic vignette + gradients */}
      <Overlay />

      {/* Floating navigation pill for jumping to sections */}
      <Navigation />

      {/* Scroll content — fixed panels that fade in/out */}
      <ScrollContent />

      {/* 3D camera journey scroll spacer */}
      <div
        id="tour"
        style={{
          height: `${journey.pages * 100}vh`,
          position: "relative",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
