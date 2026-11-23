import React from "react";

interface PakistanFlagProps {
  className?: string;
  isWaving?: boolean;
}

export default function PakistanFlag({ className = "", isWaving = false }: PakistanFlagProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-[3px] select-none shadow-[0_8px_24px_rgba(0,0,0,0.35)] ${
        isWaving ? "flag-waving-right" : ""
      } ${className}`}
      style={{
        transformOrigin: "right center",
        backgroundColor: "#065F46",
      }}
    >
      {/* Authentic Pakistani National Flag SVG (2:3 ratio) */}
      <svg
        viewBox="0 0 900 600"
        className="w-full h-full object-fill block"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Official National Flag of Pakistan"
      >
        <defs>
          <mask id="pak-crescent-mask">
            {/* White reveals everything */}
            <rect width="900" height="600" fill="#FFFFFF" />
            {/* Inner circle cuts out the crescent inner arc */}
            <circle cx="588" cy="274.5" r="162" fill="#000000" />
          </mask>
        </defs>

        {/* ── Hoist: Pure White Vertical Stripe (1/4 width) ── */}
        <rect x="0" y="0" width="225" height="600" fill="#FFFFFF" />

        {/* ── Fly: Official Deep Forest Pakistan Green Field (3/4 width) ── */}
        <rect x="225" y="0" width="675" height="600" fill="#065F46" />

        {/* ── Crescent: Outer circle masked by inner offset circle ── */}
        <circle
          cx="562.5"
          cy="300"
          r="180"
          fill="#FFFFFF"
          mask="url(#pak-crescent-mask)"
        />

        {/* ── 5-Pointed Star: Tilted at 45° with one point directed to upper fly ── */}
        <path
          d="M 664.43 195.57 L 648.07 233.87 L 675.46 265.24 L 633.99 261.52 L 612.61 297.26 L 603.33 256.67 L 562.74 247.39 L 598.48 226.01 L 594.76 184.54 L 626.13 211.93 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Dynamic Fabric Sheen & Wind Shadow */}
      <div
        className={`absolute inset-0 pointer-events-none mix-blend-overlay ${
          isWaving ? "flag-sheen-active" : ""
        }`}
        style={{
          background:
            "linear-gradient(105deg, rgba(255,255,255,0) 35%, rgba(255,255,255,0.45) 50%, rgba(0,0,0,0.18) 58%, rgba(255,255,255,0) 70%)",
          backgroundSize: "260% 100%",
        }}
      />
    </div>
  );
}
