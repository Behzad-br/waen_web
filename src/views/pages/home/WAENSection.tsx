import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import { gsap, ScrollTrigger } from '../../../controllers/motion';

interface Pillar {
  number: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  href: string;
  linkText: string;
  pills?: string[];
}

const fourPillars: Pillar[] = [
  {
    number: '01',
    badge: '01 · OFFICIAL AFFILIATION',
    title: 'Official SCSA Affiliation',
    description: 'The official & only affiliate of SCSA & Government of Western Australia from Pakistan.',
    image: '/assets/service-curriculum.webp',
    href: '/what-is-scsa/',
    linkText: 'Explore SCSA Standards',
  },
  {
    number: '02',
    badge: '02 · EXCLUSIVE PAKISTAN',
    title: 'Exclusive Pakistan Representation',
    description: 'The official & only affiliate of SCSA & Government of Western Australia from Pakistan.',
    image: '/assets/service-language.webp',
    href: '/what-is-waen/',
    linkText: 'Explore Exclusive Role',
  },
  {
    number: '03',
    badge: '03 · WA FRAMEWORK',
    title: 'Western Australian Curriculum',
    description: 'Set by the School Curriculum and Standards Authority (SCSA), connecting Pakistani schools with a government-regulated international framework.',
    image: '/assets/service-partnerships.webp',
    href: '/future-study/',
    linkText: 'Explore WACE Pathways',
  },
  {
    number: '04',
    badge: '04 · INSTITUTIONAL LINK',
    title: 'Dedicated Institutional Link',
    description: 'WAEN serves as the dedicated institutional link between SCSA and Pakistani schools, facilitating access to the Western Australian Curriculum and supporting its implementation.',
    image: '/assets/service-culture.webp',
    href: '/eoi-form/',
    linkText: 'Connect with WAEN',
    pills: ['✓ Government Regulated', '✓ Sole Official Link', '✓ Exclusive Representation'],
  },
];

export default function WAENSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Card & Dock refs
  const card1Ref = useRef<HTMLDivElement | null>(null);
  const card2Ref = useRef<HTMLDivElement | null>(null);
  const card3Ref = useRef<HTMLDivElement | null>(null);
  const card4Ref = useRef<HTMLDivElement | null>(null);

  const dock1Ref = useRef<HTMLDivElement | null>(null);
  const dock2Ref = useRef<HTMLDivElement | null>(null);
  const dock3Ref = useRef<HTMLDivElement | null>(null);
  const dock4Ref = useRef<HTMLDivElement | null>(null);

  // SVG dynamic path refs
  const b1ThickRef = useRef<SVGPathElement | null>(null);
  const b1CoreRef = useRef<SVGPathElement | null>(null);
  const b1TwigRef = useRef<SVGPathElement | null>(null);

  const b2ThickRef = useRef<SVGPathElement | null>(null);
  const b2CoreRef = useRef<SVGPathElement | null>(null);
  const b2TwigRef = useRef<SVGPathElement | null>(null);

  const b3ThickRef = useRef<SVGPathElement | null>(null);
  const b3CoreRef = useRef<SVGPathElement | null>(null);
  const b3TwigRef = useRef<SVGPathElement | null>(null);

  const b4ThickRef = useRef<SVGPathElement | null>(null);
  const b4CoreRef = useRef<SVGPathElement | null>(null);
  const b4TwigRef = useRef<SVGPathElement | null>(null);

  // Flowers & Nodes group refs
  const flower1Ref = useRef<SVGGElement | null>(null);
  const flower2Ref = useRef<SVGGElement | null>(null);
  const flower3Ref = useRef<SVGGElement | null>(null);
  const flower4Ref = useRef<SVGGElement | null>(null);

  // Foliage & white flowers along branches refs
  const b1FoliageRef = useRef<SVGGElement | null>(null);
  const b2FoliageRef = useRef<SVGGElement | null>(null);
  const b3FoliageRef = useRef<SVGGElement | null>(null);
  const b4FoliageRef = useRef<SVGGElement | null>(null);

  const node1Ref = useRef<SVGGElement | null>(null);
  const node2Ref = useRef<SVGGElement | null>(null);
  const node3Ref = useRef<SVGGElement | null>(null);
  const node4Ref = useRef<SVGGElement | null>(null);

  // Trunk & Crown dynamic refs
  const trunkSolidRef = useRef<SVGPathElement | null>(null);
  const trunkLineRef = useRef<SVGPathElement | null>(null);
  const trunkBarkLeftRef = useRef<SVGPathElement | null>(null);
  const trunkBarkRightRef = useRef<SVGPathElement | null>(null);
  const trunkMossRef = useRef<SVGPathElement | null>(null);
  const rootGroupRef = useRef<SVGGElement | null>(null);
  const soilMoundRef = useRef<SVGEllipseElement | null>(null);
  const baseEmblemRef = useRef<SVGGElement | null>(null);
  const crownGroupRef = useRef<SVGGElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const headerEl = headerRef.current;
    const svgEl = svgRef.current;
    if (!section || !stage || !svgEl) return undefined;

    let tl: gsap.core.Timeline | null = null;

    const updateGeometryAndTimeline = () => {
      if (tl) {
        tl.scrollTrigger?.kill();
        tl.kill();
        tl = null;
      }

      const stageRect = stage.getBoundingClientRect();
      const W = stageRect.width || 1280;
      const H = stageRect.height || 800;

      // Update SVG viewBox to match 1:1 pixel coordinates
      svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);

      const getCenter = (el: HTMLElement | null, fallbackX: number, fallbackY: number) => {
        if (!el) return { x: fallbackX, y: fallbackY };
        const r = el.getBoundingClientRect();
        return {
          x: r.left - stageRect.left + r.width / 2,
          y: r.top - stageRect.top + r.height / 2,
        };
      };

      // Exact pixel coordinates of card branch docks
      const d1 = getCenter(dock1Ref.current, W * 0.26, H * 0.76);
      const d2 = getCenter(dock2Ref.current, W * 0.74, H * 0.76);
      const d3 = getCenter(dock3Ref.current, W * 0.26, H * 0.32);
      const d4 = getCenter(dock4Ref.current, W * 0.74, H * 0.32);

      const cx = W / 2;
      const baseY = H - 35;
      const trunkMidY = H * 0.58;
      const trunkTopY = H * 0.38;
      const crownY = H * 0.16;

      // ── Build Organic Branch Paths from Trunk directly to Docks ──
      // Branch 1 (Lower Left -> Card 1)
      const b1Start = { x: cx - 22, y: trunkMidY + 12 };
      const b1Cp1 = { x: cx - (cx - d1.x) * 0.44, y: trunkMidY + 28 };
      const b1Cp2 = { x: d1.x + (cx - d1.x) * 0.32, y: d1.y + 12 };
      const b1PathD = `M ${b1Start.x} ${b1Start.y} C ${b1Cp1.x} ${b1Cp1.y}, ${b1Cp2.x} ${b1Cp2.y}, ${d1.x} ${d1.y}`;
      const b1TwigD = `M ${cx - (cx - d1.x) * 0.52} ${trunkMidY + 22} Q ${d1.x + 75} ${d1.y - 42} ${d1.x + 24} ${d1.y - 36}`;

      // Branch 2 (Lower Right -> Card 2)
      const b2Start = { x: cx + 22, y: trunkMidY + 12 };
      const b2Cp1 = { x: cx + (d2.x - cx) * 0.44, y: trunkMidY + 28 };
      const b2Cp2 = { x: d2.x - (d2.x - cx) * 0.32, y: d2.y + 12 };
      const b2PathD = `M ${b2Start.x} ${b2Start.y} C ${b2Cp1.x} ${b2Cp1.y}, ${b2Cp2.x} ${b2Cp2.y}, ${d2.x} ${d2.y}`;
      const b2TwigD = `M ${cx + (d2.x - cx) * 0.52} ${trunkMidY + 22} Q ${d2.x - 75} ${d2.y - 42} ${d2.x - 24} ${d2.y - 36}`;

      // Branch 3 (Upper Left -> Card 3)
      const b3Start = { x: cx - 18, y: trunkTopY + 10 };
      const b3Cp1 = { x: cx - (cx - d3.x) * 0.46, y: trunkTopY - 24 };
      const b3Cp2 = { x: d3.x + (cx - d3.x) * 0.30, y: d3.y + 10 };
      const b3PathD = `M ${b3Start.x} ${b3Start.y} C ${b3Cp1.x} ${b3Cp1.y}, ${b3Cp2.x} ${b3Cp2.y}, ${d3.x} ${d3.y}`;
      const b3TwigD = `M ${cx - (cx - d3.x) * 0.50} ${trunkTopY - 18} Q ${d3.x + 65} ${d3.y + 44} ${d3.x + 18} ${d3.y + 38}`;

      // Branch 4 (Upper Right -> Card 4)
      const b4Start = { x: cx + 18, y: trunkTopY + 10 };
      const b4Cp1 = { x: cx + (d4.x - cx) * 0.46, y: trunkTopY - 24 };
      const b4Cp2 = { x: d4.x - (d4.x - cx) * 0.30, y: d4.y + 10 };
      const b4PathD = `M ${b4Start.x} ${b4Start.y} C ${b4Cp1.x} ${b4Cp1.y}, ${b4Cp2.x} ${b4Cp2.y}, ${d4.x} ${d4.y}`;
      const b4TwigD = `M ${cx + (d4.x - cx) * 0.50} ${trunkTopY - 18} Q ${d4.x - 65} ${d4.y + 44} ${d4.x - 18} ${d4.y + 38}`;

      // Apply branch path strings
      b1ThickRef.current?.setAttribute('d', b1PathD);
      b1CoreRef.current?.setAttribute('d', b1PathD);
      b1TwigRef.current?.setAttribute('d', b1TwigD);

      b2ThickRef.current?.setAttribute('d', b2PathD);
      b2CoreRef.current?.setAttribute('d', b2PathD);
      b2TwigRef.current?.setAttribute('d', b2TwigD);

      b3ThickRef.current?.setAttribute('d', b3PathD);
      b3CoreRef.current?.setAttribute('d', b3PathD);
      b3TwigRef.current?.setAttribute('d', b3TwigD);

      b4ThickRef.current?.setAttribute('d', b4PathD);
      b4CoreRef.current?.setAttribute('d', b4PathD);
      b4TwigRef.current?.setAttribute('d', b4TwigD);

      // Place flowers & nodes at the EXACT branch dock tips
      flower1Ref.current?.setAttribute('transform', `translate(${d1.x}, ${d1.y})`);
      flower2Ref.current?.setAttribute('transform', `translate(${d2.x}, ${d2.y}) scale(-1, 1)`);
      flower3Ref.current?.setAttribute('transform', `translate(${d3.x}, ${d3.y})`);
      flower4Ref.current?.setAttribute('transform', `translate(${d4.x}, ${d4.y}) scale(-1, 1)`);

      node1Ref.current?.setAttribute('transform', `translate(${d1.x}, ${d1.y})`);
      node2Ref.current?.setAttribute('transform', `translate(${d2.x}, ${d2.y})`);
      node3Ref.current?.setAttribute('transform', `translate(${d3.x}, ${d3.y})`);
      node4Ref.current?.setAttribute('transform', `translate(${d4.x}, ${d4.y})`);

      // Cubic Bezier interpolation helper for natural botanical placement along curved branches
      const getCubicPoint = (
        p0: { x: number; y: number },
        p1: { x: number; y: number },
        p2: { x: number; y: number },
        p3: { x: number; y: number },
        t: number
      ) => {
        const mt = 1 - t;
        const mt2 = mt * mt;
        const mt3 = mt2 * mt;
        const t2 = t * t;
        const t3 = t2 * t;
        const x = mt3 * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t3 * p3.x;
        const y = mt3 * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t3 * p3.y;
        const dx = 3 * mt2 * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t2 * (p3.x - p2.x);
        const dy = 3 * mt2 * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t2 * (p3.y - p2.y);
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        return { x, y, angle };
      };

      // Populate white flowers and leaves along all 4 branch curves
      const b1FoliageData = [
        { t: 0.18, scale: 0.72, rot: -25, type: 'waen-branch-sprig-bud' },
        { t: 0.38, scale: 0.88, rot: 30, type: 'waen-branch-sprig-flower' },
        { t: 0.58, scale: 0.80, rot: -22, type: 'waen-branch-sprig-flower' },
        { t: 0.76, scale: 0.95, rot: 25, type: 'waen-branch-sprig-flower' },
        { t: 0.90, scale: 0.78, rot: -18, type: 'waen-branch-sprig-bud' },
      ];

      const b2FoliageData = [
        { t: 0.18, scale: 0.72, rot: 25, type: 'waen-branch-sprig-bud' },
        { t: 0.38, scale: 0.88, rot: -30, type: 'waen-branch-sprig-flower' },
        { t: 0.58, scale: 0.80, rot: 22, type: 'waen-branch-sprig-flower' },
        { t: 0.76, scale: 0.95, rot: -25, type: 'waen-branch-sprig-flower' },
        { t: 0.90, scale: 0.78, rot: 18, type: 'waen-branch-sprig-bud' },
      ];

      const b3FoliageData = [
        { t: 0.20, scale: 0.72, rot: -28, type: 'waen-branch-sprig-bud' },
        { t: 0.40, scale: 0.88, rot: 28, type: 'waen-branch-sprig-flower' },
        { t: 0.60, scale: 0.82, rot: -20, type: 'waen-branch-sprig-flower' },
        { t: 0.78, scale: 0.95, rot: 25, type: 'waen-branch-sprig-flower' },
        { t: 0.91, scale: 0.80, rot: -16, type: 'waen-branch-sprig-bud' },
      ];

      const b4FoliageData = [
        { t: 0.20, scale: 0.72, rot: 28, type: 'waen-branch-sprig-bud' },
        { t: 0.40, scale: 0.88, rot: -28, type: 'waen-branch-sprig-flower' },
        { t: 0.60, scale: 0.82, rot: 20, type: 'waen-branch-sprig-flower' },
        { t: 0.78, scale: 0.95, rot: -25, type: 'waen-branch-sprig-flower' },
        { t: 0.91, scale: 0.80, rot: 16, type: 'waen-branch-sprig-bud' },
      ];

      if (b1FoliageRef.current) {
        b1FoliageRef.current.innerHTML = b1FoliageData
          .map((pt) => {
            const cp = getCubicPoint(b1Start, b1Cp1, b1Cp2, d1, pt.t);
            return `<g class="waen-branch-sprig waen-flower-pulse" transform="translate(${cp.x.toFixed(1)}, ${cp.y.toFixed(1)}) rotate(${(cp.angle + pt.rot).toFixed(1)}) scale(${pt.scale})"><use href="#${pt.type}" /></g>`;
          })
          .join('');
      }

      if (b2FoliageRef.current) {
        b2FoliageRef.current.innerHTML = b2FoliageData
          .map((pt) => {
            const cp = getCubicPoint(b2Start, b2Cp1, b2Cp2, d2, pt.t);
            return `<g class="waen-branch-sprig waen-flower-pulse" transform="translate(${cp.x.toFixed(1)}, ${cp.y.toFixed(1)}) rotate(${(cp.angle + pt.rot).toFixed(1)}) scale(${pt.scale})"><use href="#${pt.type}" /></g>`;
          })
          .join('');
      }

      if (b3FoliageRef.current) {
        b3FoliageRef.current.innerHTML = b3FoliageData
          .map((pt) => {
            const cp = getCubicPoint(b3Start, b3Cp1, b3Cp2, d3, pt.t);
            return `<g class="waen-branch-sprig waen-flower-pulse" transform="translate(${cp.x.toFixed(1)}, ${cp.y.toFixed(1)}) rotate(${(cp.angle + pt.rot).toFixed(1)}) scale(${pt.scale})"><use href="#${pt.type}" /></g>`;
          })
          .join('');
      }

      if (b4FoliageRef.current) {
        b4FoliageRef.current.innerHTML = b4FoliageData
          .map((pt) => {
            const cp = getCubicPoint(b4Start, b4Cp1, b4Cp2, d4, pt.t);
            return `<g class="waen-branch-sprig waen-flower-pulse" transform="translate(${cp.x.toFixed(1)}, ${cp.y.toFixed(1)}) rotate(${(cp.angle + pt.rot).toFixed(1)}) scale(${pt.scale})"><use href="#${pt.type}" /></g>`;
          })
          .join('');
      }

      // Trunk shape (Sculptural, organic wood trunk with buttress flare at base)
      const trunkSolidD = `M ${cx - 58} ${baseY} C ${cx - 42} ${baseY - 85}, ${cx - 30} ${trunkMidY + 45}, ${cx - 24} ${trunkMidY} C ${cx - 20} ${trunkTopY + 35}, ${cx - 17} ${trunkTopY}, ${cx - 15} ${crownY + 45} L ${cx + 15} ${crownY + 45} C ${cx + 17} ${trunkTopY}, ${cx + 20} ${trunkTopY + 35}, ${cx + 24} ${trunkMidY} C ${cx + 30} ${trunkMidY + 45}, ${cx + 42} ${baseY - 85}, ${cx + 58} ${baseY} Z`;
      trunkSolidRef.current?.setAttribute('d', trunkSolidD);

      const trunkCenterD = `M ${cx} ${baseY - 12} C ${cx - 10} ${trunkMidY + 32}, ${cx + 10} ${trunkTopY + 28}, ${cx} ${crownY + 40}`;
      trunkLineRef.current?.setAttribute('d', trunkCenterD);
      trunkBarkLeftRef.current?.setAttribute('d', `M ${cx - 12} ${baseY - 15} C ${cx - 22} ${trunkMidY + 30}, ${cx - 6} ${trunkTopY + 30}, ${cx - 8} ${crownY + 42}`);
      trunkBarkRightRef.current?.setAttribute('d', `M ${cx + 12} ${baseY - 15} C ${cx + 4} ${trunkMidY + 30}, ${cx + 20} ${trunkTopY + 30}, ${cx + 8} ${crownY + 42}`);
      trunkMossRef.current?.setAttribute('d', `M ${cx - 3} ${baseY - 22} C ${cx - 14} ${trunkMidY + 38}, ${cx + 6} ${trunkTopY + 48}, ${cx - 2} ${trunkTopY + 8}`);

      // Soil mound & Base Emblem
      soilMoundRef.current?.setAttribute('cx', `${cx}`);
      soilMoundRef.current?.setAttribute('cy', `${baseY + 5}`);
      baseEmblemRef.current?.setAttribute('transform', `translate(${cx}, ${baseY - 12})`);

      // Roots (Realistic deep anchoring root system with fluted ridges)
      if (rootGroupRef.current) {
        rootGroupRef.current.innerHTML = `
          <path class="waen-anim-path waen-root-path" d="M ${cx - 35} ${baseY - 14} C ${cx - 85} ${baseY + 4}, ${cx - 165} ${baseY + 20}, ${cx - 280} ${baseY + 30}" stroke="#28150a" stroke-width="9.5" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-root-path" d="M ${cx - 20} ${baseY - 4} C ${cx - 60} ${baseY + 8}, ${cx - 120} ${baseY + 22}, ${cx - 190} ${baseY + 29}" stroke="#482914" stroke-width="6.5" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-root-path" d="M ${cx - 10} ${baseY - 2} C ${cx - 35} ${baseY + 12}, ${cx - 75} ${baseY + 24}, ${cx - 110} ${baseY + 32}" stroke="#6e4020" stroke-width="4.5" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-root-path" d="M ${cx + 35} ${baseY - 14} C ${cx + 85} ${baseY + 4}, ${cx + 165} ${baseY + 20}, ${cx + 280} ${baseY + 30}" stroke="#28150a" stroke-width="9.5" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-root-path" d="M ${cx + 20} ${baseY - 4} C ${cx + 60} ${baseY + 8}, ${cx + 120} ${baseY + 22}, ${cx + 190} ${baseY + 29}" stroke="#482914" stroke-width="6.5" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-root-path" d="M ${cx + 10} ${baseY - 2} C ${cx + 35} ${baseY + 12}, ${cx + 75} ${baseY + 24}, ${cx + 110} ${baseY + 32}" stroke="#6e4020" stroke-width="4.5" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-root-path" d="M ${cx} ${baseY - 6} C ${cx - 4} ${baseY + 14}, ${cx + 4} ${baseY + 26}, ${cx} ${baseY + 36}" stroke="#201007" stroke-width="7" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-root-path" d="M ${cx - 32} ${baseY - 12} C ${cx - 80} ${baseY + 2}, ${cx - 150} ${baseY + 16}, ${cx - 240} ${baseY + 24}" stroke="#8c5830" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.8" />
          <path class="waen-anim-path waen-root-path" d="M ${cx + 32} ${baseY - 12} C ${cx + 80} ${baseY + 2}, ${cx + 150} ${baseY + 16}, ${cx + 240} ${baseY + 24}" stroke="#8c5830" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.8" />
        `;
      }

      // Crown canopy boughs & lush blooming white blossoms
      if (crownGroupRef.current) {
        crownGroupRef.current.innerHTML = `
          <!-- Crown Canopy Boughs -->
          <path class="waen-anim-path waen-crown-path" d="M ${cx} ${crownY + 45} C ${cx} ${crownY + 15}, ${cx} ${crownY - 18}, ${cx} ${crownY - 55}" stroke="#5a361e" stroke-width="8" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-crown-path" d="M ${cx} ${crownY + 45} C ${cx - 40} ${crownY + 12}, ${cx - 85} ${crownY - 12}, ${cx - 125} ${crownY - 42}" stroke="#5a361e" stroke-width="6.5" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-crown-path" d="M ${cx} ${crownY + 45} C ${cx + 40} ${crownY + 12}, ${cx + 85} ${crownY - 12}, ${cx + 125} ${crownY - 42}" stroke="#5a361e" stroke-width="6.5" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-crown-path" d="M ${cx - 60} ${crownY + 18} C ${cx - 95} ${crownY + 5}, ${cx - 130} ${crownY - 5}, ${cx - 165} ${crownY - 20}" stroke="#6e4222" stroke-width="5" stroke-linecap="round" fill="none" />
          <path class="waen-anim-path waen-crown-path" d="M ${cx + 60} ${crownY + 18} C ${cx + 95} ${crownY + 5}, ${cx + 130} ${crownY - 5}, ${cx + 165} ${crownY - 20}" stroke="#6e4222" stroke-width="5" stroke-linecap="round" fill="none" />

          <!-- Lush Layered Leaf Cushions -->
          <use href="#waen-leaf-cushion" transform="translate(${cx - 125}, ${crownY - 42}) scale(1.1) rotate(-15)" class="waen-crown-foliage" />
          <use href="#waen-leaf-cushion" transform="translate(${cx + 125}, ${crownY - 42}) scale(1.1) rotate(15)" class="waen-crown-foliage" />
          <use href="#waen-leaf-cushion" transform="translate(${cx - 165}, ${crownY - 20}) scale(0.95) rotate(-35)" class="waen-crown-foliage" />
          <use href="#waen-leaf-cushion" transform="translate(${cx + 165}, ${crownY - 20}) scale(0.95) rotate(35)" class="waen-crown-foliage" />
          <use href="#waen-leaf-cushion" transform="translate(${cx - 55}, ${crownY - 15}) scale(1.2) rotate(-5)" class="waen-crown-foliage" />
          <use href="#waen-leaf-cushion" transform="translate(${cx + 55}, ${crownY - 15}) scale(1.2) rotate(5)" class="waen-crown-foliage" />
          <use href="#waen-leaf-cushion" transform="translate(${cx}, ${crownY - 58}) scale(1.3)" class="waen-crown-foliage" />
          <use href="#waen-leaf-cushion" transform="translate(${cx}, ${crownY + 10}) scale(1.35)" class="waen-crown-foliage" />

          <!-- Blooming White Flowers Across the Crown -->
          <use href="#waen-single-white-blossom" transform="translate(${cx}, ${crownY - 60}) scale(1.1)" class="waen-crown-flower waen-flower-pulse" />
          <use href="#waen-single-white-blossom" transform="translate(${cx - 70}, ${crownY - 35}) scale(0.95) rotate(-15)" class="waen-crown-flower waen-flower-pulse" />
          <use href="#waen-single-white-blossom" transform="translate(${cx + 70}, ${crownY - 35}) scale(0.95) rotate(15)" class="waen-crown-flower waen-flower-pulse" />
          <use href="#waen-single-white-blossom" transform="translate(${cx - 130}, ${crownY - 44}) scale(0.9) rotate(-25)" class="waen-crown-flower waen-flower-pulse" />
          <use href="#waen-single-white-blossom" transform="translate(${cx + 130}, ${crownY - 44}) scale(0.9) rotate(25)" class="waen-crown-flower waen-flower-pulse" />
          <use href="#waen-single-white-blossom" transform="translate(${cx - 170}, ${crownY - 22}) scale(0.8) rotate(-40)" class="waen-crown-flower waen-flower-pulse" />
          <use href="#waen-single-white-blossom" transform="translate(${cx + 170}, ${crownY - 22}) scale(0.8) rotate(40)" class="waen-crown-flower waen-flower-pulse" />
          <use href="#waen-single-white-blossom" transform="translate(${cx - 30}, ${crownY - 10}) scale(0.85) rotate(-10)" class="waen-crown-flower waen-flower-pulse" />
          <use href="#waen-single-white-blossom" transform="translate(${cx + 30}, ${crownY - 10}) scale(0.85) rotate(10)" class="waen-crown-flower waen-flower-pulse" />
        `;
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      // ── GSAP Timeline Setup ──
      const animPaths = Array.from(section.querySelectorAll<SVGPathElement>('.waen-anim-path'));
      animPaths.forEach((path) => {
        const len = path.getTotalLength() || 100;
        gsap.set(path, { strokeDasharray: len + 4, strokeDashoffset: len + 4 });
      });

      const card1 = card1Ref.current;
      const card2 = card2Ref.current;
      const card3 = card3Ref.current;
      const card4 = card4Ref.current;

      const roots = Array.from(section.querySelectorAll<SVGPathElement>('.waen-root-path'));
      const trunkPaths = Array.from(section.querySelectorAll<SVGPathElement>('.waen-trunk-path'));
      const b1Paths = Array.from(section.querySelectorAll<SVGPathElement>('.waen-b1-path'));
      const b2Paths = Array.from(section.querySelectorAll<SVGPathElement>('.waen-b2-path'));
      const b3Paths = Array.from(section.querySelectorAll<SVGPathElement>('.waen-b3-path'));
      const b4Paths = Array.from(section.querySelectorAll<SVGPathElement>('.waen-b4-path'));
      const crownPaths = Array.from(section.querySelectorAll<SVGPathElement>('.waen-crown-path'));

      const flower1 = flower1Ref.current;
      const flower2 = flower2Ref.current;
      const flower3 = flower3Ref.current;
      const flower4 = flower4Ref.current;
      const crownFlowers = Array.from(section.querySelectorAll<SVGElement>('.waen-crown-flower'));
      const crownFoliage = Array.from(section.querySelectorAll<SVGElement>('.waen-crown-foliage'));
      const branchSprigs = Array.from(section.querySelectorAll<SVGElement>('.waen-branch-sprig'));

      const node1 = node1Ref.current;
      const node2 = node2Ref.current;
      const node3 = node3Ref.current;
      const node4 = node4Ref.current;
      const baseEmblem = baseEmblemRef.current;
      const trunkSolid = trunkSolidRef.current;

      // Initial hidden states
      gsap.set([card1, card3], { autoAlpha: 0, x: -65, scale: 0.88, transformOrigin: 'right center' });
      gsap.set([card2, card4], { autoAlpha: 0, x: 65, scale: 0.88, transformOrigin: 'left center' });
      if (headerEl) gsap.set(headerEl, { autoAlpha: 1, y: 0 });
      gsap.set(trunkSolid, { opacity: 0 });

      gsap.set([node1, node2, node3, node4], { autoAlpha: 0, scale: 0.2, transformOrigin: 'center center' });
      gsap.set(baseEmblem, { autoAlpha: 0, scale: 0.5, transformOrigin: 'center center' });

      // White flowers and leaf sprigs bloom from scale: 0
      gsap.set([flower1, flower2, flower3, flower4], {
        autoAlpha: 0,
        scale: 0,
        transformOrigin: 'center center',
      });
      gsap.set([...crownFlowers, ...crownFoliage, ...branchSprigs], {
        autoAlpha: 0,
        scale: 0,
        transformOrigin: 'center center',
      });

      // Master GSAP Timeline
      tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=2800',
          pin: stage,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Step 1: Roots anchor in the soil (0.00 -> 0.18)
      tl.to(roots, { strokeDashoffset: 0, duration: 0.18, stagger: 0.03, ease: 'none' }, 0)
        .to(baseEmblem, { autoAlpha: 1, scale: 1, duration: 0.14, ease: 'back.out(2)' }, 0.04);

      // Step 2: Header Dissolves Gently Without Clipping, Trunk Surges Upward (0.18 -> 0.32)
      if (headerEl) {
        tl.to(headerEl, { autoAlpha: 0, y: -22, scale: 0.98, duration: 0.15, ease: 'power2.inOut' }, 0.18);
      }
      tl.to(trunkSolid, { opacity: 0.95, duration: 0.22, ease: 'power1.out' }, 0.16)
        .to(trunkPaths, { strokeDashoffset: 0, duration: 0.24, stagger: 0.02, ease: 'none' }, 0.16);

      // Step 3: Branch 1 (Lower Left) Extends -> Leaves & White Blossoms Sprout -> Card 1 Docks (0.30 -> 0.48)
      tl.to(b1Paths, { strokeDashoffset: 0, duration: 0.28, stagger: 0.04, ease: 'none' }, 0.30)
        .to('.waen-b1-foliage .waen-branch-sprig', { autoAlpha: 1, scale: 1, duration: 0.22, stagger: 0.03, ease: 'back.out(2)' }, 0.34)
        .to(flower1, { autoAlpha: 1, scale: 1, duration: 0.20, ease: 'back.out(2.4)' }, 0.38)
        .to(node1, { autoAlpha: 1, scale: 1, duration: 0.14, ease: 'back.out(2.2)' }, 0.40)
        .to(card1, { autoAlpha: 1, x: 0, scale: 1, duration: 0.22, ease: 'back.out(1.35)' }, 0.42);

      // Step 4: Branch 2 (Lower Right) Extends -> Leaves & White Blossoms Sprout -> Card 2 Docks (0.48 -> 0.66)
      tl.to(b2Paths, { strokeDashoffset: 0, duration: 0.28, stagger: 0.04, ease: 'none' }, 0.48)
        .to('.waen-b2-foliage .waen-branch-sprig', { autoAlpha: 1, scale: 1, duration: 0.22, stagger: 0.03, ease: 'back.out(2)' }, 0.52)
        .to(flower2, { autoAlpha: 1, scale: 1, duration: 0.20, ease: 'back.out(2.4)' }, 0.56)
        .to(node2, { autoAlpha: 1, scale: 1, duration: 0.14, ease: 'back.out(2.2)' }, 0.58)
        .to(card2, { autoAlpha: 1, x: 0, scale: 1, duration: 0.22, ease: 'back.out(1.35)' }, 0.60);

      // Step 5: Branch 3 (Upper Left) Extends -> Leaves & White Blossoms Sprout -> Card 3 Docks (0.66 -> 0.82)
      tl.to(b3Paths, { strokeDashoffset: 0, duration: 0.26, stagger: 0.04, ease: 'none' }, 0.66)
        .to('.waen-b3-foliage .waen-branch-sprig', { autoAlpha: 1, scale: 1, duration: 0.22, stagger: 0.03, ease: 'back.out(2)' }, 0.69)
        .to(flower3, { autoAlpha: 1, scale: 1, duration: 0.20, ease: 'back.out(2.4)' }, 0.72)
        .to(node3, { autoAlpha: 1, scale: 1, duration: 0.14, ease: 'back.out(2.2)' }, 0.74)
        .to(card3, { autoAlpha: 1, x: 0, scale: 1, duration: 0.22, ease: 'back.out(1.35)' }, 0.76);

      // Step 6: Branch 4 (Upper Right) Extends -> Leaves & White Blossoms Sprout -> Card 4 Docks (0.80 -> 0.94)
      tl.to(b4Paths, { strokeDashoffset: 0, duration: 0.26, stagger: 0.04, ease: 'none' }, 0.80)
        .to('.waen-b4-foliage .waen-branch-sprig', { autoAlpha: 1, scale: 1, duration: 0.22, stagger: 0.03, ease: 'back.out(2)' }, 0.83)
        .to(flower4, { autoAlpha: 1, scale: 1, duration: 0.20, ease: 'back.out(2.4)' }, 0.86)
        .to(node4, { autoAlpha: 1, scale: 1, duration: 0.14, ease: 'back.out(2.2)' }, 0.88)
        .to(card4, { autoAlpha: 1, x: 0, scale: 1, duration: 0.22, ease: 'back.out(1.35)' }, 0.90);

      // Step 7: Crown Canopy Boughs, Foliage Cushions & White Blossoms Flourish (0.92 -> 1.00)
      tl.to(crownPaths, { strokeDashoffset: 0, duration: 0.18, stagger: 0.03, ease: 'none' }, 0.92)
        .to(crownFlowers, { autoAlpha: 1, scale: 1, duration: 0.18, stagger: 0.04, ease: 'back.out(2)' }, 0.94)
        .to(crownFoliage, { autoAlpha: 1, scale: 1, duration: 0.18, stagger: 0.03, ease: 'back.out(1.6)' }, 0.95);

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    updateGeometryAndTimeline();

    // Re-compute on window resize to keep branches locked to cards at all viewport sizes
    let resizeTimer: number;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        updateGeometryAndTimeline();
      }, 150);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
      if (tl) {
        tl.scrollTrigger?.kill();
        tl.kill();
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="waen-title"
      className="waen-tree-section relative w-full overflow-x-clip bg-[#faf9fe] text-[#1e1534]"
    >
      <style>{`
        .waen-dot-bg {
          background-image: radial-gradient(rgba(125, 75, 215, 0.2) 1px, transparent 1px);
          background-size: 26px 26px;
        }
        .waen-flower-pulse {
          animation: waenFlowerFloat 5s ease-in-out infinite alternate;
        }
        @keyframes waenFlowerFloat {
          0% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.05) rotate(1.5deg); }
          100% { transform: scale(1) rotate(-1.5deg); }
        }
        .waen-glow-pulse {
          animation: waenGlow 3s ease-in-out infinite;
        }
        @keyframes waenGlow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.22); }
        }
        .waen-shine-title-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 3px 3px rgba(91, 52, 144, 0.22)) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.18));
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          letter-spacing: -0.035em;
        }
        .waen-shine-blk,
        .waen-shine-pur {
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: waenShine 4.5s linear infinite;
          display: inline-block;
        }
        .waen-shine-blk {
          background-image: linear-gradient(110deg, #111827 0%, #374151 28%, #111827 44%, #4b5563 48.5%, #9ca3af 50%, #4b5563 51.5%, #111827 56%, #374151 80%, #111827 100%);
        }
        .waen-shine-pur {
          background-image: linear-gradient(110deg, #5b3490 0%, #5b3490 44%, #7d52b8 48.5%, #b79be0 50%, #7d52b8 51.5%, #5b3490 56%, #5b3490 100%);
        }
        @keyframes waenShine {
          0% {
            background-position: 150% 0;
          }
          100% {
            background-position: -100% 0;
          }
        }
      `}</style>

      {/* Atmospheric backdrop lights */}
      <div className="waen-dot-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-[50%] -z-10 h-[750px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2e7ff]/75 blur-[150px]" />
      <div className="pointer-events-none absolute -left-48 top-[20%] -z-10 h-[600px] w-[600px] rounded-full bg-[#ede0ff]/55 blur-[140px]" />
      <div className="pointer-events-none absolute -right-48 top-[40%] -z-10 h-[600px] w-[600px] rounded-full bg-[#ede0ff]/55 blur-[140px]" />

      {/* ── EXPANSIVE PINNED STAGE ── */}
      <div
        ref={stageRef}
        className="waen-stage relative mx-auto flex h-screen max-h-screen w-full max-w-[1520px] flex-col justify-between overflow-hidden px-3 pb-3 sm:px-6 sm:pb-4 lg:px-10"
      >
        {/* ── 1. TOP HEADER & SCSA STATEMENT (PLACED SAFELY BELOW FLOATING NAVBAR, NO CLIPPING) ── */}
        <div
          ref={headerRef}
          className="waen-header-intro pointer-events-auto absolute left-1/2 top-[110px] sm:top-[116px] lg:top-[120px] z-40 w-full max-w-[1080px] -translate-x-1/2 px-4 text-center transition-opacity"
        >
          <h2
            id="waen-title"
            className="waen-shine-title-wrap mx-auto pt-2 pb-1 text-2xl sm:text-3xl md:text-4xl lg:text-[42px] xl:text-[46px] font-black tracking-tight leading-[1.2] text-center whitespace-nowrap"
          >
            <span className="waen-shine-blk mr-2 sm:mr-3">
              Western Australia
            </span>
            <span className="waen-shine-pur">
              Education Network (WAEN)
            </span>
          </h2>

          {/* SCSA Intro Box: Luxurious Frosted Glassmorphism Card (Single uniform color, No image) */}
          <div className="waen-glass-intro-card relative mx-auto mt-3.5 sm:mt-4 max-w-[1040px] rounded-3xl p-[1px] transition-all duration-300">
            {/* Ambient subtle backlight glow */}
            <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#8b5cf6]/25 via-[#c084fc]/20 to-[#8b5cf6]/25 blur-xl opacity-80" />

            {/* Frosted Glass Container */}
            <div
              className="relative rounded-3xl px-6 py-4 sm:px-9 sm:py-4.5"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.36) 100%)',
                backdropFilter: 'blur(26px) saturate(190%)',
                WebkitBackdropFilter: 'blur(26px) saturate(190%)',
                border: '1.5px solid rgba(255, 255, 255, 0.88)',
                boxShadow:
                  '0 24px 50px -12px rgba(117, 65, 207, 0.22), 0 8px 24px -6px rgba(0, 0, 0, 0.05), inset 0 2px 3px rgba(255, 255, 255, 0.95), inset 0 -1.5px 2px rgba(138, 92, 246, 0.12)',
              }}
            >
              <p className="text-[13.5px] sm:text-[14.5px] lg:text-[15px] font-semibold leading-[1.75] text-[#24133f] text-center tracking-[-0.01em]">
                Western Australia Education Network (WAEN) is an <strong className="font-extrabold">approved associate</strong> of the School Curriculum and Standards Authority (SCSA), Government of Western Australia, to implement the Western Australian Curriculum in Pakistan.
              </p>
              <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] lg:text-[15px] font-semibold leading-[1.75] text-[#24133f] text-center tracking-[-0.01em]">
                <strong className="font-extrabold">WAEN</strong> supports the introduction and implementation of the Western Australian Curriculum in Pakistan. It facilitates school engagement, academic coordination and implementation support, helping schools align curriculum delivery and assessment practices with SCSA requirements.
              </p>
            </div>
          </div>
        </div>

        {/* ── 2. FULL-VIEWPORT INTERACTIVE CANVAS: LIVING TREE, BRANCHES & 4 ATTACHED CARDS ── */}
        <div className="relative z-20 my-auto flex h-full w-full flex-1 items-center justify-center">
          {/* ── LIVING TREE SVG (DIRECT 1:1 COORDINATES WITH STAGE) ── */}
          <svg
            ref={svgRef}
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            fill="none"
          >
            <defs>
              {/* Realistic Bark Gradients */}
              <linearGradient id="waen-real-trunk-fill" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#1a0f07" />
                <stop offset="20%" stopColor="#2e1a0d" />
                <stop offset="45%" stopColor="#4a2a14" />
                <stop offset="70%" stopColor="#683d1e" />
                <stop offset="90%" stopColor="#875128" />
                <stop offset="100%" stopColor="#a36636" />
              </linearGradient>

              <linearGradient id="waen-branch-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3d2212" />
                <stop offset="30%" stopColor="#5a351a" />
                <stop offset="70%" stopColor="#784724" />
                <stop offset="100%" stopColor="#965c32" />
              </linearGradient>

              {/* Soil & Ground Terrace */}
              <radialGradient id="waen-soil-mound" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1e1008" stopOpacity="0.55" />
                <stop offset="35%" stopColor="#2d421a" stopOpacity="0.38" />
                <stop offset="75%" stopColor="#6b35bc" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#faf9fe" stopOpacity="0" />
              </radialGradient>

              {/* ── BOTANICAL REALISTIC LEAF GRADIENTS ── */}
              <linearGradient id="waen-leaf-grad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#153b24" />
                <stop offset="35%" stopColor="#1f5434" />
                <stop offset="75%" stopColor="#2d7a4b" />
                <stop offset="100%" stopColor="#48a368" />
              </linearGradient>

              <linearGradient id="waen-leaf-accent" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#82d89e" />
                <stop offset="100%" stopColor="#388e5a" />
              </linearGradient>

              {/* ── WHITE FLOWER DEFINITIONS (PURE DELICATE BOTANICAL BLOSSOMS) ── */}
              <linearGradient id="waen-white-petal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#ffffff" />
                <stop offset="85%" stopColor="#f7f2fb" />
                <stop offset="100%" stopColor="#ede3f8" />
              </linearGradient>

              <linearGradient id="waen-gold-center" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="40%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>

              <filter id="waen-flower-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#7541cf" floodOpacity="0.22" />
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#ffffff" floodOpacity="0.8" />
              </filter>

              {/* Single Realistic 5-Petal White Botanical Blossom */}
              <g id="waen-single-white-blossom">
                {/* Soft ambient white halo */}
                <circle cx="0" cy="0" r="16" fill="rgba(255,255,255,0.75)" filter="url(#waen-flower-glow)" />

                {/* Calyx sepals */}
                <path d="M 0 -2 L -3 -11 L 0 -8 L 3 -11 Z" fill="#1b4d2e" opacity="0.9" />
                <path d="M -2 0 L -11 -3 L -8 0 L -11 3 Z" fill="#1b4d2e" opacity="0.9" />
                <path d="M 2 0 L 11 -3 L 8 0 L 11 3 Z" fill="#1b4d2e" opacity="0.9" />
                <path d="M 0 2 L -3 11 L 0 8 L 3 11 Z" fill="#1b4d2e" opacity="0.9" />

                {/* 5 Layered Silky White Petals with Natural Curvature */}
                {[0, 72, 144, 216, 288].map((rot, idx) => (
                  <g key={idx} transform={`rotate(${rot})`}>
                    <path
                      d="M 0 0 C -7 -9, -8 -19, 0 -23 C 8 -19, 7 -9, 0 0 Z"
                      fill="url(#waen-white-petal)"
                      stroke="#ffffff"
                      strokeWidth="0.75"
                    />
                    <path
                      d="M 0 -2 C -3.5 -8, -3.5 -15, 0 -19 C 3.5 -15, 3.5 -8, 0 -2 Z"
                      fill="#ffffff"
                      opacity="0.95"
                    />
                    <line x1="0" y1="-2" x2="0" y2="-16" stroke="#e0cdf7" strokeWidth="0.6" strokeLinecap="round" />
                  </g>
                ))}

                {/* Golden Amber Flower Center */}
                <circle cx="0" cy="0" r="5" fill="url(#waen-gold-center)" stroke="#92400e" strokeWidth="0.5" />

                {/* Radiating Stamens with Golden Pollen Tips */}
                {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((stamenRot, sIdx) => (
                  <g key={sIdx} transform={`rotate(${stamenRot})`}>
                    <line x1="0" y1="0" x2="0" y2="-7.5" stroke="#fef08a" strokeWidth="0.7" strokeLinecap="round" />
                    <circle cx="0" cy="-8" r="1.1" fill="#fef08a" />
                  </g>
                ))}

                {/* Pearl Pistil Center */}
                <circle cx="0" cy="0" r="1.6" fill="#ffffff" />
              </g>

              {/* Realistic Botanical Leaf with Veins */}
              <g id="waen-botanical-leaf">
                <path d="M 0 0 C -6.5 -9, -6 -23, 0 -29 C 6 -23, 6.5 -9, 0 0 Z" fill="url(#waen-leaf-grad)" />
                <path d="M 0 0 C -3.5 -8, -3 -17, 0 -24 C 3 -17, 3.5 -8, 0 0 Z" fill="url(#waen-leaf-accent)" opacity="0.65" />
                <line x1="0" y1="-1" x2="0" y2="-26" stroke="#d8f3dc" strokeWidth="0.75" opacity="0.9" />
                <path d="M 0 -6 L -3 -10 M 0 -12 L -4 -16 M 0 -18 L -3 -22" stroke="#d8f3dc" strokeWidth="0.5" opacity="0.75" />
                <path d="M 0 -6 L 3 -10 M 0 -12 L 4 -16 M 0 -18 L 3 -22" stroke="#d8f3dc" strokeWidth="0.5" opacity="0.75" />
              </g>

              {/* Leaf Cushion for Crown & Canopy */}
              <g id="waen-leaf-cushion">
                <use href="#waen-botanical-leaf" transform="translate(0, 0) rotate(-48) scale(0.85)" />
                <use href="#waen-botanical-leaf" transform="translate(0, 0) rotate(-22) scale(1.05)" />
                <use href="#waen-botanical-leaf" transform="translate(0, 0) rotate(20) scale(1.1)" />
                <use href="#waen-botanical-leaf" transform="translate(0, 0) rotate(50) scale(0.85)" />
              </g>

              {/* Branch Sprig: Blooming White Blossom + Leaf Pair */}
              <g id="waen-branch-sprig-flower">
                <path d="M 0 0 Q -5 -9 -11 -16" stroke="#4a2a14" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                <use href="#waen-botanical-leaf" transform="translate(-9, -13) rotate(-62) scale(0.78)" />
                <use href="#waen-botanical-leaf" transform="translate(-4, -7) rotate(46) scale(0.70)" />
                <use href="#waen-single-white-blossom" transform="translate(-13, -18) scale(0.82)" />
              </g>

              {/* Branch Sprig: White Blossom Bud + Leaf Pair */}
              <g id="waen-branch-sprig-bud">
                <path d="M 0 0 Q 5 -8 10 -15" stroke="#4a2a14" strokeWidth="2" strokeLinecap="round" fill="none" />
                <use href="#waen-botanical-leaf" transform="translate(6, -7) rotate(52) scale(0.68)" />
                <use href="#waen-botanical-leaf" transform="translate(3, -4) rotate(-42) scale(0.60)" />
                <g transform="translate(10, -15) scale(0.72) rotate(32)">
                  <path d="M 0 0 C -4 -6, -4 -13, 0 -17 C 4 -13, 4 -6, 0 0 Z" fill="#ffffff" stroke="#e9d8fd" strokeWidth="0.6" />
                  <circle cx="0" cy="-8" r="2.2" fill="#fbbf24" />
                  <path d="M -3 -1 Q -6 -7 -1 -11" stroke="#1f5434" strokeWidth="1.2" fill="none" />
                </g>
              </g>

              {/* Full Branch-End White Flower Cluster (At Card Dock Sites) */}
              <g id="waen-branch-flower-cluster">
                {/* Background emerald leaves */}
                <use href="#waen-botanical-leaf" transform="translate(-18, 12) rotate(-45) scale(0.95)" />
                <use href="#waen-botanical-leaf" transform="translate(18, -10) rotate(55) scale(0.9)" />
                <use href="#waen-botanical-leaf" transform="translate(-10, -18) rotate(-110) scale(0.8)" />
                <use href="#waen-botanical-leaf" transform="translate(14, 16) rotate(35) scale(0.75)" />

                {/* White Flower Bud */}
                <g transform="translate(-20, -14) scale(0.7) rotate(-22)">
                  <path d="M 0 0 C -4 -8, -5 -16, 0 -20 C 5 -16, 4 -8, 0 0 Z" fill="#ffffff" stroke="#e9d8fd" strokeWidth="0.6" />
                  <circle cx="0" cy="-10" r="2.5" fill="#fbbf24" />
                  <path d="M -4 -2 Q -8 -10 -2 -14" stroke="#1f5434" strokeWidth="1.2" fill="none" />
                </g>

                {/* Secondary smaller blooming blossom */}
                <use href="#waen-single-white-blossom" transform="translate(15, 14) scale(0.72) rotate(25)" />

                {/* Main full blooming white blossom */}
                <use href="#waen-single-white-blossom" transform="translate(0, 0) scale(1.08)" />
              </g>

              {/* Connector Node Radial */}
              <radialGradient id="waen-node-bloom">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#f3ebff" />
                <stop offset="85%" stopColor="#7541cf" />
                <stop offset="100%" stopColor="#481a8c" />
              </radialGradient>
            </defs>

            {/* Ground Soil Mound */}
            <ellipse ref={soilMoundRef} rx="310" ry="24" fill="url(#waen-soil-mound)" />

            {/* Root System */}
            <g ref={rootGroupRef} className="waen-roots" />

            {/* Realistic Dimensional Wood Trunk */}
            <g className="waen-trunk" strokeLinecap="round">
              <path ref={trunkSolidRef} fill="url(#waen-real-trunk-fill)" />
              <path ref={trunkLineRef} className="waen-anim-path waen-trunk-path" stroke="#522f18" strokeWidth="22" />
              <path ref={trunkBarkLeftRef} className="waen-anim-path waen-trunk-path" stroke="#180c05" strokeWidth="4.5" opacity="0.88" />
              <path ref={trunkBarkRightRef} className="waen-anim-path waen-trunk-path" stroke="#9e693e" strokeWidth="3.5" opacity="0.9" />
              <path ref={trunkMossRef} className="waen-anim-path waen-trunk-path" stroke="#3b5924" strokeWidth="2.5" opacity="0.75" />
            </g>

            {/* ── 3. BRANCH 1: CURVES DIRECTLY INTO CARD 1 DOCK (LOWER LEFT) ── */}
            <g className="waen-branch-1" strokeLinecap="round">
              <path ref={b1ThickRef} className="waen-anim-path waen-b1-path" stroke="url(#waen-branch-grad)" strokeWidth="16" />
              <path ref={b1CoreRef} className="waen-anim-path waen-b1-path" stroke="#a36b41" strokeWidth="5.5" opacity="0.9" />
              <path ref={b1TwigRef} className="waen-anim-path waen-b1-path" stroke="#6b4020" strokeWidth="4" />
            </g>
            {/* Foliage & White Flowers along Branch 1 */}
            <g ref={b1FoliageRef} className="waen-b1-foliage" />

            {/* ── 4. BRANCH 2: CURVES DIRECTLY INTO CARD 2 DOCK (LOWER RIGHT) ── */}
            <g className="waen-branch-2" strokeLinecap="round">
              <path ref={b2ThickRef} className="waen-anim-path waen-b2-path" stroke="url(#waen-branch-grad)" strokeWidth="16" />
              <path ref={b2CoreRef} className="waen-anim-path waen-b2-path" stroke="#a36b41" strokeWidth="5.5" opacity="0.9" />
              <path ref={b2TwigRef} className="waen-anim-path waen-b2-path" stroke="#6b4020" strokeWidth="4" />
            </g>
            {/* Foliage & White Flowers along Branch 2 */}
            <g ref={b2FoliageRef} className="waen-b2-foliage" />

            {/* ── 5. BRANCH 3: CURVES DIRECTLY INTO CARD 3 DOCK (UPPER LEFT) ── */}
            <g className="waen-branch-3" strokeLinecap="round">
              <path ref={b3ThickRef} className="waen-anim-path waen-b3-path" stroke="url(#waen-branch-grad)" strokeWidth="15" />
              <path ref={b3CoreRef} className="waen-anim-path waen-b3-path" stroke="#a36b41" strokeWidth="5" opacity="0.9" />
              <path ref={b3TwigRef} className="waen-anim-path waen-b3-path" stroke="#6b4020" strokeWidth="4" />
            </g>
            {/* Foliage & White Flowers along Branch 3 */}
            <g ref={b3FoliageRef} className="waen-b3-foliage" />

            {/* ── 6. BRANCH 4: CURVES DIRECTLY INTO CARD 4 DOCK (UPPER RIGHT) ── */}
            <g className="waen-branch-4" strokeLinecap="round">
              <path ref={b4ThickRef} className="waen-anim-path waen-b4-path" stroke="url(#waen-branch-grad)" strokeWidth="15" />
              <path ref={b4CoreRef} className="waen-anim-path waen-b4-path" stroke="#a36b41" strokeWidth="5" opacity="0.9" />
              <path ref={b4TwigRef} className="waen-anim-path waen-b4-path" stroke="#6b4020" strokeWidth="4" />
            </g>
            {/* Foliage & White Flowers along Branch 4 */}
            <g ref={b4FoliageRef} className="waen-b4-foliage" />

            {/* ── 7. CROWN CANOPY BOUGHS, FOLIAGE & WHITE BLOSSOMS ── */}
            <g ref={crownGroupRef} className="waen-crown" strokeLinecap="round" />

            {/* ── 8. WHITE FLOWERS BLOOMING AT CARD ATTACHMENT TIPS ── */}
            <g ref={flower1Ref} className="waen-flower-1">
              <use href="#waen-branch-flower-cluster" />
            </g>
            <g ref={flower2Ref} className="waen-flower-2">
              <use href="#waen-branch-flower-cluster" />
            </g>
            <g ref={flower3Ref} className="waen-flower-3">
              <use href="#waen-branch-flower-cluster" />
            </g>
            <g ref={flower4Ref} className="waen-flower-4">
              <use href="#waen-branch-flower-cluster" />
            </g>

            {/* ── 9. FLORAL DOCK CONNECTOR AURAS (NO NUMBERS) ── */}
            <g ref={node1Ref} className="waen-node-1">
              <circle cx="0" cy="0" r="22" fill="#7541cf" opacity="0.2" className="waen-glow-pulse" />
              <circle cx="0" cy="0" r="10" fill="#ffffff" opacity="0.5" />
            </g>

            <g ref={node2Ref} className="waen-node-2">
              <circle cx="0" cy="0" r="22" fill="#7541cf" opacity="0.2" className="waen-glow-pulse" />
              <circle cx="0" cy="0" r="10" fill="#ffffff" opacity="0.5" />
            </g>

            <g ref={node3Ref} className="waen-node-3">
              <circle cx="0" cy="0" r="22" fill="#7541cf" opacity="0.2" className="waen-glow-pulse" />
              <circle cx="0" cy="0" r="10" fill="#ffffff" opacity="0.5" />
            </g>

            <g ref={node4Ref} className="waen-node-4">
              <circle cx="0" cy="0" r="22" fill="#7541cf" opacity="0.2" className="waen-glow-pulse" />
              <circle cx="0" cy="0" r="10" fill="#ffffff" opacity="0.5" />
            </g>

            {/* ── 10. BASE TREE EMBLEM (REMOVED AS REQUESTED) ── */}
            <g ref={baseEmblemRef} className="waen-base-emblem" />
          </svg>

          {/* ── CARD 1: FROSTED GLASSMORPHISM (LOWER LEFT - NO IMAGE) ── */}
          {/* ── CARD 1: FROSTED GLASSMORPHISM (LOWER LEFT - COMPACT & BADGE-FREE) ── */}
          <div
            ref={card1Ref}
            className="waen-card-1 absolute bottom-6 sm:bottom-8 lg:bottom-10 left-3 sm:left-6 lg:left-8 xl:left-14 z-30 w-[calc(50vw-18px)] sm:w-[240px] xl:w-[255px]"
          >
            <Link
              to={fourPillars[0].href}
              className="group relative block overflow-hidden rounded-2xl p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_-8px_rgba(117,65,207,0.32)] no-underline text-left"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.22) 100%)',
                backdropFilter: 'blur(30px) saturate(210%)',
                WebkitBackdropFilter: 'blur(30px) saturate(210%)',
                border: '1.5px solid rgba(255, 255, 255, 0.85)',
                boxShadow:
                  '0 20px 45px -12px rgba(117, 65, 207, 0.22), 0 6px 18px -4px rgba(0, 0, 0, 0.05), inset 0 2px 3px rgba(255, 255, 255, 0.95), inset 0 -1.5px 2px rgba(138, 92, 246, 0.12)',
              }}
            >
              {/* Specular Glass Top Highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/45 via-white/10 to-transparent rounded-t-2xl" />

              {/* Branch Attachment Dock Collar */}
              <div
                ref={dock1Ref}
                className="absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#482b16] border-2 border-[#b88654] text-white shadow-[0_0_15px_rgba(117,65,207,0.5)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#a78bfa] animate-ping" />
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="relative z-10 text-[14px] sm:text-[15px] font-extrabold tracking-[-.02em] text-[#22133a] leading-snug transition-colors group-hover:text-[#7541cf]">
                {fourPillars[0].title}
              </h3>
              <p className="relative z-10 mt-1.5 text-[11px] sm:text-[11.5px] font-medium leading-[1.55] text-[#4d4260]">
                {fourPillars[0].description}
              </p>

              {/* Link CTA */}
              <div className="relative z-10 mt-2.5 inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-black text-[#7541cf]">
                {fourPillars[0].linkText} <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </div>
            </Link>
          </div>

          {/* ── CARD 2: FROSTED GLASSMORPHISM (LOWER RIGHT - COMPACT & BADGE-FREE) ── */}
          <div
            ref={card2Ref}
            className="waen-card-2 absolute bottom-6 sm:bottom-8 lg:bottom-10 right-3 sm:right-6 lg:right-8 xl:right-14 z-30 w-[calc(50vw-18px)] sm:w-[240px] xl:w-[255px]"
          >
            <Link
              to={fourPillars[1].href}
              className="group relative block overflow-hidden rounded-2xl p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_-8px_rgba(117,65,207,0.32)] no-underline text-left"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.22) 100%)',
                backdropFilter: 'blur(30px) saturate(210%)',
                WebkitBackdropFilter: 'blur(30px) saturate(210%)',
                border: '1.5px solid rgba(255, 255, 255, 0.85)',
                boxShadow:
                  '0 20px 45px -12px rgba(117, 65, 207, 0.22), 0 6px 18px -4px rgba(0, 0, 0, 0.05), inset 0 2px 3px rgba(255, 255, 255, 0.95), inset 0 -1.5px 2px rgba(138, 92, 246, 0.12)',
              }}
            >
              {/* Specular Glass Top Highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/45 via-white/10 to-transparent rounded-t-2xl" />

              {/* Branch Attachment Dock Collar */}
              <div
                ref={dock2Ref}
                className="absolute -left-3.5 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#482b16] border-2 border-[#b88654] text-white shadow-[0_0_15px_rgba(117,65,207,0.5)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#a78bfa] animate-ping" />
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="relative z-10 text-[14px] sm:text-[15px] font-extrabold tracking-[-.02em] text-[#22133a] leading-snug transition-colors group-hover:text-[#7541cf]">
                {fourPillars[1].title}
              </h3>
              <p className="relative z-10 mt-1.5 text-[11px] sm:text-[11.5px] font-medium leading-[1.55] text-[#4d4260]">
                {fourPillars[1].description}
              </p>

              {/* Link CTA */}
              <div className="relative z-10 mt-2.5 inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-black text-[#7541cf]">
                {fourPillars[1].linkText} <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </div>
            </Link>
          </div>

          {/* ── CARD 3: FROSTED GLASSMORPHISM (UPPER LEFT - COMPACT & BADGE-FREE) ── */}
          <div
            ref={card3Ref}
            className="waen-card-3 absolute top-[125px] sm:top-[132px] lg:top-[138px] xl:top-[142px] left-3 sm:left-6 lg:left-8 xl:left-14 z-30 w-[calc(50vw-18px)] sm:w-[240px] xl:w-[255px]"
          >
            <Link
              to={fourPillars[2].href}
              className="group relative block overflow-hidden rounded-2xl p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_-8px_rgba(117,65,207,0.32)] no-underline text-left"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.22) 100%)',
                backdropFilter: 'blur(30px) saturate(210%)',
                WebkitBackdropFilter: 'blur(30px) saturate(210%)',
                border: '1.5px solid rgba(255, 255, 255, 0.85)',
                boxShadow:
                  '0 20px 45px -12px rgba(117, 65, 207, 0.22), 0 6px 18px -4px rgba(0, 0, 0, 0.05), inset 0 2px 3px rgba(255, 255, 255, 0.95), inset 0 -1.5px 2px rgba(138, 92, 246, 0.12)',
              }}
            >
              {/* Specular Glass Top Highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/45 via-white/10 to-transparent rounded-t-2xl" />

              {/* Branch Attachment Dock Collar */}
              <div
                ref={dock3Ref}
                className="absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#482b16] border-2 border-[#b88654] text-white shadow-[0_0_15px_rgba(117,65,207,0.5)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#a78bfa] animate-ping" />
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="relative z-10 text-[14px] sm:text-[15px] font-extrabold tracking-[-.02em] text-[#22133a] leading-snug transition-colors group-hover:text-[#7541cf]">
                {fourPillars[2].title}
              </h3>
              <p className="relative z-10 mt-1.5 text-[11px] sm:text-[11.5px] font-medium leading-[1.55] text-[#4d4260]">
                {fourPillars[2].description}
              </p>

              {/* Link CTA */}
              <div className="relative z-10 mt-2.5 inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-black text-[#7541cf]">
                {fourPillars[2].linkText} <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </div>
            </Link>
          </div>

          {/* ── CARD 4: FROSTED GLASSMORPHISM (UPPER RIGHT - COMPACT & BADGE-FREE) ── */}
          <div
            ref={card4Ref}
            className="waen-card-4 absolute top-[125px] sm:top-[132px] lg:top-[138px] xl:top-[142px] right-3 sm:right-6 lg:right-8 xl:right-14 z-30 w-[calc(50vw-18px)] sm:w-[240px] xl:w-[255px]"
          >
            <Link
              to={fourPillars[3].href}
              className="group relative block overflow-hidden rounded-2xl p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_-8px_rgba(117,65,207,0.32)] no-underline text-left"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.22) 100%)',
                backdropFilter: 'blur(30px) saturate(210%)',
                WebkitBackdropFilter: 'blur(30px) saturate(210%)',
                border: '1.5px solid rgba(255, 255, 255, 0.85)',
                boxShadow:
                  '0 20px 45px -12px rgba(117, 65, 207, 0.22), 0 6px 18px -4px rgba(0, 0, 0, 0.05), inset 0 2px 3px rgba(255, 255, 255, 0.95), inset 0 -1.5px 2px rgba(138, 92, 246, 0.12)',
              }}
            >
              {/* Specular Glass Top Highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/45 via-white/10 to-transparent rounded-t-2xl" />

              {/* Branch Attachment Dock Collar */}
              <div
                ref={dock4Ref}
                className="absolute -left-3.5 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#482b16] border-2 border-[#b88654] text-white shadow-[0_0_15px_rgba(117,65,207,0.5)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#a78bfa] animate-ping" />
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="relative z-10 text-[14px] sm:text-[15px] font-extrabold tracking-[-.02em] text-[#22133a] leading-snug transition-colors group-hover:text-[#7541cf]">
                {fourPillars[3].title}
              </h3>
              <p className="relative z-10 mt-1.5 text-[11px] sm:text-[11.5px] font-medium leading-[1.55] text-[#4d4260]">
                {fourPillars[3].description}
              </p>

              {/* Link CTA */}
              <div className="relative z-10 mt-2.5 inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-black text-[#7541cf]">
                {fourPillars[3].linkText} <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

