import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Users, GraduationCap, HelpCircle, ArrowLeft, Sparkles } from "lucide-react";

interface TabItem {
  id: string;
  label: string;
  path: string;
  icon: typeof Users;
  tag: string;
}

const TABS: TabItem[] = [
  {
    id: "overview",
    label: "Overview",
    path: "/opportunities/",
    icon: Sparkles,
    tag: "Portfolio",
  },
  {
    id: "parents",
    label: "For Parents",
    path: "/opportunities/parents/",
    icon: Users,
    tag: "01-04 Pathways",
  },
  {
    id: "students",
    label: "For Students",
    path: "/opportunities/students/",
    icon: GraduationCap,
    tag: "01-05 Journey",
  },
  {
    id: "faqs",
    label: "FAQs",
    path: "/opportunities/faqs/",
    icon: HelpCircle,
    tag: "15 Questions",
  },
];

export default function OpportunitiesHeader() {
  const location = useLocation();

  const isCurrent = (path: string) => {
    if (path === "/opportunities/") {
      return (
        location.pathname === "/opportunities" ||
        location.pathname === "/opportunities/"
      );
    }
    return (
      location.pathname === path ||
      location.pathname === path.replace(/\/$/, "") ||
      location.pathname.startsWith(path.replace(/\/$/, ""))
    );
  };

  return (
    <header className="sticky top-[86px] z-30 w-full border-b border-purple-100/70 bg-white/85 backdrop-blur-xl transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Back / Context */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-purple-700 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back to Home</span>
          </Link>
          <div className="h-4 w-px bg-purple-200" />
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#6b38fb] shadow-[0_0_8px_#6b38fb]" />
            <span className="text-xs font-black uppercase tracking-widest text-[#24133f]">
              WAEN OPPORTUNITIES
            </span>
          </div>
        </div>

        {/* Center: The 3 Main Opportunities Pages */}
        <nav
          className="flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-purple-50/70 p-1 shadow-inner"
          aria-label="Opportunities Sections"
        >
          {TABS.map((tab) => {
            const active = isCurrent(tab.path);
            const Icon = tab.icon;

            return (
              <Link
                key={tab.id}
                to={tab.path}
                className={`group flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                  active
                    ? "bg-[#6b38fb] text-white shadow-md shadow-purple-500/25"
                    : "text-gray-600 hover:bg-white hover:text-purple-900"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? "text-white" : "text-purple-600"}`} />
                <span>{tab.label}</span>
                <span
                  className={`hidden md:inline rounded-full px-1.5 py-0.2 text-[9.5px] font-semibold ${
                    active ? "bg-white/20 text-white" : "bg-purple-100 text-purple-700"
                  }`}
                >
                  {tab.tag}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

