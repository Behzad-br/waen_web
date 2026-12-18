/* One animated illustration for each stage of the pathway. */

const Spark = ({ x, y, delay }: { x: number; y: number; delay: number }) => (
  <path className="sa-spark" style={{ animationDelay: `${delay}s` }} d={`M${x} ${y - 9}l2.5 6.500 6.500 2.500-6.500 2.500-2.500 6.500-2.500-6.500-6.500-2.500 6.500-2.500z`} fill="#c9a468" />
);

const Label = ({ x, y, w, text, delay = 0 }: { x: number; y: number; w: number; text: string; delay?: number }) => (
  <g className="sa-bob" style={{ animationDelay: `${delay}s` }}>
    <rect x={x - w / 2} y={y - 15} width={w} height="30" rx="15" fill="#fff" stroke="#e2d3f7" strokeWidth="1.5" />
    <text x={x} y={y + 4.500} textAnchor="middle" className="sa-text" fill="#4c1d95">{text}</text>
  </g>
);

/* Kindergarten–Year 8: blocks drop in and build a foundation */
function Foundations() {
  const blocks = [
    { x: 92, y: 214, label: "A", fill: "#7d52b8" },
    { x: 168, y: 214, label: "B", fill: "#c9a468" },
    { x: 244, y: 214, label: "C", fill: "#5b3490" },
    { x: 130, y: 144, label: "1", fill: "#9b78cc" },
    { x: 206, y: 144, label: "2", fill: "#4c1d95" },
    { x: 168, y: 74, label: "3", fill: "#b38b4d" },
  ];
  return (
    <>
      <ellipse cx="200" cy="290" rx="150" ry="12" fill="#5b3490" opacity="0.12" />
      {blocks.map((b, i) => (
        <g className="sa-drop" style={{ animationDelay: `${i * 0.35}s` }} key={b.label}>
          <rect x={b.x} y={b.y} width="66" height="66" rx="14" fill={b.fill} />
          <rect x={b.x + 7} y={b.y + 7} width="52" height="52" rx="10" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
          <text x={b.x + 33} y={b.y + 44} textAnchor="middle" className="sa-big" fill="#fff">{b.label}</text>
        </g>
      ))}
      <Label x={70} y={76} w={96} text="Literacy" />
      <Label x={326} y={112} w={108} text="Numeracy" delay={-1.2} />
      <Label x={322} y={48} w={104} text="Creativity" delay={-2} />
      <Spark x={118} y={128} delay={0} />
      <Spark x={296} y={176} delay={-0.7} />
      <Spark x={262} y={70} delay={-1.3} />
    </>
  );
}

/* Years 9–10: a compass turns while paths branch out */
function Exploring() {
  return (
    <>
      {["M200 170C130 170 120 70 62 70", "M200 170C270 170 280 70 338 70", "M200 170C130 170 120 280 62 280", "M200 170C270 170 280 280 338 280"].map((d, i) => (
        <g key={d}>
          <path className="sa-dash" d={d} fill="none" stroke="#b9a2e0" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 9" />
          <circle r="6" fill="#c9a468">
            <animateMotion dur="2.800s" begin={`${i * 0.7}s`} repeatCount="indefinite" path={d} />
          </circle>
        </g>
      ))}
      <circle className="sa-pulse" cx="200" cy="170" r="88" fill="#7d52b8" opacity="0.18" />
      <circle cx="200" cy="170" r="76" fill="#fff" stroke="#5b3490" strokeWidth="10" />
      <circle cx="200" cy="170" r="58" fill="none" stroke="#d9c9f2" strokeWidth="3" strokeDasharray="2 13.200" strokeLinecap="round" />
      <g className="sa-needle">
        <path d="M200 116l15 54h-30z" fill="#5b3490" />
        <path d="M200 224l-15-54h30z" fill="#c9a468" />
      </g>
      <circle cx="200" cy="170" r="8" fill="#fff" stroke="#35195c" strokeWidth="4" />
      <Label x={70} y={66} w={104} text="Interests" />
      <Label x={326} y={66} w={124} text="Independence" delay={-0.8} />
      <Label x={84} y={284} w={160} text="Analytical Thinking" delay={-1.6} />
      <Label x={330} y={284} w={112} text="Confidence" delay={-2.4} />
    </>
  );
}

/* WACE: the certificate writes itself, then opens three pathways */
function Qualification() {
  return (
    <>
      <g className="sa-bob">
        <rect x="92" y="62" width="216" height="154" rx="16" fill="#fff" stroke="#5b3490" strokeWidth="4" />
        <rect x="104" y="74" width="192" height="130" rx="10" fill="none" stroke="#c9a468" strokeWidth="1.500" />
        <text x="200" y="112" textAnchor="middle" className="sa-big" fill="#35195c">WACE</text>
        {[
          [136, 134, 128],
          [152, 150, 96],
          [136, 176, 74],
        ].map(([x, y, w], i) => (
          <path key={y} className="sa-write" style={{ animationDelay: `${i * 0.4}s` }} d={`M${x} ${y}h${w}`} pathLength={1} stroke="#b9a2e0" strokeWidth="6" strokeLinecap="round" />
        ))}
        <path d="M252 188l-8 40 16-10 16 10-8-40z" fill="#8d6a35" />
        <circle cx="260" cy="182" r="19" fill="#e8b957" />
        <path d="M251 182l6 6 12-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="sa-bob" style={{ animationDelay: "-1.500s" }}>
        <path d="M92 28l52 19-52 19-52-19z" fill="#35195c" />
        <path d="M62 56v17c14 12 46 12 60 0V56l-30 11z" fill="#5b3490" />
        <path d="M137 50v26" stroke="#c9a468" strokeWidth="3" strokeLinecap="round" />
        <circle cx="137" cy="79" r="5" fill="#c9a468" />
      </g>
      {["M200 222V250H72V268", "M200 222V268", "M200 222V250H328V268"].map((d) => (
        <path key={d} className="sa-dash" d={d} fill="none" stroke="#a589cf" strokeWidth="3" strokeDasharray="7 7" />
      ))}
      <Label x={72} y={290} w={108} text="University" />
      <Label x={200} y={290} w={104} text="Vocational" delay={-1} />
      <Label x={328} y={290} w={122} text="Employment" delay={-2} />
      <Spark x={332} y={78} delay={-0.4} />
      <Spark x={56} y={152} delay={-1.1} />
    </>
  );
}

/* AUSMAT: a one-year ring fills while a rocket heads to university */
function Accelerated() {
  const climb = "M164 164C170 112 200 92 244 104";
  return (
    <>
      <circle cx="112" cy="222" r="70" fill="#fff" stroke="#ece3fb" strokeWidth="16" />
      <circle className="sa-year" cx="112" cy="222" r="70" fill="none" stroke="#5b3490" strokeWidth="16" strokeLinecap="round" pathLength={1} transform="rotate(-90 112 222)" />
      <text x="112" y="226" textAnchor="middle" className="sa-huge" fill="#35195c">1</text>
      <text x="112" y="252" textAnchor="middle" className="sa-text" fill="#8d6a35">YEAR</text>
      <path className="sa-dash" d={climb} fill="none" stroke="#c9a468" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 9" />
      <g>
        <path d="M16 0C8-10-6-10-14-7v14C-6 10 8 10 16 0z" fill="#5b3490" />
        <path d="M-9-8l-9-7 3 11zM-9 8l-9 7 3-11z" fill="#c9a468" />
        <circle cx="2" r="3.500" fill="#fff" />
        <path className="sa-flame" d="M-15-5l-15 5 15 5z" fill="#f0a63c" />
        <animateMotion dur="3.200s" repeatCount="indefinite" rotate="auto" path={climb} />
      </g>
      <g>
        <path d="M244 100l58-38 58 38z" fill="#35195c" />
        <rect x="252" y="100" width="100" height="62" fill="#fff" stroke="#5b3490" strokeWidth="3" />
        {[262, 284, 308, 330].map((x) => (
          <rect key={x} x={x} y="110" width="10" height="52" rx="3" fill="#9b78cc" />
        ))}
        <rect x="240" y="162" width="124" height="11" rx="4" fill="#c9a468" />
        <path d="M302 62V34" stroke="#35195c" strokeWidth="3" />
        <path className="sa-flag" d="M303 35h28l-7 8 7 8h-28z" fill="#e8b957" />
      </g>
      <Label x={302} y={200} w={112} text="University" />
      <Label x={292} y={270} w={212} text="Australia and internationally" delay={-1.4} />
      <Spark x={76} y={78} delay={0} />
      <Spark x={190} y={54} delay={-0.8} />
      <Spark x={368} y={238} delay={-1.5} />
    </>
  );
}

const scenes = {
  k8: { Scene: Foundations, label: "Building blocks stacking into a strong foundation" },
  y910: { Scene: Exploring, label: "A compass exploring different directions" },
  wace: { Scene: Qualification, label: "The WACE qualification leading to university, vocational education and employment" },
  ausmat: { Scene: Accelerated, label: "A one-year pathway leading to university" },
};

export default function StageArt({ id }: { id: string }) {
  const { Scene, label } = scenes[id as keyof typeof scenes];
  return (
    <svg className="sa" viewBox="0 0 400 330" role="img" aria-label={label}>
      <Scene />
    </svg>
  );
}
