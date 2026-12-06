"use client";

// Drives the camera every frame — eases toward the scroll-mapped position/look-at from
// cameraPath, plus subtle idle "breathing" and a scroll-velocity look wobble.
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getCameraState } from "../../../../controllers/for-schools/cameraPath";
import { scrollState } from "../../../../controllers/for-schools/scrollStore";

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

export default function CameraRig() {
  const smoothProgress = useRef(0);

  useFrame(({ camera, clock }, delta) => {
    // Clamped delta → continuous exponential smoothing for buttery-smooth Steadicam crane feel
    const dt = Math.min(delta, 0.05);
    const target = scrollState.progress;
    
    // Continuous smooth dampening: zero sudden acceleration jumps across all framerates (60Hz / 120Hz / 144Hz)
    smoothProgress.current = THREE.MathUtils.damp(smoothProgress.current, target, 4.2, dt);

    const { position, target: lookAt } = getCameraState(smoothProgress.current);

    const t = clock.getElapsedTime();
    // Subtle organic camera breathing
    const breatheX = Math.sin(t * 0.28) * 0.04;
    const breatheY = Math.sin(t * 0.21 + 1.1) * 0.03;
    const breatheZ = Math.sin(t * 0.17 + 0.6) * 0.02;

    const wobble = scrollState.velocity * 0.00015;

    _targetPos.copy(camera.position).lerp(position, 1 - Math.exp(-4.5 * dt));
    camera.position.set(
      _targetPos.x + breatheX,
      _targetPos.y + breatheY,
      _targetPos.z + breatheZ,
    );

    _targetLook.set(lookAt.x, lookAt.y + wobble + breatheY * 0.25, lookAt.z);
    camera.lookAt(_targetLook);
  });

  return null;
}
