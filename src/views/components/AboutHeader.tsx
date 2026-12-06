import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Globe, ShieldCheck, Users } from "lucide-react";

interface TabItem {
  id: string;
  label: string;
  path: string;
  icon: typeof Globe;
}

const TABS: TabItem[] = [
  {
    id: "waen",
    label: "Explore WAEN",
    path: "/what-is-waen/#/explore-waen",
    icon: Globe,
  },
  {
    id: "scsa",
    label: "Explore SCSA",
    path: "/what-is-scsa/",
    icon: ShieldCheck,
  },
  {
    id: "team",
    label: "CEO Message",
    path: "/ceo-message/",
    icon: Users,
  },
];

export default function AboutHeader() {
  const location = useLocation();

  const isCurrent = (path: string) => {
    if (path.includes("explore-waen")) {
      const hash = window.location.hash || location.hash;
      return (
        (location.pathname.startsWith("/what-is-waen") ||
          location.pathname.startsWith("/about")) &&
        (hash === "#/explore-waen" || hash === "#explore-waen")
      );
    }
    if (path.includes("what-is-scsa")) {
      return (
        location.pathname.startsWith("/what-is-scsa") ||
        location.pathname.startsWith("/scsa")
      );
    }
    if (path.includes("ceo-message")) {
      return location.pathname.startsWith("/ceo-message");
    }
    return false;
  };

  const handleTabClick = (path: string) => {
    if (path.includes("explore-waen")) {
      window.location.hash = "#/explore-waen";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed top-[112px] right-4 sm:right-6 z-40">
      <nav
        className="flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white/95 backdrop-blur-xl p-1 shadow-md shadow-purple-500/10"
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
                  ? "bg-gradient-to-br from-[#7d52b8] to-[#4c1d95] !text-white shadow-md shadow-purple-500/25"
                  : "text-gray-600 hover:bg-purple-50 hover:text-purple-900"
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${active ? "text-white" : "text-purple-600"}`} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
