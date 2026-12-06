"use client";

// Procedural 3D School Students & Faculty for WAEN Campus & Classroom Environments.
// Lightweight Three.js procedural geometries with shared materials for high performance.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Shared materials across all student figures to minimize GPU draw calls
const MAT_SKIN_1 = new THREE.MeshStandardMaterial({ color: "#d2a078", roughness: 0.85 });
const MAT_SKIN_2 = new THREE.MeshStandardMaterial({ color: "#b8835e", roughness: 0.85 });
const MAT_SKIN_3 = new THREE.MeshStandardMaterial({ color: "#e8c5a2", roughness: 0.85 });
const MAT_HAIR_DARK = new THREE.MeshStandardMaterial({ color: "#1c1414", roughness: 0.9 });
const MAT_HAIR_BROWN = new THREE.MeshStandardMaterial({ color: "#3a2216", roughness: 0.9 });
const MAT_SHIRT_WHITE = new THREE.MeshStandardMaterial({ color: "#f8f7f5", roughness: 0.7 });
const MAT_BLAZER_PURPLE = new THREE.MeshStandardMaterial({ color: "#6E308F", roughness: 0.75 });
const MAT_BLAZER_PLUM = new THREE.MeshStandardMaterial({ color: "#471960", roughness: 0.75 });
const MAT_BLAZER_VIOLET = new THREE.MeshStandardMaterial({ color: "#7E22CE", roughness: 0.75 });
const MAT_PANTS_DARK = new THREE.MeshStandardMaterial({ color: "#251c2e", roughness: 0.8 });
const MAT_SKIRT = new THREE.MeshStandardMaterial({ color: "#3B1250", roughness: 0.8 });
const MAT_BACKPACK_GOLD = new THREE.MeshStandardMaterial({ color: "#DFBE7A", roughness: 0.65 });
const MAT_BACKPACK_PURPLE = new THREE.MeshStandardMaterial({ color: "#8A57A6", roughness: 0.7 });
const MAT_BOOK = new THREE.MeshStandardMaterial({ color: "#DFBE7A", roughness: 0.5 });

// ── Walking Student Figure ──────────────────────────────────────────────────
function WalkingStudent({
  x,
  z,
  heading = 0,
  pathLength = 8,
  speed = 0.5,
  offset = 0,
  blazer = MAT_BLAZER_PURPLE,
  pants = MAT_PANTS_DARK,
  skirt = false,
  backpack = MAT_BACKPACK_PURPLE,
  skin = MAT_SKIN_1,
  hair = MAT_HAIR_DARK,
  holdingBook = false,
}: {
  x: number;
  z: number;
  heading?: number;
  pathLength?: number;
  speed?: number;
  offset?: number;
  blazer?: THREE.Material;
  pants?: THREE.Material;
  skirt?: boolean;
  backpack?: THREE.Material;
  skin?: THREE.Material;
  hair?: THREE.Material;
  holdingBook?: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Group>(null);
  const legR = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const cycle = (t * speed + offset) % (pathLength * 2);
    // Ping-pong or continuous walk along heading
    const forward = cycle < pathLength;
    const progress = forward ? cycle : pathLength * 2 - cycle;
    const dir = forward ? 1 : -1;

    const angle = heading + (forward ? 0 : Math.PI);
    const walkX = x + Math.sin(angle) * progress;
    const walkZ = z + Math.cos(angle) * progress;

    const strideRate = speed * 9.5;
    const legSwing = Math.sin(t * strideRate + offset);
    const bob = Math.abs(Math.sin(t * strideRate * 2 + offset)) * 0.04;

    if (root.current) {
      root.current.position.set(walkX, 0.08 + bob, walkZ);
      root.current.rotation.y = angle;
    }
    if (armL.current) armL.current.rotation.x = legSwing * 0.45;
    if (armR.current) armR.current.rotation.x = -legSwing * 0.45;
    if (legL.current) legL.current.rotation.x = -legSwing * 0.55;
    if (legR.current) legR.current.rotation.x = legSwing * 0.55;
  });

  return (
    <group ref={root}>
      {/* Torso / Blazer */}
      <mesh material={blazer} position={[0, 1.18, 0]}>
        <capsuleGeometry args={[0.22, 0.58, 4, 8]} />
      </mesh>
      {/* Inner White Shirt Collar */}
      <mesh material={MAT_SHIRT_WHITE} position={[0, 1.48, 0.08]}>
        <boxGeometry args={[0.12, 0.14, 0.1]} />
      </mesh>

      {/* Skirt or Trousers */}
      {skirt ? (
        <mesh material={MAT_SKIRT} position={[0, 0.72, 0]}>
          <coneGeometry args={[0.3, 0.52, 8]} />
        </mesh>
      ) : null}

      {/* Head & Hair */}
      <mesh material={skin} position={[0, 1.84, 0]}>
        <sphereGeometry args={[0.22, 10, 8]} />
      </mesh>
      <mesh material={hair} position={[0, 1.98, -0.02]}>
        <sphereGeometry args={[0.23, 10, 8]} />
      </mesh>

      {/* Arms */}
      <group ref={armL} position={[-0.28, 1.42, 0]}>
        <mesh material={blazer} position={[0, -0.32, 0]}>
          <capsuleGeometry args={[0.07, 0.5, 4, 6]} />
        </mesh>
      </group>
      <group ref={armR} position={[0.28, 1.42, 0]}>
        <mesh material={blazer} position={[0, -0.32, 0]}>
          <capsuleGeometry args={[0.07, 0.5, 4, 6]} />
        </mesh>
        {holdingBook && (
          <mesh material={MAT_BOOK} position={[0.08, -0.42, 0.16]} rotation={[0.4, 0.2, -0.3]}>
            <boxGeometry args={[0.22, 0.3, 0.05]} />
          </mesh>
        )}
      </group>

      {/* Legs */}
      <group ref={legL} position={[-0.12, 0.76, 0]}>
        <mesh material={pants} position={[0, -0.36, 0]}>
          <capsuleGeometry args={[0.08, 0.55, 4, 6]} />
        </mesh>
      </group>
      <group ref={legR} position={[0.12, 0.76, 0]}>
        <mesh material={pants} position={[0, -0.36, 0]}>
          <capsuleGeometry args={[0.08, 0.55, 4, 6]} />
        </mesh>
      </group>

      {/* Backpack */}
      <mesh material={backpack} position={[0, 1.15, -0.22]}>
        <boxGeometry args={[0.36, 0.48, 0.18]} />
      </mesh>
    </group>
  );
}

// ── Seated Student at Classroom Study Table ─────────────────────────────────
function SeatedStudent({
  x,
  y = 0.42,
  z,
  rot = 0,
  blazer = MAT_BLAZER_PURPLE,
  skin = MAT_SKIN_2,
  hair = MAT_HAIR_BROWN,
  hasLaptop = true,
}: {
  x: number;
  y?: number;
  z: number;
  rot?: number;
  blazer?: THREE.Material;
  skin?: THREE.Material;
  hair?: THREE.Material;
  hasLaptop?: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (root.current) {
      // Subtle seated study breathing & head motion
      root.current.rotation.x = Math.sin(t * 0.8) * 0.03;
      root.current.rotation.y = rot + Math.sin(t * 0.4) * 0.04;
    }
  });

  return (
    <group position={[x, y, z]} ref={root}>
      {/* Torso */}
      <mesh material={blazer} position={[0, 0.46, 0]} rotation={[0.1, 0, 0]}>
        <capsuleGeometry args={[0.2, 0.48, 4, 8]} />
      </mesh>
      {/* Head */}
      <mesh material={skin} position={[0, 0.98, 0.06]}>
        <sphereGeometry args={[0.2, 10, 8]} />
      </mesh>
      <mesh material={hair} position={[0, 1.1, 0.04]}>
        <sphereGeometry args={[0.21, 10, 8]} />
      </mesh>

      {/* Arms resting forward on classroom desk */}
      <mesh material={blazer} position={[-0.22, 0.5, 0.22]} rotation={[0.9, 0.2, -0.1]}>
        <capsuleGeometry args={[0.065, 0.42, 4, 6]} />
      </mesh>
      <mesh material={blazer} position={[0.22, 0.5, 0.22]} rotation={[0.9, -0.2, 0.1]}>
        <capsuleGeometry args={[0.065, 0.42, 4, 6]} />
      </mesh>

      {/* Thighs seated horizontal */}
      <mesh material={MAT_PANTS_DARK} position={[-0.11, 0.14, 0.22]} rotation={[Math.PI * 0.5, 0, 0]}>
        <capsuleGeometry args={[0.08, 0.4, 4, 6]} />
      </mesh>
      <mesh material={MAT_PANTS_DARK} position={[0.11, 0.14, 0.22]} rotation={[Math.PI * 0.5, 0, 0]}>
        <capsuleGeometry args={[0.08, 0.4, 4, 6]} />
      </mesh>

      {/* Shins vertical down to floor */}
      <mesh material={MAT_PANTS_DARK} position={[-0.11, -0.22, 0.42]}>
        <capsuleGeometry args={[0.075, 0.38, 4, 6]} />
      </mesh>
      <mesh material={MAT_PANTS_DARK} position={[0.11, -0.22, 0.42]}>
        <capsuleGeometry args={[0.075, 0.38, 4, 6]} />
      </mesh>

      {/* Notebook or Laptop on desk */}
      {hasLaptop ? (
        <group position={[0, 0.45, 0.48]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.34, 0.015, 0.24]} />
            <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.12, -0.11]} rotation={[-0.4, 0, 0]}>
            <boxGeometry args={[0.34, 0.22, 0.012]} />
            <meshBasicMaterial color="#dfbe7a" />
          </mesh>
        </group>
      ) : (
        <mesh position={[0, 0.44, 0.44]} rotation={[-0.05, 0.1, 0]}>
          <boxGeometry args={[0.28, 0.02, 0.36]} />
          <meshStandardMaterial color="#F9F4FC" />
        </mesh>
      )}
    </group>
  );
}

// ── Teacher / Faculty Presenter at Smartboard ──────────────────────────────
function FacultyTeacher({ x, y = 0, z }: { x: number; y?: number; z: number }) {
  const root = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (root.current) {
      root.current.rotation.y = Math.PI * 0.85 + Math.sin(t * 0.4) * 0.12;
    }
    if (armR.current) {
      // Presentation pointing gesture towards smartboard
      armR.current.rotation.z = -0.6 + Math.sin(t * 1.2) * 0.2;
      armR.current.rotation.x = 0.5 + Math.sin(t * 0.9) * 0.15;
    }
  });

  return (
    <group position={[x, y, z]} ref={root}>
      {/* Formal Executive Teacher Attire */}
      <mesh material={MAT_BLAZER_PLUM} position={[0, 1.28, 0]}>
        <capsuleGeometry args={[0.24, 0.65, 4, 8]} />
      </mesh>
      <mesh material={MAT_SHIRT_WHITE} position={[0, 1.62, 0.08]}>
        <boxGeometry args={[0.14, 0.16, 0.1]} />
      </mesh>
      <mesh material={MAT_SKIN_3} position={[0, 1.98, 0]}>
        <sphereGeometry args={[0.22, 10, 8]} />
      </mesh>
      <mesh material={MAT_HAIR_DARK} position={[0, 2.12, -0.02]}>
        <sphereGeometry args={[0.23, 10, 8]} />
      </mesh>

      {/* Left Arm holding teacher clipboard */}
      <mesh material={MAT_BLAZER_PLUM} position={[-0.32, 1.34, 0.12]} rotation={[0.7, 0.2, 0]}>
        <capsuleGeometry args={[0.075, 0.48, 4, 6]} />
      </mesh>
      <mesh material={MAT_BOOK} position={[-0.34, 1.22, 0.32]} rotation={[0.4, 0, 0]}>
        <boxGeometry args={[0.24, 0.32, 0.04]} />
      </mesh>

      {/* Right Arm Gesturing */}
      <group ref={armR} position={[0.32, 1.54, 0]}>
        <mesh material={MAT_BLAZER_PLUM} position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.075, 0.5, 4, 6]} />
        </mesh>
      </group>

      {/* Trousers */}
      <mesh material={MAT_PANTS_DARK} position={[-0.13, 0.55, 0]}>
        <capsuleGeometry args={[0.09, 0.82, 4, 6]} />
      </mesh>
      <mesh material={MAT_PANTS_DARK} position={[0.13, 0.55, 0]}>
        <capsuleGeometry args={[0.09, 0.82, 4, 6]} />
      </mesh>
    </group>
  );
}

// ── WAEN School Campus Entrance Sign ────────────────────────────────────────
function WAENEntrySign() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#F9F4FC";
      ctx.fillRect(0, 0, 1024, 256);
      ctx.fillStyle = "#471960";
      ctx.fillRect(0, 0, 1024, 16);
      ctx.fillStyle = "#6E308F";
      ctx.textAlign = "center";
      ctx.font = "800 128px 'Inter', Arial, sans-serif";
      ctx.fillText("WAEN", 512, 150);
      ctx.font = "bold 28px 'Inter', Arial, sans-serif";
      ctx.fillText("WESTERN AUSTRALIA EDUCATION NETWORK", 512, 198);
      ctx.fillStyle = "#DFBE7A";
      ctx.fillRect(240, 222, 544, 8);
    }
    const tx = new THREE.CanvasTexture(canvas);
    tx.colorSpace = THREE.SRGBColorSpace;
    return tx;
  }, []);

  return (
    <mesh position={[0, 5.78, 0.145]}>
      <planeGeometry args={[3.2, 0.8]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

// ── Master SchoolStudents Component ─────────────────────────────────────────
export default function SchoolStudents({ mobile = false }: { mobile?: boolean }) {
  return (
    <group>
      {/* 1. School Entrance Portal Sign */}
      <WAENEntrySign />

      {/* 2. Outer Campus Entrance Courtyard (Students approaching entrance) */}
      <WalkingStudent
        x={-3.2}
        z={16}
        heading={Math.PI}
        pathLength={6}
        speed={0.48}
        offset={0}
        blazer={MAT_BLAZER_PURPLE}
        skirt
        backpack={MAT_BACKPACK_GOLD}
        holdingBook
      />
      <WalkingStudent
        x={3.4}
        z={19}
        heading={Math.PI}
        pathLength={7}
        speed={0.52}
        offset={2.1}
        blazer={MAT_BLAZER_VIOLET}
        pants={MAT_PANTS_DARK}
        backpack={MAT_BACKPACK_PURPLE}
      />
      {!mobile && (
        <WalkingStudent
          x={-4.8}
          z={22}
          heading={Math.PI * 0.95}
          pathLength={8}
          speed={0.42}
          offset={4.5}
          blazer={MAT_BLAZER_PLUM}
          pants={MAT_PANTS_DARK}
          backpack={MAT_BACKPACK_GOLD}
        />
      )}

      {/* 3. Entrance Threshold & Corridor (Students inside school building) */}
      <WalkingStudent
        x={-1.8}
        z={-2}
        heading={Math.PI}
        pathLength={5}
        speed={0.46}
        offset={1.2}
        blazer={MAT_BLAZER_PURPLE}
        skirt
        holdingBook
      />
      <WalkingStudent
        x={2.2}
        z={-5}
        heading={Math.PI * 0.98}
        pathLength={6}
        speed={0.44}
        offset={3.4}
        blazer={MAT_BLAZER_VIOLET}
        pants={MAT_PANTS_DARK}
      />

      {/* 4. Classroom / Learning Space (Seated Students Studying at Collaborative Tables) */}
      <SeatedStudent x={-2.5} z={-17.5} rot={0} blazer={MAT_BLAZER_PURPLE} hasLaptop />
      <SeatedStudent x={-1.8} z={-17.5} rot={0.2} blazer={MAT_BLAZER_PLUM} hasLaptop={false} />
      <SeatedStudent x={2.5} z={-17.5} rot={-0.1} blazer={MAT_BLAZER_VIOLET} hasLaptop />

      {!mobile && (
        <>
          <SeatedStudent x={0} z={-20.8} rot={0} blazer={MAT_BLAZER_PURPLE} hasLaptop />
          <SeatedStudent x={0.8} z={-20.8} rot={-0.2} blazer={MAT_BLAZER_PLUM} hasLaptop={false} />
        </>
      )}

      {/* 5. Faculty Teacher presenting at the Interactive Classroom Display */}
      <FacultyTeacher x={-5.8} y={0} z={-19.5} />
    </group>
  );
}
