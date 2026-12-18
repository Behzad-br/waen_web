/**
 * Data-driven illustrations used instead of photos on the Opportunities page.
 * Classes picked up by the scroll timeline:
 *   .v-draw  line draws itself        .v-pop  element pops in
 *   .v-bar   bar grows from the left
 * Endless loops (orbit, flow, pulse) are plain CSS.
 */

export type VisualId =
  | "branch-parents"
  | "fields"
  | "globe"
  | "plan"
  | "branch-students"
  | "university"
  | "atar"
  | "scholarship";

function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  solid,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  solid?: boolean;
}) {
  return (
    <g className="v-pop">
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={18}
        className={solid ? "v-box v-box--solid" : "v-box"}
      />
      <text x={x} y={sub ? y - 3 : y + 6} className={solid ? "v-title v-title--light" : "v-title"}>
        {title}
      </text>
      {sub && (
        <text x={x} y={y + 18} className={solid ? "v-sub v-sub--light" : "v-sub"}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Line({ d }: { d: string }) {
  return (
    <>
      <path d={d} pathLength={1} className="v-draw" />
      <path d={d} className="v-flow" />
    </>
  );
}

function Branch({
  source,
  options,
}: {
  source: [string, string];
  options: { title: string; sub: string }[];
}) {
  const gap = 400 / options.length;
  const ys = options.map((_, i) => 40 + gap * i + gap / 2);
  return (
    <>
      {ys.map((y) => (
        <Line key={y} d={`M132 240 C 190 240 180 ${y} 244 ${y}`} />
      ))}
      <circle cx="72" cy="240" r="78" className="v-ring v-pulse" />
      <Box x={72} y={240} w={124} h={96} title={source[0]} sub={source[1]} solid />
      {options.map((o, i) => (
        <Box key={o.title} x={360} y={ys[i]} w={232} h={Math.min(78, gap - 18)} title={o.title} sub={o.sub} />
      ))}
    </>
  );
}

function Fields() {
  const nodes = [
    { x: 240, y: 62, title: "Pre-Medical", sub: "Health sciences" },
    { x: 396, y: 240, title: "Engineering", sub: "Applied sciences" },
    { x: 240, y: 418, title: "Computer Sci.", sub: "Technology" },
    { x: 84, y: 240, title: "Business", sub: "Finance" },
  ];
  return (
    <>
      <circle cx="240" cy="240" r="170" className="v-orbit v-spin" />
      <circle cx="240" cy="240" r="116" className="v-orbit v-spin-back" />
      {nodes.map((n) => (
        <Line key={n.title} d={`M240 240 L${n.x} ${n.y}`} />
      ))}
      <circle cx="240" cy="240" r="68" className="v-ring v-pulse" />
      <g className="v-pop">
        <circle cx="240" cy="240" r="60" className="v-box v-box--solid" />
        <text x="240" y="236" className="v-title v-title--light">HSSC</text>
        <text x="240" y="257" className="v-sub v-sub--light">equivalence</text>
      </g>
      {nodes.map((n) => (
        <Box key={n.title} x={n.x} y={n.y} w={148} h={66} title={n.title} sub={n.sub} />
      ))}
    </>
  );
}

/** Dotted "land" that repeats every 280 units, so it can scroll forever and look like a turning globe. */
const landDots: [number, number][] = [];
for (let x = 0; x < 840; x += 14) {
  for (let y = 105; y <= 365; y += 14) {
    const k = ((x % 280) / 280) * Math.PI * 2;
    if (Math.sin(k * 2 + y * 0.045) + Math.cos(k * 3 - y * 0.07) > 0.55) landDots.push([x, y]);
  }
}

const routes = [
  { d: "M240 182 C 196 150 284 106 240 70", dur: "2.6s" },
  { d: "M283 267 C 360 286 392 332 385 390", dur: "3.1s" },
  { d: "M197 267 C 120 286 88 332 95 390", dur: "3.6s" },
];

function Destination({ x, y, title, sub, icon, plain }: { x: number; y: number; title: string; sub: string; icon: string; plain?: boolean }) {
  if (plain) {
    // icon only, no caption
    return (
      <g className="v-pop">
        <g className="g-card">
          <circle cx={x} cy={y} r="30" className="v-box" />
          <circle cx={x} cy={y} r="22" className="g-badge" />
          <path d={icon} transform={`translate(${x - 12} ${y - 12})`} className="g-icon" />
        </g>
      </g>
    );
  }
  return (
    <g className="v-pop">
      <g className="g-card">
        <rect x={x - 84} y={y - 28} width="168" height="56" rx="20" className="v-box" />
        <circle cx={x - 56} cy={y} r="18" className="g-badge" />
        <path d={icon} transform={`translate(${x - 68} ${y - 12})`} className="g-icon" />
        <text x={x - 30} y={y - 3} className="v-title g-left">{title}</text>
        <text x={x - 30} y={y + 15} className="v-sub g-left">{sub}</text>
      </g>
    </g>
  );
}

function Globe({ plain }: { plain?: boolean }) {
  return (
    <>
      <defs>
        <radialGradient id="opx-sea" cx="36%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#b998e6" />
          <stop offset="48%" stopColor="#6d45a6" />
          <stop offset="100%" stopColor="#2a1650" />
        </radialGradient>
        <radialGradient id="opx-halo">
          <stop offset="62%" stopColor="#8b62c4" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#8b62c4" stopOpacity="0" />
        </radialGradient>
        <clipPath id="opx-ball">
          <circle cx="240" cy="235" r="130" />
        </clipPath>
      </defs>

      <circle cx="240" cy="235" r="190" fill="url(#opx-halo)" className="g-breathe" />
      <ellipse cx="240" cy="235" rx="178" ry="52" transform="rotate(-16 240 235)" className="g-orbit" />

      <g className="v-pop">
        <circle cx="240" cy="235" r="130" fill="url(#opx-sea)" />
        <g clipPath="url(#opx-ball)">
          <g className="g-land">
            {landDots.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x - 170} cy={y} r="3.6" />
            ))}
          </g>
          <ellipse cx="195" cy="170" rx="70" ry="40" transform="rotate(-32 195 170)" className="g-shine" />
        </g>
        <circle cx="240" cy="235" r="130" className="g-rim" />
      </g>

      {/* front half of the orbit, with a satellite going round */}
      <path d="M62 235 A 178 52 0 0 0 418 235" transform="rotate(-16 240 235)" className="g-orbit g-orbit--front" />
      <g transform="rotate(-16 240 235)">
        <circle r="6" className="g-sat">
          <animateMotion dur="9s" repeatCount="indefinite" path="M62 235 A 178 52 0 0 0 418 235 A 178 52 0 0 0 62 235" />
        </circle>
      </g>

      {routes.map((r) => (
        <g key={r.d}>
          <path d={r.d} pathLength={1} className="v-draw g-route" />
          <g className="g-traveller">
            <circle r="11" className="g-glow" />
            <circle r="5" className="g-core" />
            <animateMotion dur={r.dur} repeatCount="indefinite" path={r.d} />
          </g>
        </g>
      ))}

      <circle cx="240" cy="235" r="62" className="g-wave v-pulse" />
      <g className="v-pop">
        <circle cx="240" cy="235" r="53" className="g-hub" />
        {plain ? (
          <path d="M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" transform="translate(240 235) scale(2.2) translate(-12 -12)" className="g-pin" />
        ) : (
          <>
            <path d="M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" transform="translate(228 195)" className="g-pin" />
            <text x="240" y="244" className="v-title">Pakistan</text>
            <text x="240" y="262" className="v-sub">start here</text>
          </>
        )}
      </g>

      <Destination plain={plain} x={240} y={plain ? 60 : 42} title="Worldwide" sub="Universities" icon="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20" />
      <Destination plain={plain} x={385} y={plain ? 400 : 418} title="Australia" sub="Universities" icon="M2 9l10-5 10 5-10 5L2 9Zm4 2.5V17c3 2.6 9 2.6 12 0v-5.5M22 9v6" />
      <Destination plain={plain} x={95} y={plain ? 400 : 418} title="Scholarships" sub="Eligible awards" icon="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.5-1L7 22l5-3 5 3-1.5-8" />
    </>
  );
}

function Plan() {
  const steps = [
    { x: 70, y: 408, title: "Year 9", sub: "Explore" },
    { x: 154, y: 322, title: "Year 10", sub: "Choose" },
    { x: 240, y: 236, title: "Year 11", sub: "Subjects" },
    { x: 326, y: 150, title: "Year 12", sub: "WACE" },
    { x: 404, y: 62, title: "University", sub: "Your goal" },
  ];
  return (
    <>
      <Line d="M70 408 L154 322 L240 236 L326 150 L404 62" />
      {steps.map((s, i) => (
        <Box key={s.title} x={s.x} y={s.y} w={128} h={62} title={s.title} sub={s.sub} solid={i === steps.length - 1} />
      ))}
      <g className="v-float">
        <path d="M110 120 l62 -26 62 26 -62 26z" className="v-cap" />
        <path d="M138 135 v28 c18 14 50 14 68 0 v-28" className="v-capline" />
        <path d="M234 120 v38" className="v-capline" />
      </g>
    </>
  );
}

function University() {
  const checks = ["HSSC equivalence", "Subject combination", "Merit criteria", "Admission test / MDCAT*"];
  return (
    <>
      <Line d="M90 150 L240 56 L390 150 Z" />
      <Line d="M104 262 L376 262" />
      {[132, 196, 260, 324].map((x) => (
        <rect key={x} x={x} y="164" width="24" height="86" rx="6" className="v-column v-pop" />
      ))}
      <circle cx="240" cy="112" r="18" className="v-dot v-pop" />
      {checks.map((c, i) => {
        const y = 306 + i * 44;
        return (
          <g className="v-pop" key={c}>
            <rect x="96" y={y - 18} width="288" height="36" rx="18" className="v-box" />
            <circle cx="118" cy={y} r="11" className="v-dot" />
            <path d={`M112 ${y} l4 5 8 -9`} className="v-tick" />
            <text x="142" y={y + 5} className="v-sub v-sub--left">{c}</text>
          </g>
        );
      })}
    </>
  );
}

function Atar() {
  const arc = "M96 270 A 144 144 0 0 1 384 270";
  return (
    <>
      <path d={arc} className="v-track" />
      <path d={arc} pathLength={1} className="v-draw v-draw--thick" />
      <g className="v-needle">
        <line x1="240" y1="270" x2="240" y2="160" className="v-needleline" />
      </g>
      <circle cx="240" cy="270" r="14" className="v-dot" />
      <text x="240" y="322" className="v-big">ATAR</text>
      <text x="240" y="348" className="v-sub">university admission ranking</text>
      <Box x={130} y={420} w={180} h={62} title="Australia" sub="Universities" solid />
      <Box x={350} y={420} w={180} h={62} title="International" sub="Institutions" />
    </>
  );
}

function Scholarship() {
  return (
    <>
      <circle cx="240" cy="150" r="118" className="v-orbit v-spin" />
      <g className="v-float">
        <path d="M204 210 l-26 78 34 -12 20 30 18 -82z" className="v-ribbon" />
        <path d="M276 210 l26 78 -34 -12 -20 30 -18 -82z" className="v-ribbon" />
        <circle cx="240" cy="148" r="80" className="v-box v-box--solid" />
        <circle cx="240" cy="148" r="64" className="v-medalring" />
        <path d="M240 108 l12 26 28 3 -21 19 6 28 -25 -15 -25 15 6 -28 -21 -19 28 -3z" className="v-star" />
      </g>
      {[
        { y: 352, w: 340, label: "Substantial tuition support" },
        { y: 426, w: 210, label: "Partial fee reductions" },
      ].map((b) => (
        <g key={b.label}>
          <text x="70" y={b.y - 16} className="v-sub v-sub--left">{b.label}</text>
          <rect x="70" y={b.y} width="340" height="16" rx="8" className="v-barbg" />
          <rect x="70" y={b.y} width={b.w} height="16" rx="8" className="v-bar" />
        </g>
      ))}
    </>
  );
}

const labels: Record<VisualId, string> = {
  "branch-parents": "After Year 10: WACE, FSc or ICS, and other intermediate pathways",
  fields: "HSSC equivalence leading to medical, engineering, computer science and business degrees",
  globe: "Pathways from Pakistan to Australia and universities worldwide",
  plan: "Planning from Year 9 to university",
  "branch-students": "Student options after Year 10",
  university: "Requirements for Pakistani university admission",
  atar: "ATAR supporting Australian and international admissions",
  scholarship: "University scholarships and fee reductions",
};

/** plain: the globe without any captions (used on the WA Curriculum page) */
export default function OpportunityVisual({ id, plain }: { id: VisualId; plain?: boolean }) {
  return (
    <div className="opx-visual" data-visual>
      <svg viewBox="0 0 480 480" {...(plain ? { "aria-hidden": true } : { role: "img", "aria-label": labels[id] })}>
        {id === "branch-parents" && (
          <Branch
            source={["Year 10", "SSC equiv."]}
            options={[
              { title: "WACE Years 11–12", sub: "Western Australian system" },
              { title: "FSc or ICS", sub: "Pakistani intermediate" },
              { title: "Other Pathways", sub: "HSSC-level programmes" },
            ]}
          />
        )}
        {id === "branch-students" && (
          <Branch
            source={["Year 10", "Completed"]}
            options={[
              { title: "WACE Years 11–12", sub: "Senior secondary" },
              { title: "FSc Pre-Med / Pre-Eng", sub: "Intermediate pathways" },
              { title: "ICS", sub: "Computer science studies" },
              { title: "Other HSSC", sub: "Academic streams" },
            ]}
          />
        )}
        {id === "fields" && <Fields />}
        {id === "globe" && <Globe plain={plain} />}
        {id === "plan" && <Plan />}
        {id === "university" && <University />}
        {id === "atar" && <Atar />}
        {id === "scholarship" && <Scholarship />}
      </svg>
      {id === "university" && <p className="opx-visual-note">*MDCAT applies to medical and dental admissions.</p>}
    </div>
  );
}

/** Small looping icon on each WACE pathway card. */
export function PathwayIcon({ index }: { index: number }) {
  return (
    <svg className="opx-picon" viewBox="0 0 120 120" aria-hidden="true">
      {index === 0 && <path className="pi-pulse" pathLength={1} d="M6 64 H34 L46 32 L62 94 L76 48 L84 64 H114" />}
      {index === 1 && (
        <g className="pi-gear">
          <circle cx="60" cy="60" r="30" />
          <circle cx="60" cy="60" r="11" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="60" y1="18" x2="60" y2="30" transform={`rotate(${a} 60 60)`} />
          ))}
        </g>
      )}
      {index === 2 && (
        <>
          <path d="M38 34 L14 60 L38 86" />
          <path d="M82 34 L106 60 L82 86" />
          <path className="pi-blink" d="M70 28 L50 92" />
        </>
      )}
      {index === 3 && (
        <>
          {[
            [18, 70],
            [48, 52],
            [78, 28],
          ].map(([x, y], i) => (
            <rect key={x} className="pi-bar" style={{ animationDelay: `${i * 0.25}s` }} x={x} y={y} width="22" height={104 - y} rx="6" />
          ))}
        </>
      )}
    </svg>
  );
}
