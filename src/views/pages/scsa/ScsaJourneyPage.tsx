import React, { useEffect } from "react";

export default function ScsaJourneyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const prevBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = "#ffffff";
    return () => {
      document.body.style.backgroundColor = prevBg;
    };
  }, []);

  return (
    <div
      className="w-full bg-[#faf8ff] pt-[86px]"
      style={{
        minHeight: "100vh",
      }}
    >
      <iframe
        src="/scsa/index.html"
        title="School Curriculum and Standards Authority (SCSA) - Western Australia"
        style={{
          width: "100%",
          height: "calc(100vh - 86px)",
          border: "none",
          display: "block",
        }}
      />
    </div>
  );
}
