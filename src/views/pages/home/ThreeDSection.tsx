import React, { useRef, useLayoutEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Float, Environment, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// -----------------------------------------------------
// 1. Scene Elements
// -----------------------------------------------------
// Logo images are colour artwork: sRGB, with anisotropic filtering for oblique views.
// Runs once the texture has loaded, before it is first drawn.
const prepareTexture = (tex: THREE.Texture | THREE.Texture[]) => {
  for (const t of Array.isArray(tex) ? tex : [tex]) {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
  }
};

const CentralGlobe = () => {
  const crest = useTexture('/assets/waen-crest.png', prepareTexture);
  const disc = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (disc.current) disc.current.rotation.y = state.clock.elapsedTime * 0.5;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={1}>
      <group ref={disc}>
        {/* Disc body */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[2.1, 2.1, 0.3, 96]} />
          <meshStandardMaterial color="#5b3490" emissive="#3b1d6e" emissiveIntensity={0.4} roughness={0.3} metalness={0.5} />
        </mesh>
        {/* Logo crest - both faces */}
        <mesh position={[0, 0, 0.16]}>
          <circleGeometry args={[2.05, 96]} />
          <meshBasicMaterial map={crest} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -0.16]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[2.05, 96]} />
          <meshBasicMaterial map={crest} toneMapped={false} />
        </mesh>
      </group>

    </Float>
  );
};

// WAEN crest icon on a glowing purple medallion
const IconMedallion = ({ src }: { src: string }) => {
  const texture = useTexture(src, prepareTexture);
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.25;
  });

  return (
    <group ref={group}>
      {/* Medallion disc */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.25, 64]} />
        <meshStandardMaterial color="#7c3aed" emissive="#5b21b6" emissiveIntensity={0.6} roughness={0.25} metalness={0.5} />
      </mesh>
      {/* Glowing rim */}
      <mesh>
        <torusGeometry args={[1.5, 0.07, 24, 96]} />
        <meshStandardMaterial color="#e9d5ff" emissive="#d8b4fe" emissiveIntensity={1.5} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.25, 0.02, 16, 96]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </mesh>
      {/* Icon front */}
      <mesh position={[0, 0, 0.14]}>
        <planeGeometry args={[2, 2]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
      {/* Icon back */}
      <mesh position={[0, 0, -0.14]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2, 2]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
    </group>
  );
};

interface StationProps {
  position: [number, number, number];
  rotation: [number, number, number];
  num?: string;
  title: string;
  desc?: string;
  symbol: React.ReactNode;
}

const Station = ({ position, rotation, num, title, desc, symbol }: StationProps) => {
  return (
    <group position={position} rotation={rotation}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Base platform */}
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[2, 2.5, 0.2, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.2} />
        </mesh>
        
        {/* 3D Symbol */}
        <group position={[0, 1.2, 0]}>
          {symbol}
        </group>

        {/* Glassmorphic Panel (HTML overlay) */}
        <Html position={[0, -0.4, 1.5]} transform distanceFactor={5} zIndexRange={[100, 0]}>
          <div style={{
            width: '320px',
            // solid glass instead of backdrop blur: these panels move every frame, and a blur
            // behind a moving 3D-transformed element is repainted every frame
            background: 'rgba(255, 255, 255, 0.94)',
            borderRadius: '24px',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(107, 70, 193, 0.15), 0 0 0 1px rgba(255,255,255,1) inset',
            color: '#111',
            fontFamily: '"Space Grotesk", sans-serif',
            textAlign: 'left'
          }}>
            {num && (
              <div style={{
                display: 'inline-block',
                padding: '4px 12px',
                background: '#f3e8ff',
                color: '#6b46c1',
                borderRadius: '20px',
                fontWeight: 800,
                fontSize: '0.8rem',
                marginBottom: '12px'
              }}>
                {num}
              </div>
            )}
            <h3 style={{ fontSize: '1.4rem', fontWeight: 900, marginBottom: desc ? '8px' : '0px', letterSpacing: '-0.02em', lineHeight: 1.1 }}>{title}</h3>
            {desc && <p style={{ fontSize: '0.95rem', color: '#555', fontWeight: 500, lineHeight: 1.4 }}>{desc}</p>}
          </div>
        </Html>
      </Float>
    </group>
  );
};

// -----------------------------------------------------
// 2. Camera Rig (Scroll Driven)
// -----------------------------------------------------
// Camera waypoints: each station is framed from the front (along its facing direction)
const stationCam = (pos: [number, number, number], rotY: number, dist = 9.5) => ({
  pos: new THREE.Vector3(pos[0] + Math.sin(rotY) * dist, pos[1] + 1.8, pos[2] + Math.cos(rotY) * dist),
  look: new THREE.Vector3(pos[0], pos[1] + 0.8, pos[2]),
});

const WAYPOINTS: { t: number; pos: THREE.Vector3; look: THREE.Vector3 }[] = [
  { t: 0.0, pos: new THREE.Vector3(0, 5, 20), look: new THREE.Vector3(0, 0, -3) },
  { t: 0.1, pos: new THREE.Vector3(0, 5, 20), look: new THREE.Vector3(0, 0, -3) },
  { t: 0.2, ...stationCam([-8, 0, 0], Math.PI / 4) },
  { t: 0.3, ...stationCam([-8, 0, 0], Math.PI / 4) },
  { t: 0.4, ...stationCam([8, 0, 0], -Math.PI / 4) },
  { t: 0.5, ...stationCam([8, 0, 0], -Math.PI / 4) },
  { t: 0.6, ...stationCam([8, 0, -12], -Math.PI / 1.5) },
  { t: 0.7, ...stationCam([8, 0, -12], -Math.PI / 1.5) },
  { t: 0.8, ...stationCam([-8, 0, -12], Math.PI / 1.5) },
  { t: 0.9, ...stationCam([-8, 0, -12], Math.PI / 1.5) },
  { t: 1.0, pos: new THREE.Vector3(0, 14, 26), look: new THREE.Vector3(0, 0, -5) },
];

const CameraRig = ({ progress }: { progress: React.MutableRefObject<number> }) => {
  const currentLook = useRef(new THREE.Vector3(0, 0, -3));
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());

  useFrame(({ camera }) => {
    const offset = progress.current;

    // Find the surrounding waypoints and ease between them
    let i = 0;
    while (i < WAYPOINTS.length - 2 && offset > WAYPOINTS[i + 1].t) i++;
    const a = WAYPOINTS[i];
    const b = WAYPOINTS[i + 1];
    const raw = THREE.MathUtils.clamp((offset - a.t) / (b.t - a.t), 0, 1);
    const k = THREE.MathUtils.smoothstep(raw, 0, 1);

    targetPos.current.lerpVectors(a.pos, b.pos, k);
    targetLook.current.lerpVectors(a.look, b.look, k);

    // Narrow (phone) screens: widen the vertical field of view so stations fit across.
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = cam.aspect || 1;
    const wantFov = aspect >= 1.2 ? 45 : Math.min(95, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(22.5)) * (1.2 / aspect))));
    if (Math.abs(cam.fov - wantFov) > 0.1) { cam.fov = wantFov; cam.updateProjectionMatrix(); }

    camera.position.lerp(targetPos.current, 0.08);
    currentLook.current.lerp(targetLook.current, 0.08);
    camera.lookAt(currentLook.current);
  });

  return null;
};

// -----------------------------------------------------
// 3. Main Scene Assembly
// -----------------------------------------------------
export default function ThreeDSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const titleRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [inView, setInView] = useState(false);

  // the 3D scene is only drawn while it is on screen, so the rest of the page scrolls freely
  useLayoutEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '200px 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Page scroll drives the camera: the section is pinned (sticky) while the wrapper scrolls past
  useLayoutEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      progress.current = p;

      // Title fades, lifts and blurs away as soon as scrolling begins
      if (titleRef.current) {
        const f = Math.min(1, p / 0.08);
        titleRef.current.style.opacity = String(1 - f);
        titleRef.current.style.transform = `translateY(${-60 * f}px) scale(${1 + 0.08 * f})`;
        titleRef.current.style.filter = `blur(${8 * f}px)`;
      }

      let step = 0;
      if (p > 0.1 && p <= 0.3) step = 1;
      else if (p > 0.3 && p <= 0.5) step = 2;
      else if (p > 0.5 && p <= 0.7) step = 3;
      else if (p > 0.7 && p <= 0.9) step = 4;
      else if (p > 0.9) step = 5;
      setActiveStep((prev) => (prev === step ? prev : step));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={wrapperRef} style={{ position: 'relative', width: '100%', height: '600vh' }}>
    <section style={{ width: '100%', height: '100vh', position: 'sticky', top: 0, background: '#fcfcfc', overflow: 'hidden' }}>
      
      {/* Static Header UI */}
      <style>{`
        .waen-title-wrap { position: relative; display: inline-block; filter: drop-shadow(0 3px 3px rgba(91, 52, 144, 0.22)) drop-shadow(0 1px 1px rgba(0, 0, 0, 0.18)); }
        .waen-title {
          margin: 0;
          font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
          font-weight: 900;
          font-size: clamp(2rem, 4.6vw, 4.2rem);
          letter-spacing: -0.035em;
          line-height: 1.15;
          white-space: nowrap;
        }
        @media (max-width: 767px) {
          .waen-title { white-space: normal; font-size: clamp(1.6rem, 8.2vw, 2.4rem); line-height: 1.12; }
          .waen-title .blk, .waen-title .pur { display: block; }
          .waen-steps { left: 0 !important; right: 0; top: 188px !important; transform: none !important; flex-direction: row !important; justify-content: center; gap: 6px !important; padding: 0 8px; }
          .waen-steps > div { gap: 5px !important; transform-origin: center !important; }
          .waen-steps span { font-size: 0.64rem !important; }
          .waen-steps > div > div { width: 22px !important; height: 22px !important; font-size: 0.55rem !important; }
          .waen-steps > div:not(:has(div[style*="107, 70, 193"])) span { display: none; }
        }
        .waen-title .cap { font-size: 1em; font-weight: inherit; }
        .waen-title .blk, .waen-title .pur {
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: waenShine 4.5s linear infinite;
        }
        .waen-title .blk {
          background-image: linear-gradient(110deg, #111827 0%, #374151 28%, #111827 44%, #4b5563 48.5%, #9ca3af 50%, #4b5563 51.5%, #111827 56%, #374151 80%, #111827 100%);
        }
        .waen-title .pur {
          background-image: linear-gradient(110deg, #5b3490 0%, #5b3490 44%, #7d52b8 48.5%, #b79be0 50%, #7d52b8 51.5%, #5b3490 56%, #5b3490 100%);
        }
        @keyframes waenShine { 0% { background-position: 150% 0; } 100% { background-position: -100% 0; } }
        @media (hover: none), (max-width: 900px) {
          .waen-title .blk, .waen-title .pur { animation: none; background-position: 50% 0; }
        }
      `}</style>
      <div ref={titleRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 10, textAlign: 'center', padding: '92px 20px 20px', pointerEvents: 'none', willChange: 'opacity, transform, filter' }}>
        <div className="waen-title-wrap">
          <h2 className="waen-title">
            <span className="blk">WACE</span>{' '}
            <span className="pur">Differences</span>
          </h2>
        </div>
      </div>

      <p style={{ position: 'absolute', left: '50%', bottom: '22px', transform: 'translateX(-50%)', zIndex: 10, width: 'min(760px, calc(100% - 190px))', margin: 0, padding: '13px 22px', borderRadius: '999px', border: '1px solid #e6d8f8', background: 'rgba(255,255,255,0.95)', boxShadow: '0 18px 34px -24px rgba(76,29,149,0.7)', textAlign: 'center', fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 900, fontSize: 'clamp(0.64rem, 1.15vw, 0.92rem)', letterSpacing: '0.08em', lineHeight: 1.45, color: '#4c1d95', pointerEvents: 'none' }}>
        Western Australian Curriculum Distinctive Features
      </p>

      {/* Progress Indicator UI */}
      <div className="waen-steps" style={{ position: 'absolute', left: '40px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {[
          { num: '01', label: 'Examination' },
          { num: '02', label: 'Assessment' },
          { num: '03', label: 'Specialization' },
          { num: '04', label: 'Integration' }
        ].map((item, i) => {
          const isActive = activeStep === i + 1;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px', opacity: isActive ? 1 : 0.4, transition: 'opacity 0.3s ease', transform: isActive ? 'scale(1.05)' : 'scale(1)', transformOrigin: 'left center' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: isActive ? '#6b46c1' : '#ddd', color: isActive ? '#fff' : '#666', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.7rem' }}>
                {item.num}
              </div>
              <span style={{ fontWeight: 700, color: '#111', fontSize: '0.9rem' }}>{item.label}</span>
            </div>
          );
        })}
      </div>

      {/* R3F Canvas */}
      <Canvas frameloop={inView ? 'always' : 'never'} dpr={[1, 1.5]} camera={{ position: [0, 5, 20], fov: 45 }}>
        <color attach="background" args={['#fdfbfe']} />
        
        <ambientLight intensity={1.5} color="#ffffff" />
        <directionalLight position={[10, 20, 10]} intensity={2} color="#ffffff" castShadow />
        <pointLight position={[-10, 5, -10]} intensity={3} color="#c084fc" />
        <pointLight position={[0, 10, 0]} intensity={2} color="#e9d5ff" />

        {/* Atmospheric Fog */}
        <fog attach="fog" args={['#fdfbfe', 15, 50]} />

        {/* Own Suspense inside the Canvas: while textures load, the suspension must stay in here.
            If it escapes, R3F suspends the outer React tree and its cleanup kills the WebGL context (blank canvas). */}
        <Suspense fallback={null}>
          <CameraRig progress={progress} />

          <CentralGlobe />

          {/* Station 1 */}
          <Station 
            position={[-8, 0, 0]} 
            rotation={[0, Math.PI/4, 0]}
            title="No End of Year Exams"
            desc="Until Year 12"
            symbol={<IconMedallion src="/assets/icons/book.svg" />}
          />
          
          {/* Station 2 */}
          <Station 
            position={[8, 0, 0]} 
            rotation={[0, -Math.PI/4, 0]}
            title="Continuous Assessment"
            desc="50% Formative and 50% Summative assessment"
            symbol={<IconMedallion src="/assets/icons/torch.svg" />}
          />

          {/* Station 3 */}
          <Station 
            position={[8, 0, -12]} 
            rotation={[0, -Math.PI/1.5, 0]}
            title="No Early Specialization"
            desc="No division of Arts and Science Group until Year 11"
            symbol={<IconMedallion src="/assets/icons/tree.svg" />}
          />

          {/* Station 4 */}
          <Station 
            position={[-8, 0, -12]} 
            rotation={[0, Math.PI/1.5, 0]}
            title="Government backed Curriculum"
            desc="Approved & Backed by Government of Western Australia"
            symbol={<IconMedallion src="/assets/icons/kangaroo.svg" />}
          />

        </Suspense>
        
        {/* Soft realistic lighting reflections (local HDR; own Suspense so it never blocks the scene) */}
        <Suspense fallback={null}>
          <Environment files="/assets/hdri/potsdamer_platz_1k.hdr" />
        </Suspense>
      </Canvas>
    </section>
    </div>
  );
}
