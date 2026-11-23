import React, { useEffect } from "react";

export default function ScsaJourneyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: "140px",
        left: 0,
        right: 0,
        bottom: 0,
        width: "100vw",
        height: "calc(100vh - 140px)",
        overflow: "hidden",
        backgroundColor: "#faf8ff",
        zIndex: 20,
      }}
    >
      <iframe
        src="/scsa/index.html"
        title="School Curriculum and Standards Authority (SCSA) - Western Australia"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          display: "block",
        }}
      />
    </div>
  );
}
