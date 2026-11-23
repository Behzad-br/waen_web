import { useEffect } from "react";
import Lenis from "lenis";
import World from "../for-schools/three/World";
import Overlay from "../for-schools/components/Overlay";
import ScrollContent from "../for-schools/components/ScrollContent";
import Navigation from "../for-schools/components/Navigation";
import { journey } from "../for-schools/site.config";
import { updateScrollProgress } from "../for-schools/lib/scrollStore";
import "../for-schools/waen.css";
import "../for-schools/for-schools-3d.css";

export default function ForSchoolsPage() {
  useEffect(() => {
    document.body.classList.add("for-schools-page");
    window.scrollTo({ top: 0, behavior: "instant" });

    // Initialize ultra-smooth Lenis scrolling for cinematic 3D camera travel
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.8,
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
