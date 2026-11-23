import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Globe, ShieldCheck, Users, ArrowLeft } from "lucide-react";

interface TabItem {
  id: string;
  label: string;
  path: string;
  icon: typeof Globe;
  tag: string;
}

const TABS: TabItem[] = [
  {
    id: "waen",
    label: "Explore WAEN",
    path: "/what-is-waen/",
    icon: Globe,
    tag: "01 Network",
  },
  {
    id: "scsa",
    label: "Explore SCSA",
    path: "/what-is-scsa/",
    icon: ShieldCheck,
    tag: "02 Authority",
  },
  {
    id: "team",
    label: "Our Team",
    path: "/our-team/",
    icon: Users,
    tag: "03 Leadership",
  },
];

export default function AboutHeader() {
  const location = useLocation();

  const isCurrent = (path: string) => {
    if (path === "/what-is-waen/") {
      return (
        location.pathname.startsWith("/what-is-waen") ||
        location.pathname.startsWith("/about")
      );
    }
    if (path === "/what-is-scsa/") {
      return (
        location.pathname.startsWith("/what-is-scsa") ||
        location.pathname.startsWith("/scsa")
      );
    }
    if (path === "/our-team/") {
      return (
        location.pathname.startsWith("/our-team") ||
        location.pathname.startsWith("/team")
      );
    }
    return false;
  };

  const handleTabClick = (path: string) => {
    if (path === "/what-is-waen/") {
      window.dispatchEvent(new CustomEvent("resetAboutHome"));
      if (window.location.hash) {
        window.history.replaceState(null, "", "/what-is-waen/");
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-[86px] z-30 w-full border-b border-purple-100/70 bg-white/90 backdrop-blur-xl transition-all duration-300">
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
              ABOUT WAEN
            </span>
          </div>
        </div>

        {/* Center: The 3 Main About Pages Pills */}
        <nav
          className="flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-purple-50/70 p-1 shadow-inner"
          aria-label="About Sections"
        >
          {TABS.map((tab) => {
            const active = isCurrent(tab.path);
            const Icon = tab.icon;

            return (
              <Link
                key={tab.id}
                to={tab.path}
                onClick={() => handleTabClick(tab.path)}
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
