import React from "react";
import { brandColors } from "../data/waenData";

export default function SectionLabel({ label, index, align = "center" }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 mb-4 ${
        align === "left"
          ? "self-start"
          : align === "center"
          ? "mx-auto justify-center"
          : "self-end"
      }`}
    >
      {index && (
        <span
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0 shadow-sm"
          style={{ background: brandColors.deepPlum }}
        >
          {index}
        </span>
      )}
      <span
        className="text-xs font-extrabold tracking-widest uppercase"
        style={{ color: brandColors.mainPurple }}
      >
        {label}
      </span>
    </div>
  );
}
