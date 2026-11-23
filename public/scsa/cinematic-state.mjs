// One persistent world: overview, then six differently framed real-mesh closeups.
export const OBJECT_POSITIONS = Object.freeze([
  [-16, 0, 4], [0, .45, -14], [16, 0, 4],
  [-16, 0, -18], [0, .45, 11], [16, .2, -18]
].map(p => Object.freeze(p)));
export const CAMERA_STOPS = Object.freeze([
  { camera: [31, 22, 42], target: [0, 1, -4] },
  { camera: [-10, 4.5, 12.5], target: [-16, 1.1, 4] },
  { camera: [5, 4.3, -5.7], target: [0, 1.65, -14] },
  { camera: [11, 4.4, 11.5], target: [16, 1.35, 4] },
  { camera: [-11.2, 3.8, -10.5], target: [-16, 1.35, -18] },
  { camera: [-4.5, 4.4, 18.5], target: [0, 1.8, 11] },
  { camera: [21, 4.4, -9.1], target: [16, 1.65, -18] }
].map(stop => Object.freeze({ camera: Object.freeze(stop.camera), target: Object.freeze(stop.target) })));
const smooth = t => t * t * (3 - 2 * t);
export function getCinematicState(progress) {
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const scaled = p * 6, index = Math.min(5, Math.floor(scaled)), local = scaled - index, t = smooth(local);
  const a = CAMERA_STOPS[index], b = CAMERA_STOPS[index + 1];
  const camera = a.camera.map((v, axis) => v + (b.camera[axis] - v) * t);
  const target = a.target.map((v, axis) => v + (b.target[axis] - v) * t);
  const arc = Math.sin(local * Math.PI) ** 2;
  if (index) { camera[1] += arc * 2.5; camera[2] += arc * 3.5; }
  return { progress: p, camera, target, overview: Math.max(0, 1 - p * 6), chapterIndex: Math.max(0, Math.min(5, Math.round(scaled) - 1)) };
}
