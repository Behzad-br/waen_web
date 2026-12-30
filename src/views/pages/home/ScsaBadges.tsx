import type { ReactNode } from "react";

// Round purple emblems for the four SCSA responsibilities on the home page.
// Drawn as inline SVG so they stay sharp at any size and need no image files.

/** Gradients shared by all four badges. Render once, anywhere inside the section. */
export function BadgeDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sxBadgeRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9b6fd6" />
          <stop offset="1" stopColor="#4a2480" />
        </linearGradient>
        <radialGradient id="sxBadgeFace" cx="0.5" cy="0.38" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e9dcf9" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" focusable="false" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="80" cy="80" r="77" fill="url(#sxBadgeRing)" />
      <circle cx="80" cy="80" r="69" fill="url(#sxBadgeFace)" />
      <circle cx="80" cy="80" r="64" fill="none" stroke="#5b3490" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="1.5 4.5" />
      {children}
    </svg>
  );
}

export function CurriculumBadge() {
  return (
    <Frame>
      {/* open book */}
      <path d="M80 118C66 107 48 105 33 109V64C48 60 66 62 80 72Z" fill="#fff" stroke="#5b3490" strokeWidth="3.4" />
      <path d="M80 118C94 107 112 105 127 109V64C112 60 94 62 80 72Z" fill="#f4edfd" stroke="#5b3490" strokeWidth="3.4" />
      <path d="M43 77C53 75 62 77 70 81M43 88C53 86 62 88 70 92M43 99C53 97 62 99 70 103" fill="none" stroke="#b79be0" strokeWidth="3" />
      <path d="M117 77C107 75 98 77 90 81M117 88C107 86 98 88 90 92M117 99C107 97 98 99 90 103" fill="none" stroke="#b79be0" strokeWidth="3" />
      {/* graduation cap */}
      <path d="M80 26 108 38 80 50 52 38Z" fill="#5b3490" />
      <path d="M65 46v10c7 6 23 6 30 0V46L80 52Z" fill="#7d52b8" />
      <path d="M108 38v14" fill="none" stroke="#b38b4d" strokeWidth="3" />
      <circle cx="108" cy="55" r="3.2" fill="#b38b4d" />
    </Frame>
  );
}

export function ExaminationBadge() {
  return (
    <Frame>
      {/* exam paper with ticked lines */}
      <rect x="38" y="32" width="58" height="78" rx="7" fill="#fff" stroke="#5b3490" strokeWidth="3.4" />
      <rect x="53" y="26" width="28" height="12" rx="4" fill="#5b3490" />
      <path d="M48 56l4.5 4.5L61 51M48 74l4.5 4.5L61 69M48 92l4.5 4.5L61 87" fill="none" stroke="#7d52b8" strokeWidth="3.4" />
      <path d="M68 55h18M68 73h18M68 91h14" fill="none" stroke="#b79be0" strokeWidth="3.4" />
      {/* stopwatch */}
      <circle cx="109" cy="100" r="23" fill="#5b3490" />
      <circle cx="109" cy="100" r="17.5" fill="#fff" />
      <path d="M109 100V88M109 100l8 5" fill="none" stroke="#5b3490" strokeWidth="3.4" />
      <rect x="104" y="70" width="10" height="6" rx="2" fill="#5b3490" />
      <path d="M109 76v2" stroke="#5b3490" strokeWidth="3" />
    </Frame>
  );
}

export function CertificationBadge() {
  return (
    <Frame>
      {/* certificate */}
      <rect x="30" y="38" width="100" height="68" rx="7" fill="#fff" stroke="#5b3490" strokeWidth="3.4" />
      <rect x="38" y="46" width="84" height="52" rx="3" fill="none" stroke="#b79be0" strokeWidth="1.8" />
      <path d="M50 60h60" fill="none" stroke="#5b3490" strokeWidth="4" />
      <path d="M50 72h40M50 83h30" fill="none" stroke="#b79be0" strokeWidth="3.4" />
      {/* ribbon and seal */}
      <path d="M97 98 91 128l15-8 15 8-6-30Z" fill="#7d52b8" />
      <circle cx="106" cy="92" r="15" fill="#5b3490" />
      <circle cx="106" cy="92" r="10.5" fill="none" stroke="#fff" strokeWidth="1.8" />
      <path d="m100 92 4 4 8-8" fill="none" stroke="#fff" strokeWidth="3.2" />
    </Frame>
  );
}

export function DevelopmentBadge() {
  return (
    <Frame>
      {/* growth bars */}
      <rect x="38" y="84" width="20" height="32" rx="4" fill="#b79be0" />
      <rect x="70" y="66" width="20" height="50" rx="4" fill="#7d52b8" />
      <rect x="102" y="48" width="20" height="68" rx="4" fill="#5b3490" />
      <path d="M32 120h96" fill="none" stroke="#5b3490" strokeWidth="3.4" />
      {/* rising arrow */}
      <path d="M36 70 64 52l18 6 34-26" fill="none" stroke="#b38b4d" strokeWidth="4" />
      <path d="M104 30h14v14" fill="none" stroke="#b38b4d" strokeWidth="4" />
    </Frame>
  );
}
