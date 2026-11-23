// Content copied verbatim from the user-provided SCSA brief.
export const SOURCE_TITLE="SCHOOL CURRICULUM AND STANDARDS AUTHORITY (SCSA)";
export const SOURCE_TAGLINE="THE AUTHORITY BEHIND WESTERN AUSTRALIAN EDUCATION";
export const SOURCE_CLOSING="WESTERN AUSTRALIAN STANDARDS. INTERNATIONAL OPPORTUNITIES.";
export const SCENES=Object.freeze([
  {
    "id": "who-we-are",
    "eyebrow": "Who We Are",
    "title": "Who We Are",
    "accent": "",
    "body": "The School Curriculum and Standards Authority (SCSA) is a statutory authority of the Government of Western Australia, responsible for curriculum, assessment, standards and certification of student achievement from Kindergarten to Year 12.",
    "tag": "",
    "object": "book",
    "camera": {
      "x": 4,
      "y": 2.5,
      "z": 7
    },
    "target": {
      "x": 0,
      "y": 0.4,
      "z": 0
    }
  },
  {
    "id": "government-authority",
    "eyebrow": "Government Authority",
    "title": "Government Authority",
    "accent": "",
    "body": "Established under Western Australian legislation, SCSA provides a publicly accountable framework for curriculum standards, assessment and certification. It is a government authority, not a private curriculum provider.",
    "tag": "",
    "object": "campus",
    "camera": {
      "x": 16,
      "y": 2.5,
      "z": 7
    },
    "target": {
      "x": 12,
      "y": 0.4,
      "z": 0
    }
  },
  {
    "id": "curriculum-assessment",
    "eyebrow": "Curriculum & Assessment",
    "title": "Curriculum & Assessment",
    "accent": "",
    "body": "SCSA develops and maintains the Western Australian Curriculum and Assessment Outline, defines Achievement Standards and oversees senior secondary courses, assessment and certification, including the Western Australian Certificate of Education (WACE).",
    "tag": "",
    "object": "curriculum",
    "camera": {
      "x": 28,
      "y": 2.5,
      "z": 7
    },
    "target": {
      "x": 24,
      "y": 0.4,
      "z": 0
    }
  },
  {
    "id": "international-presence",
    "eyebrow": "International Presence",
    "title": "International Presence",
    "accent": "",
    "body": "With more than three decades of international licensing experience, SCSA works with approved schools beyond Australia through curriculum guidance, professional learning and quality-assurance processes.",
    "tag": "",
    "object": "students",
    "camera": {
      "x": 40,
      "y": 2.5,
      "z": 7
    },
    "target": {
      "x": 36,
      "y": 0.4,
      "z": 0
    }
  },
  {
    "id": "qualifications-pathways",
    "eyebrow": "Qualifications & Pathways",
    "title": "Qualifications & Pathways",
    "accent": "",
    "body": "WACE supports pathways to universities, further education and training in Australia and internationally. Eligible ATAR course results contribute to a tertiary admission ranking used in university selection.",
    "tag": "",
    "object": "graduation",
    "camera": {
      "x": 52,
      "y": 2.5,
      "z": 7
    },
    "target": {
      "x": 48,
      "y": 0.4,
      "z": 0
    }
  },
  {
    "id": "scsa-waen",
    "eyebrow": "SCSA & WAEN Pakistan",
    "title": "SCSA & WAEN Pakistan",
    "accent": "",
    "body": "SCSA retains responsibility for its curriculum standards, licensing, professional learning within its remit and certification. WAEN Pakistan supports local school engagement, academic coordination and implementation readiness.",
    "tag": "",
    "object": "partnership",
    "camera": {
      "x": 64,
      "y": 2.5,
      "z": 7
    },
    "target": {
      "x": 60,
      "y": 0.4,
      "z": 0
    }
  }
].map(scene=>Object.freeze({...scene,camera:Object.freeze(scene.camera),target:Object.freeze(scene.target)})));

const clamp = value => Math.max(0, Math.min(1, value));
const smoothstep = value => value * value * (3 - 2 * value);
const interpolateVector = (start, end, amount) => ({
  x: start.x + (end.x - start.x) * amount,
  y: start.y + (end.y - start.y) * amount,
  z: start.z + (end.z - start.z) * amount,
});

/**
 * Absolute scroll state, independent of clocks and previous calls.
 * +Infinity clamps to the final stop; other invalid inputs select the first.
 * The middle 30% of each interval crossfades its adjacent text panels.
 */
export function getEducationState(progress) {
  const safeProgress = Number.isFinite(progress) ? progress : progress === Infinity ? 1 : 0;
  const normalized = clamp(safeProgress);
  // The first sixth flies from the world overview to the book closeup.
  const scaled = Math.max(0, normalized * SCENES.length - 1);
  const segment = Math.min(SCENES.length - 2, Math.floor(scaled));
  const localProgress = scaled - segment;
  const eased = smoothstep(localProgress);
  const start = SCENES[segment];
  const end = SCENES[segment + 1];
  const incomingOpacity = smoothstep(clamp((localProgress - 0.35) / 0.3));
  const panelOpacities = SCENES.map(() => 0);
  panelOpacities[segment] = 1 - incomingOpacity;
  panelOpacities[segment + 1] = incomingOpacity;

  return {
    progress: normalized,
    chapterIndex: Math.round(scaled),
    camera: interpolateVector(start.camera, end.camera, eased),
    target: interpolateVector(start.target, end.target, eased),
    panelOpacities,
  };
}
