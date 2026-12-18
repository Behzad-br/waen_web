import { Link, useLocation } from "react-router-dom";
import { BookOpen, ClipboardCheck, LayoutGrid, Route } from "lucide-react";

/* Tabs for the four WA Curriculum pages, styled like the About tabs (AboutHeader). */
export const CURRICULUM_TABS = [
  { id: "overview", label: "Curriculum Overview", path: "/curriculum/", icon: BookOpen },
  { id: "pathways", label: "Education Pathways", path: "/curriculum/education-pathways/", icon: Route },
  { id: "areas", label: "Learning Areas", path: "/curriculum/learning-areas/", icon: LayoutGrid },
  { id: "assessment", label: "Assessment & Grading", path: "/curriculum/assessment-grading/", icon: ClipboardCheck },
] as const;

const trim = (path: string) => path.replace(/\/+$/, "");

export default function CurriculumHeader() {
  const { pathname } = useLocation();

  return (
    <div className="fixed top-[112px] right-4 sm:right-6 z-40">
      <nav
        className="flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white/95 backdrop-blur-xl p-1 shadow-md shadow-purple-500/10"
        aria-label="WA Curriculum Sections"
      >
        {CURRICULUM_TABS.map((tab) => {
          const active = trim(pathname) === trim(tab.path);
          const Icon = tab.icon;

          return (
            <Link
              key={tab.id}
              to={tab.path}
              title={tab.label}
              aria-label={tab.label}
              aria-current={active ? "page" : undefined}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={`group flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                active
                  ? "bg-gradient-to-br from-[#7d52b8] to-[#4c1d95] !text-white shadow-md shadow-purple-500/25"
                  : "text-gray-600 hover:bg-purple-50 hover:text-purple-900"
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${active ? "text-white" : "text-purple-600"}`} />
              <span className={active ? "" : "hidden md:inline"}>{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
