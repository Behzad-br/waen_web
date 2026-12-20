import React, { useRef, useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import {
  geoOrthographic,
  geoPath,
  geoInterpolate,
  geoDistance,
  geoGraticule10,
} from "d3-geo";
import { feature, mesh } from "topojson-client";
import worldData from "world-atlas/countries-110m.json";

/**
 * Rotating Crystal Globe with a REAL world map
 * - Real Natural Earth country geometry (world-atlas 110m) projected with a true
 *   orthographic projection (correct clipping at the horizon, no broken shapes)
 * - Pakistan & Australia are highlighted and labelled, linked by a flight arc
 * - The globe gently sways around the Pakistan <-> Western Australia region so the
 *   two key places always stay visible (instead of spinning them out of view)
 * - Mouse parallax is smoothed and does NOT restart the animation
 */

const LAND = feature(worldData, worldData.objects.land);
const COUNTRIES = feature(worldData, worldData.objects.countries).features;
const BORDERS = mesh(worldData, worldData.objects.countries, (a, b) => a !== b);
const GRATICULE = geoGraticule10();

// ISO numeric ids used by world-atlas
const PAKISTAN_ID = "586";
const AUSTRALIA_ID = "036";
const PAKISTAN = COUNTRIES.find((c) => c.id === PAKISTAN_ID);
const AUSTRALIA = COUNTRIES.find((c) => c.id === AUSTRALIA_ID);

// Key locations [lon, lat]
const ISLAMABAD = [73.04, 33.68];
const PERTH = [115.86, -31.95];

// View: centered between Pakistan and Western Australia across the equator
const BASE_LON = 94;
const BASE_LAT = 3;
const SWAY_LON = 8; // degrees of gentle left/right sway

export default function HeroGlobe3D({ mouseOffset = { x: 0, y: 0 } }) {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    mouseRef.current = { x: mouseOffset.x || 0, y: mouseOffset.y || 0 };
  }, [mouseOffset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let visible = true;
    let frame = 0;
    // phones/tablets draw every other frame (30fps) and advance twice as far, so the motion keeps its speed
    const step = window.matchMedia("(pointer: coarse)").matches ? 2 : 1;
    let cssW = 0;
    let cssH = 0;
    let dpr = 1;
    let phase = 0;
    let pulse = 0;
    const smooth = { x: 0, y: 0 };

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, step === 2 ? 1.5 : 2);
      cssW = rect.width;
      cssH = rect.height;
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const projection = geoOrthographic().clipAngle(90).precision(0.4);
    const path = geoPath(projection, ctx);

    const drawNode = (x, y, offset) => {
      const p = Math.sin(pulse * 3 + offset) * 3;
      // Outer pulse
      ctx.beginPath();
      ctx.arc(x, y, 12 + p, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(168, 85, 247, 0.22)";
      ctx.fill();
      // Secondary violet pulse
      ctx.beginPath();
      ctx.arc(x, y, 9 + p * 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(192, 132, 252, 0.75)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Main core node (WAEN brand plum/purple)
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#471960";
      ctx.fill();
      ctx.strokeStyle = "#A855F7";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Center beacon spark
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
    };

    const drawLabel = (text, x, y) => {
      ctx.save();
      ctx.font = "800 12px 'Inter', 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.textBaseline = "middle";
      const padX = 12;
      const w = ctx.measureText(text).width + padX * 2;
      const h = 26;
      const rx = x - w / 2;
      const ry = y - h / 2;
      ctx.shadowColor = "rgba(71, 25, 96, 0.35)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
      // White pearl glass pill
      ctx.fillStyle = "rgba(255, 255, 255, 0.97)";
      ctx.beginPath();
      ctx.roundRect(rx, ry, w, h, 13);
      ctx.fill();
      ctx.shadowColor = "transparent";
      // Violet hairline border
      ctx.strokeStyle = "rgba(168, 85, 247, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Text in rich WAEN brand plum
      ctx.fillStyle = "#471960";
      ctx.textAlign = "center";
      ctx.fillText(text, x, y + 0.5);
      ctx.restore();
    };

    const render = () => {
      if (!visible) {
        animationFrameId = 0;
        return;
      }
      frame += 1;
      if (frame % step) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      // Smooth mouse parallax
      smooth.x += (mouseRef.current.x - smooth.x) * 0.06;
      smooth.y += (mouseRef.current.y - smooth.y) * 0.06;

      const cx = cssW / 2;
      // Complete sphere radius scaled to fit gracefully within the hero height with ample navbar clearance
      const R = Math.min(cssH * 0.39, cssW * 0.35, 315);
      // Shift globe center downward so top labels and arc clear the fixed navbar comfortably
      const cy = cssH * 0.565;

      const lon0 =
        BASE_LON + Math.sin(phase) * SWAY_LON + smooth.x * 6;
      const lat0 = BASE_LAT - smooth.y * 4;

      projection
        .scale(R)
        .translate([cx, cy])
        .rotate([-lon0, -lat0, 0]);

      pulse += 0.035 * step;

      // ── 0. Soft grounding shadow beneath complete globe ──
      const shadowGrad = ctx.createRadialGradient(cx, cy + R * 0.96, R * 0.05, cx, cy + R * 0.96, R * 0.7);
      shadowGrad.addColorStop(0, "rgba(71, 25, 96, 0.20)");
      shadowGrad.addColorStop(0.35, "rgba(110, 48, 143, 0.10)");
      shadowGrad.addColorStop(0.7, "rgba(147, 51, 234, 0.04)");
      shadowGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + R * 0.96, R * 0.7, R * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();

      // ── 1. Atmospheric glow (Rich WAEN Purple & Violet Mist) ──
      const glowGrad = ctx.createRadialGradient(cx, cy, R * 0.65, cx, cy, R * 1.32);
      glowGrad.addColorStop(0, "rgba(110, 48, 143, 0.25)");
      glowGrad.addColorStop(0.45, "rgba(147, 51, 234, 0.15)");
      glowGrad.addColorStop(0.75, "rgba(192, 132, 252, 0.08)");
      glowGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.32, 0, Math.PI * 2);
      ctx.fill();

      // ── 2. Luminous pearl crystal ocean sphere ──
      const sphereGrad = ctx.createRadialGradient(
        cx - R * 0.18,
        cy - R * 0.72,
        R * 0.05,
        cx,
        cy,
        R * 1.02
      );
      sphereGrad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
      sphereGrad.addColorStop(0.4, "rgba(252, 248, 255, 0.94)");
      sphereGrad.addColorStop(0.75, "rgba(244, 233, 254, 0.91)");
      sphereGrad.addColorStop(1, "rgba(226, 204, 246, 0.88)");
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Clip everything below to the sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      // ── 3. Subtle graticule in WAEN brand purple ──
      ctx.beginPath();
      path(GRATICULE);
      ctx.strokeStyle = "rgba(110, 48, 143, 0.14)";
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // ── 4. Land (all continents) in luminous, light-translucent violet gradient (Permits crystal-clear text contrast) ──
      const landGrad = ctx.createLinearGradient(cx - R * 0.6, cy - R, cx + R * 0.6, cy + R);
      landGrad.addColorStop(0, "rgba(168, 85, 247, 0.40)");   // luminous soft violet
      landGrad.addColorStop(0.5, "rgba(139, 92, 246, 0.46)"); // royal purple translucent
      landGrad.addColorStop(1, "rgba(107, 33, 168, 0.54)");   // deep plum base
      ctx.beginPath();
      path(LAND);
      ctx.fillStyle = landGrad;
      ctx.fill();

      // Country borders - crisp luminous white hairline
      ctx.beginPath();
      path(BORDERS);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.80)";
      ctx.lineWidth = 0.75;
      ctx.stroke();

      // Coastline - crisp luminous lavender hairline
      ctx.beginPath();
      path(LAND);
      ctx.strokeStyle = "rgba(192, 132, 252, 0.65)";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // ── 5. Highlight Pakistan & Australia (Radiant WAEN Royal Purple with Violet Glow) ──
      [PAKISTAN, AUSTRALIA].forEach((country) => {
        if (!country) return;
        ctx.save();
        ctx.beginPath();
        path(country);
        ctx.fillStyle = "rgba(126, 34, 206, 0.78)";
        ctx.shadowColor = "rgba(168, 85, 247, 0.75)";
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#C084FC";
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
      });

      ctx.restore(); // end sphere clip

      // ── 6. Flight arc: Islamabad -> Perth (Great circle, radiant dual-glow beam) ──
      const center = [lon0, lat0];
      const interp = geoInterpolate(ISLAMABAD, PERTH);
      const steps = 60;
      ctx.save();
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const pt = interp(t);
        if (geoDistance(pt, center) > 1.45) {
          started = false;
          continue;
        }
        const [px, py] = projection(pt);
        const lift = Math.sin(t * Math.PI) * R * 0.14;
        if (!started) {
          ctx.moveTo(px, py - lift);
          started = true;
        } else {
          ctx.lineTo(px, py - lift);
        }
      }
      // Glowing violet beam track (NO GOLD)
      ctx.strokeStyle = "rgba(168, 85, 247, 0.55)";
      ctx.lineWidth = 5;
      ctx.stroke();
      // Inner crisp white core
      ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
      ctx.lineWidth = 3.2;
      ctx.stroke();
      // Moving laser dashes (WAEN brand purple)
      ctx.strokeStyle = "#6E308F";
      ctx.lineWidth = 2.4;
      ctx.setLineDash([8, 5]);
      ctx.lineDashOffset = -pulse * 24;
      ctx.stroke();
      ctx.restore();

      // ── 7. Nodes + labels ──
      const pPak = projection(ISLAMABAD);
      const pPerth = projection(PERTH);
      if (geoDistance(ISLAMABAD, center) < Math.PI / 2 - 0.05 && pPak) {
        drawNode(pPak[0], pPak[1], 0);
        drawLabel("Pakistan", pPak[0] - 20, pPak[1] - 34);
      }
      if (geoDistance(PERTH, center) < Math.PI / 2 - 0.05 && pPerth) {
        drawNode(pPerth[0], pPerth[1], Math.PI);
        drawLabel("Western Australia", pPerth[0], pPerth[1] - 26);
      }

      // ── 9. Orbit ring + satellite (Full 3D orbit around complete globe) ──
      ctx.save();
      ctx.beginPath();
      const tilt = -0.12;
      ctx.ellipse(cx, cy, R * 1.18, R * 0.46, tilt, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(168, 85, 247, 0.35)"; // Soft violet orbit (NO GOLD)
      ctx.lineWidth = 1.3;
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -pulse * 12;
      ctx.stroke();
      ctx.setLineDash([]);

      const satAngle = (pulse * 0.3) % (Math.PI * 2);
      const cosA = Math.cos(satAngle);
      const sinA = Math.sin(satAngle);
      const unrotX = cosA * R * 1.18;
      const unrotY = sinA * R * 0.46;
      const satX = cx + unrotX * Math.cos(tilt) - unrotY * Math.sin(tilt);
      const satY = cy + unrotX * Math.sin(tilt) + unrotY * Math.cos(tilt);
      ctx.fillStyle = "#A855F7"; // Violet satellite dot (NO GOLD)
      ctx.shadowColor = "#C084FC";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(satX, satY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (!shouldReduceMotion) {
        phase += 0.0045 * step;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // the globe is only drawn while it is on screen
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !animationFrameId) animationFrameId = requestAnimationFrame(render);
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [shouldReduceMotion]);

  return (
    <div className="w-full h-full relative pointer-events-none flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}
