import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function Field({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const { positions, links } = useMemo(() => {
    const count = 86;
    const positions = new Float32Array(count * 3);
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < count; i += 1) {
      const x = (Math.random() - 0.5) * 8.4;
      const y = (Math.random() - 0.5) * 4.8;
      const z = (Math.random() - 0.5) * 3.2;
      positions.set([x, y, z], i * 3);
      points.push(new THREE.Vector3(x, y, z));
    }
    const segments: number[] = [];
    points.forEach((point, index) => {
      points.forEach((other, otherIndex) => {
        if (otherIndex <= index) return;
        if (point.distanceTo(other) < 1.35) {
          segments.push(point.x, point.y, point.z, other.x, other.y, other.z);
        }
      });
    });
    return { positions, links: new Float32Array(segments) };
  }, []);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current.x = event.clientX / window.innerWidth - 0.5;
      pointer.current.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y += delta * 0.035;
    group.current.rotation.x +=
      (pointer.current.y * 0.18 - group.current.rotation.x) * 0.04;
    group.current.rotation.y += pointer.current.x * 0.004;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#7eb6ff"
          size={0.028}
          transparent
          opacity={0.85}
          depthWrite={false}
        />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[links, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4f7fb8" transparent opacity={0.22} />
      </lineSegments>
    </group>
  );
}

export function HeroField() {
  const holder = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.matchMedia("(min-width: 900px)").matches;
    const motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAllowed(fine && wide && motion);
  }, []);

  useEffect(() => {
    if (!holder.current || !allowed) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(holder.current);
    return () => observer.disconnect();
  }, [allowed]);

  if (!allowed) {
    return <div className="world-hero-fallback" aria-hidden="true" />;
  }

  return (
    <div className="world-hero-field" ref={holder} aria-hidden="true">
      {visible ? (
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 48 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <Field reduced={false} />
        </Canvas>
      ) : null}
    </div>
  );
}
