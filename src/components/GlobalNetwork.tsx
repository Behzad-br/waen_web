import { Line, OrbitControls, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const routes: [number, number, number][][] = [
  [
    [-1.5, -0.7, 1.25],
    [-0.75, 1.7, 1.45],
    [1.25, 0.35, 1.6],
  ],
  [
    [-1.5, -0.7, 1.25],
    [-0.2, 1.95, 0.35],
    [1.55, 0.68, 1.05],
  ],
  [
    [-1.5, -0.7, 1.25],
    [0.6, 1.65, -0.35],
    [1.2, 1.05, 1.3],
  ],
];

const nodePositions: [number, number, number][] = [
  [-1.5, -0.7, 1.25],
  [1.25, 0.35, 1.6],
  [1.55, 0.68, 1.05],
  [1.2, 1.05, 1.3],
];

function NetworkObject({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += delta * 0.055;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.08, -0.35, -0.05]}>
      <mesh>
        <icosahedronGeometry args={[2.02, 3]} />
        <meshBasicMaterial
          color="#c4a6dc"
          wireframe
          transparent
          opacity={0.19}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.94, 48, 48]} />
        <meshBasicMaterial
          color="#2a1844"
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>

      {routes.map((route, index) => (
        <Line
          key={index}
          points={route}
          color={["#efe6f7", "#9b72c0", "#653e8a"][index]}
          lineWidth={1.4}
          transparent
          opacity={0.9}
        />
      ))}

      {nodePositions.map((position, index) => (
        <group position={position} key={position.join("-")}>
          <mesh>
            <sphereGeometry args={[index === 0 ? 0.085 : 0.06, 18, 18]} />
            <meshBasicMaterial
              color={index === 0 ? "#efe6f7" : "#ffffff"}
              toneMapped={false}
            />
          </mesh>
          <mesh>
            <ringGeometry args={[0.11, 0.135, 32]} />
            <meshBasicMaterial
              color={index === 0 ? "#efe6f7" : "#9b72c0"}
              transparent
              opacity={0.55}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}

      <Sparkles
        count={reducedMotion ? 24 : 70}
        scale={5.5}
        size={1.5}
        speed={reducedMotion ? 0 : 0.12}
        opacity={0.4}
        color="#d4bce8"
      />
    </group>
  );
}

export default function GlobalNetwork() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  return (
    <div className="network-canvas" data-cursor="DRAG">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.8], fov: 44 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop={reducedMotion ? "demand" : "always"}
      >
        <NetworkObject reducedMotion={reducedMotion} />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI * 0.32}
          maxPolarAngle={Math.PI * 0.68}
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.18}
          dampingFactor={0.045}
          enableDamping
        />
      </Canvas>
      <span className="network-drag-hint" aria-hidden="true">
        Drag to orbit
      </span>
    </div>
  );
}
