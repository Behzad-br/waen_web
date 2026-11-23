import React from "react";

interface AustraliaFlagProps {
  className?: string;
  isWaving?: boolean;
}

export default function AustraliaFlag({ className = "", isWaving = false }: AustraliaFlagProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-[3px] select-none shadow-[0_8px_24px_rgba(0,0,0,0.35)] ${
        isWaving ? "flag-waving-left" : ""
      } ${className}`}
      style={{
        transformOrigin: "left center",
        backgroundColor: "#00247D",
      }}
    >
      {/* Authentic Australian National Flag SVG (1:2 ratio) */}
      <svg
        viewBox="0 0 1200 600"
        className="w-full h-full object-fill block"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Official National Flag of Australia"
      >
        <defs>
          <clipPath id="au-canton-clip">
            <rect x="0" y="0" width="600" height="300" />
          </clipPath>
        </defs>

        {/* Deep Royal Navy Field */}
        <rect width="1200" height="600" fill="#00247D" />

        {/* ── Canton: Authentic Union Jack (600x300) ── */}
        <g clipPath="url(#au-canton-clip)">
          {/* Blue Canton Base */}
          <rect x="0" y="0" width="600" height="300" fill="#00247D" />

          {/* St Andrew's White Saltire Diagonal Cross */}
          <path d="M0 0 L600 300 M600 0 L0 300" stroke="#FFFFFF" strokeWidth="60" />

          {/* St Patrick's Red Counterchanged Diagonal Cross */}
          <path d="M0 0 L300 150 M600 300 L300 150" stroke="#CF142B" strokeWidth="20" />
          <path d="M600 0 L300 150 M0 300 L300 150" stroke="#CF142B" strokeWidth="20" />

          {/* St George's White Cross */}
          <path d="M300 0 V300 M0 150 H600" stroke="#FFFFFF" strokeWidth="100" />

          {/* St George's Red Cross */}
          <path d="M300 0 V300 M0 150 H600" stroke="#CF142B" strokeWidth="60" />
        </g>

        {/* ── Lower Hoist: Commonwealth Star (7-pointed, Federation Star) ── */}
        <path
          d="M 300 360 L 317.18 414.32 L 370.36 393.89 L 338.61 441.19 L 387.74 470.03 L 330.96 474.69 L 339.05 531.09 L 300 489.6 L 260.95 531.09 L 269.04 474.69 L 212.26 470.03 L 261.39 441.19 L 229.64 393.89 L 282.82 414.32 Z"
          fill="#FFFFFF"
        />

        {/* ── Fly: Southern Cross Constellation ── */}
        {/* Gamma Crucis (top, 7-pointed) */}
        <path
          d="M 900 60 L 907.64 84.14 L 931.27 75.06 L 917.16 96.08 L 939 108.9 L 913.76 110.97 L 917.36 136.04 L 900 117.6 L 882.64 136.04 L 886.24 110.97 L 861 108.9 L 882.84 96.08 L 868.73 75.06 L 892.36 84.14 Z"
          fill="#FFFFFF"
        />

        {/* Beta Crucis (left, 7-pointed) */}
        <path
          d="M 750 225 L 757.64 249.14 L 781.27 240.06 L 767.16 261.08 L 789 273.9 L 763.76 275.97 L 767.36 301.04 L 750 282.6 L 732.64 301.04 L 736.24 275.97 L 711 273.9 L 732.84 261.08 L 718.73 240.06 L 742.36 249.14 Z"
          fill="#FFFFFF"
        />

        {/* Delta Crucis (right, 7-pointed) */}
        <path
          d="M 1030 175 L 1037.64 199.14 L 1061.27 190.06 L 1047.16 211.08 L 1069 223.9 L 1043.76 225.97 L 1047.36 251.04 L 1030 232.6 L 1012.64 251.04 L 1016.24 225.97 L 991 223.9 L 1012.84 211.08 L 998.73 190.06 L 1022.36 199.14 Z"
          fill="#FFFFFF"
        />

        {/* Alpha Crucis (bottom, 7-pointed) */}
        <path
          d="M 900 460 L 907.64 484.14 L 931.27 475.06 L 917.16 496.08 L 939 508.9 L 913.76 510.97 L 917.36 536.04 L 900 517.6 L 882.64 536.04 L 886.24 510.97 L 861 508.9 L 882.84 496.08 L 868.73 475.06 L 892.36 484.14 Z"
          fill="#FFFFFF"
        />

        {/* Epsilon Crucis (small, 5-pointed) */}
        <path
          d="M 960 306 L 966.21 321.46 L 982.83 322.58 L 970.04 333.26 L 974.11 349.42 L 960 340.56 L 945.89 349.42 L 949.96 333.26 L 937.17 322.58 L 953.79 321.46 Z"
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
