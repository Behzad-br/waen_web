import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Metadata } from "../Pages";

export default function EducationPathwaysPage() {
  const location = useLocation();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const getHash = () => {
    if (location.hash) return location.hash;
    return "";
  };

  const iframeSrc = `/pathways/index.html${getHash()}`;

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
  }, [location.pathname, location.hash]);

  return (
    <div className="w-full min-h-screen bg-[#fffdf9] flex flex-col pt-[86px] overflow-x-hidden">
      <Metadata
        title="IBCC Equivalence & Pathways · Western Australia Education Network"
        description="Explore Western Australian Year 10 SSC and WACE HSSC equivalence pathways through IBCC in Pakistan."
        canonical="https://waen.com.au/pathways/"
      />
      <main className="flex-1 w-full overflow-hidden p-0 m-0">
        <iframe
          ref={iframeRef}
          src={iframeSrc}
          title="IBCC Equivalence Pathways - Western Australia Education Network"
          className="w-full border-0 block m-0 p-0"
          style={{
            height: "calc(100vh - 86px)",
            minHeight: "820px",
            width: "100%",
          }}
        />
      </main>
    </div>
  );
}
