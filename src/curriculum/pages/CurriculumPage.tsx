import { useEffect } from "react";
import FrameworkSection from "../components/FrameworkSection";
import EducationPathway from "../components/EducationPathway";
import LearningAreasCylinder from "../components/LearningAreasCylinder";
import IntegratedLearning from "../components/IntegratedLearning";
import GeneralCapabilities from "../components/GeneralCapabilities";
import BreadthSpecialisation from "../components/BreadthSpecialisation";
import WaceAusmatIntro from "../components/WaceAusmatIntro";
import CurriculumBookshelf from "../components/CurriculumBookshelf";
import WacePathwaysTable from "../components/WacePathwaysTable";
import AssessmentExplainer from "../components/AssessmentExplainer";
import WaceAusmatComparison from "../components/WaceAusmatComparison";
import IbccEquivalence from "../components/IbccEquivalence";
import GlobalOpportunities from "../components/GlobalOpportunities";
import CurriculumCTA from "../components/CurriculumCTA";
import { ScrollTrigger } from "../../lib/motion";
import "../styles/curriculum.css";

export default function CurriculumPage() {
  useEffect(() => {
    // SEO updates
    document.title = "Western Australian Curriculum · WAEN";

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Explore the Western Australian Curriculum: K-12 learning areas, WACE pathways, AUSMAT, ATAR standards, and official IBCC equivalence in Pakistan."
      );
    }

    // Refresh ScrollTrigger after component mount and DOM settlement
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="curriculum-root w-full pt-20">
      {/* Interactive Quick Jump Navigation Pill Tabs */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-[#7952C7]/15 py-3 px-6 sm:px-10 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto waen-custom-scroll max-w-full py-1">
          {[
            { label: "Framework", href: "#government-framework" },
            { label: "Pathways", href: "#education-pathways" },
            { label: "8 Learning Areas", href: "#learning-areas" },
            { label: "Integrated", href: "#integrated-learning" },
            { label: "Capabilities", href: "#general-capabilities" },
            { label: "Bookshelf", href: "#interactive-bookshelf" },
            { label: "WACE Table", href: "#wace-pathways-table" },
            { label: "Assessment (50/50)", href: "#assessment-section" },
            { label: "WACE vs AUSMAT", href: "#wace-vs-ausmat" },
            { label: "IBCC Equivalence", href: "#ibcc-equivalence" },
            { label: "Global Reach", href: "#global-opportunities" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold bg-white border border-[#7952C7]/20 text-[#605274] hover:text-[#432A73] hover:bg-[#EDE5FA] whitespace-nowrap transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* 01: Government-Established Framework */}
      <FrameworkSection />

      {/* 02: Education Pathways (Pinned 3D Horizontal Journey) */}
      <EducationPathway />

      {/* 03: The Eight Learning Areas (3D Cylindrical Scroll-Rotate Gallery) */}
      <LearningAreasCylinder />

      {/* 04: Integrated Learning (K to Year 6 Multi-Discipline Case Study) */}
      <IntegratedLearning />

      {/* 05: Seven General Capabilities (Constellation Layout) */}
      <GeneralCapabilities />

      {/* 06: Breadth Before Specialisation (Branching Pathway) */}
      <BreadthSpecialisation />

      {/* 07: WACE & AUSMAT Introduction (Deep Atmospheric Transition) */}
      <WaceAusmatIntro />

      {/* 08: 3D Interactive Academic Bookshelf (6 Animated Volumes) */}
      <CurriculumBookshelf />

      {/* 08B: WACE Subject Combinations Table (Authentic Page 7 Data Matrix) */}
      <WacePathwaysTable />

      {/* 09: Assessment, ATAR & Certification (50/50 Split Circle) */}
      <AssessmentExplainer />

      {/* 10: WACE versus AUSMAT (Side-by-Side Comparison Matrix) */}
      <WaceAusmatComparison />

      {/* 11: IBCC Equivalence (Certificate Journey for SSC & HSSC) */}
      <IbccEquivalence />

      {/* 12: Global Opportunities & Verified Scholarships */}
      <GlobalOpportunities />

      {/* 13: Final Call to Action */}
      <CurriculumCTA />
    </main>
  );
}
