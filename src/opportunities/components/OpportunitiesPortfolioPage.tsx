import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Metadata } from "../../components/Pages";

export default function OpportunitiesPortfolioPage() {
  const location = useLocation();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const getHash = () => {
    if (location.pathname.includes("/parents")) return "#parents";
    if (location.pathname.includes("/students")) return "#students";
    if (location.pathname.includes("/faqs")) return "#faq";
    return "";
  };

  const iframeSrc = `/opportunities/index.html${getHash()}`;

  useEffect(() => {
    window.scrollTo(0, 0);
    const hash = getHash();
    if (hash && iframeRef.current?.contentWindow) {
      try {
        iframeRef.current.contentWindow.location.hash = hash;
      } catch (e) {
        // Cross-origin fallback
      }
    }
  }, [location.pathname]);

  return (
    <div className="w-full min-h-screen bg-[#faf9fb] flex flex-col pt-[86px] overflow-x-hidden">
      <Metadata
        title="Opportunities · Western Australian Education Network"
        description="Explore Western Australian education pathways after Year 10, WACE, and university options in Pakistan and internationally. Advice for parents and students."
        canonical="https://waen.com.au/opportunities/"
      />
      
      <main className="flex-1 w-full overflow-hidden p-0 m-0">
        <iframe
          ref={iframeRef}
          src={iframeSrc}
          title="WAEN Opportunities Portfolio"
          className="w-full border-0 block m-0 p-0"
          style={{
            height: "calc(100vh - 86px)",
            minHeight: "780px",
            width: "100%",
          }}
        />
      </main>
    </div>
  );
}
