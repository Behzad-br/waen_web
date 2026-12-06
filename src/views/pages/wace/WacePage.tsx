import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Metadata } from "../../components/Pages";

export default function WacePage() {
  const location = useLocation();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const getHash = () => {
    if (location.pathname.includes("/ausmat") || location.pathname.includes("/wam")) {
      return "#ausmat";
    }
    if (location.hash) return location.hash;
    return "";
  };

  const iframeSrc = `/wace/index.html${getHash()}`;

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
    <div className="w-full min-h-screen bg-white flex flex-col pt-[86px] overflow-x-hidden">
      <Metadata
        title="WACE & AUSMAT · Western Australia Education Network"
        description="Explore WACE and AUSMAT pathways, assessment, ATAR ranking, and subject matrices for Pakistani students. Recognized qualifications and global opportunities."
        canonical="https://waen.com.au/wace/"
      />
      <main className="flex-1 w-full overflow-hidden p-0 m-0">
        <iframe
          ref={iframeRef}
          src={iframeSrc}
          title="WACE & AUSMAT - Western Australian Senior Secondary Education"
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
