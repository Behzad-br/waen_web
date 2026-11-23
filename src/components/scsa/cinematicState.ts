// 3D Cinematic State and Camera Coordinates
export const OBJECT_POSITIONS: readonly [number, number, number][] = Object.freeze([
  [-16, 0, 4],
  [0, 0.45, -14],
  [16, 0, 4],
  [-16, 0, -18],
  [0, 0.45, 11],
  [16, 0.2, -18],
]);

export interface CameraStop {
  camera: readonly [number, number, number];
  target: readonly [number, number, number];
}

export const CAMERA_STOPS: readonly CameraStop[] = Object.freeze([
  { camera: [31, 22, 42], target: [0, 1, -4] },
  { camera: [-10, 4.5, 12.5], target: [-16, 1.1, 4] },
  { camera: [5, 4.3, -5.7], target: [0, 1.65, -14] },
  { camera: [11, 4.4, 11.5], target: [16, 1.35, 4] },
  { camera: [-11.2, 3.8, -10.5], target: [-16, 1.35, -18] },
  { camera: [-4.5, 4.4, 18.5], target: [0, 1.8, 11] },
  { camera: [21, 4.4, -9.1], target: [16, 1.65, -18] },
]);

const smooth = (t: number): number => t * t * (3 - 2 * t);

export interface CinematicState {
  progress: number;
  camera: [number, number, number];
  target: [number, number, number];
  overview: number;
  chapterIndex: number;
}

export function getCinematicState(progress: number): CinematicState {
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const scaled = p * 6;
  const index = Math.min(5, Math.floor(scaled));
  const local = scaled - index;
  const t = smooth(local);

  const a = CAMERA_STOPS[index];
  const b = CAMERA_STOPS[index + 1] ?? CAMERA_STOPS[index];

  const camera: [number, number, number] = [
    a.camera[0] + (b.camera[0] - a.camera[0]) * t,
    a.camera[1] + (b.camera[1] - a.camera[1]) * t,
    a.camera[2] + (b.camera[2] - a.camera[2]) * t,
  ];

  const target: [number, number, number] = [
    a.target[0] + (b.target[0] - a.target[0]) * t,
    a.target[1] + (b.target[1] - a.target[1]) * t,
    a.target[2] + (b.target[2] - a.target[2]) * t,
  ];

  const arc = Math.sin(local * Math.PI) ** 2;
  if (index > 0) {
    camera[1] += arc * 2.5;
    camera[2] += arc * 3.5;
  }

  return {
    progress: p,
    camera,
    target,
    overview: Math.max(0, 1 - p * 6),
    chapterIndex: Math.max(0, Math.min(5, Math.round(scaled) - 1)),
  };
}

