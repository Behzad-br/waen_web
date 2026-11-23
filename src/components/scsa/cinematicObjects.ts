import * as THREE from "three";

const cache = new Map<string, THREE.BufferGeometry>();
const geometry = (key: string, make: () => THREE.BufferGeometry): THREE.BufferGeometry => {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key)!;
};

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

const unitBox = () => geometry("unit-box", () => new THREE.BoxGeometry(1, 1, 1));
const unitSphere = (fine = false) =>
  geometry(`sphere:${fine}`, () => new THREE.SphereGeometry(1, fine ? 24 : 12, fine ? 16 : 8));

function bevelBox(w: number, h: number, d: number, bevel = 0.035) {
  return geometry(`bevel:${w}:${h}:${d}:${bevel}`, () => {
    const b = Math.min(bevel, h / 4, w / 8, d / 8);
    const x = w / 2 - b;
    const z = d / 2 - b;
    const r = Math.min(0.1, x / 3, z / 3);
    const shape = new THREE.Shape();
    shape.moveTo(-x + r, -z);
    shape.lineTo(x - r, -z);
    shape.quadraticCurveTo(x, -z, x, -z + r);
    shape.lineTo(x, z - r);
    shape.quadraticCurveTo(x, z, x - r, z);
    shape.lineTo(-x + r, z);
    shape.quadraticCurveTo(-x, z, -x, z - r);
    shape.lineTo(-x, -z + r);
    shape.quadraticCurveTo(-x, -z, -x + r, -z);

    const extrusion = h - 2 * b;
    const result = new THREE.ExtrudeGeometry(shape, {
      depth: extrusion,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: b,
      bevelThickness: b,
      curveSegments: 3,
      steps: 1,
    });
    result.rotateX(-Math.PI / 2);
    result.translate(0, -extrusion / 2, 0);
    return result;
  });
}

function texture(w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const context = canvas.getContext("2d");
  if (!context) return null;
  draw(context, w, h);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

function curvedSheet() {
  return geometry("curved-paper-sheet", () => {
    const p: number[] = [];
    const uv: number[] = [];
    const indices: number[] = [];
    const n = 18;
    const width = 2.25;
    const depth = 2.97;

    for (const side of [1, -1]) {
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        const arch = Math.sin(u * Math.PI) * 0.033;
        for (const v of [0, 1]) {
          p.push(u * width, arch + side * 0.003, (v - 0.5) * depth);
          uv.push(u, v);
        }
      }
    }
    const row = (n + 1) * 2;
    for (let i = 0; i < n; i++) {
      const a = i * 2;
      const b = a + 2;
      indices.push(a, a + 1, b + 1, a, b + 1, b);
      indices.push(a + row, b + 1 + row, a + 1 + row, a + row, b + row, b + 1 + row);
      indices.push(a, b, b + row, a, b + row, a + row);
      indices.push(a + 1, a + 1 + row, b + 1 + row, a + 1, b + 1 + row, b + 1);
    }
    indices.push(0, row, row + 1, 0, row + 1, 1);
    const edge = n * 2;
    indices.push(edge, edge + 1, edge + row + 1, edge, edge + row + 1, edge + row);

    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    result.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    result.setIndex(indices);
    result.computeVertexNormals();
    return result;
  });
}

export interface CinematicWorld {
  groups: THREE.Group[];
  update: (progress: number) => void;
}

export function createCinematicObjects(scene: THREE.Scene): CinematicWorld {
  const make = (color: number, roughness = 0.55, metalness = 0) =>
    new THREE.MeshPhysicalMaterial({ color, roughness, metalness });

  const grain = texture(512, 512, (c, w, h) => {
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, w, h);
    let seed = 9137;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 6500; i++) {
      const value = Math.floor(200 + random() * 55);
      c.fillStyle = `rgb(${value},${value},${value})`;
      c.fillRect(random() * w, random() * h, 1 + random() * 2, 1 + random() * 2);
    }
  });

  const cloth = texture(256, 256, (c) => {
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 256; i += 4) {
      c.fillStyle = i % 8 ? "#eeeeee" : "#f8f8f8";
      c.fillRect(i, 0, 1, 256);
      c.fillRect(0, i, 256, 1);
    }
  });

  if (grain) {
    grain.colorSpace = THREE.NoColorSpace;
    grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
    grain.repeat.set(3, 3);
  }
  if (cloth) {
    cloth.colorSpace = THREE.NoColorSpace;
    cloth.wrapS = cloth.wrapT = THREE.RepeatWrapping;
    cloth.repeat.set(4, 4);
  }

  // WAEN Royal Palette: Purple, Gold, Clean Archival Paper & Marble
  const mat = {
    leather: new THREE.MeshPhysicalMaterial({
      color: 0x221340, // Deep royal purple
      roughness: 0.38,
      metalness: 0.12,
      bumpMap: grain,
      bumpScale: 0.02,
      clearcoat: 0.3,
      clearcoatRoughness: 0.35,
    }),
    leatherBlue: new THREE.MeshPhysicalMaterial({
      color: 0x4c1d95, // Vivid royal purple
      roughness: 0.44,
      bumpMap: grain,
      bumpScale: 0.018,
    }),
    cloth: new THREE.MeshPhysicalMaterial({
      color: 0x1e1233,
      roughness: 0.92,
      bumpMap: cloth,
      bumpScale: 0.02,
    }),
    clothLight: new THREE.MeshPhysicalMaterial({
      color: 0xf5f3fa,
      roughness: 0.94,
      bumpMap: cloth,
      bumpScale: 0.012,
    }),
    clothBlue: new THREE.MeshPhysicalMaterial({
      color: 0x6b38fb, // Bright purple
      roughness: 0.88,
      bumpMap: cloth,
      bumpScale: 0.015,
    }),
    ivory: make(0xfcfbff, 0.55),
    paper: make(0xffffff, 0.8),
    navy: make(0x1a0f30, 0.4, 0.1),
    gold: new THREE.MeshPhysicalMaterial({
      color: 0xdfaf47, // Luminous gold
      roughness: 0.22,
      metalness: 0.88,
      clearcoat: 0.25,
    }),
    oldGold: make(0xb4852c, 0.35, 0.7),
    stone: make(0xede8f5, 0.65), // Marble stone with subtle lavender hue
    dark: make(0x170d2b, 0.8),
    wood: make(0xd8b589, 0.62),
    hair: make(0x231834, 0.9),
    skinLight: make(0xf0cbb0, 0.82),
    skinMid: make(0xc69677, 0.82),
    skinDark: make(0x865e49, 0.83),
  };

  const pageMap = texture(768, 1024, (c, w, h) => {
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#b4852c";
    c.fillRect(86, 104, 192, 7);
    c.fillStyle = "#1e1338";
    c.font = "bold 34px DM Sans, Arial, sans-serif";
    c.fillText("SCHOOL CURRICULUM", 86, 164);
    c.fillText("AND STANDARDS AUTHORITY", 86, 207);
    for (let row = 0; row < 26; row++) {
      c.fillStyle = row % 7 === 0 ? "#6b38fb" : "#94a3b8";
      c.fillRect(86, 260 + row * 22, row % 7 === 6 ? 350 : row % 3 === 0 ? 530 : 580, 2.5);
    }
    c.fillStyle = "#dfaf47";
    c.fillRect(86, 898, 580, 2);
    c.font = "bold 26px DM Sans, Arial, sans-serif";
    c.fillText("SCSA WESTERN AUSTRALIA", 86, 946);
  });

  const paperMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: pageMap,
    bumpMap: grain,
    bumpScale: 0.003,
    roughness: 0.82,
    side: THREE.DoubleSide,
  });

  const edgeMap = texture(256, 256, (c) => {
    c.fillStyle = "#dfaf47";
    c.fillRect(0, 0, 256, 256);
    for (let i = 2; i < 256; i += 5) {
      c.fillStyle = i % 3 ? "#b4852c" : "#fef08a";
      c.fillRect(0, i, 256, 1);
    }
  });

  const gilded = new THREE.MeshPhysicalMaterial({
    color: 0xfae8b4,
    map: edgeMap,
    roughness: 0.38,
    metalness: 0.55,
  });

  const foilMap = texture(768, 1024, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.strokeStyle = "#dfaf47";
    c.lineWidth = 4;
    c.strokeRect(41, 44, w - 82, h - 88);
    c.strokeRect(52, 55, w - 104, h - 110);
    c.textAlign = "center";
    c.fillStyle = "#fef08a";
    c.font = "bold 140px Georgia, serif";
    c.fillText("SCSA", w / 2, 402);
    c.font = "bold 30px DM Sans, Arial, sans-serif";
    c.fillText("SCHOOL CURRICULUM", w / 2, 484);
    c.fillText("AND STANDARDS AUTHORITY", w / 2, 537);
    c.fillRect(w / 2 - 74, 600, 148, 3);
    c.font = "bold 24px DM Sans, Arial, sans-serif";
    c.fillText("Kindergarten to Year 12", w / 2, 793);
  });

  const foil = new THREE.MeshPhysicalMaterial({
    color: 0xffe89e,
    map: foilMap,
    transparent: true,
    alphaTest: 0.05,
    roughness: 0.22,
    metalness: 0.85,
    depthWrite: false,
  });

  // Animated objects store
  const animated: any = { pages: [], columns: [], figures: [] };

  const mesh = (parent: THREE.Object3D, geo: THREE.BufferGeometry, material: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0) => {
    const object = new THREE.Mesh(geo, material);
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  };

  const box = (parent: THREE.Object3D, w: number, h: number, d: number, material: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0, bevel = 0) => {
    const object = mesh(parent, bevel ? bevelBox(w, h, d, bevel) : unitBox(), material, x, y, z);
    if (!bevel) object.scale.set(w, h, d);
    return object;
  };

  const cylinder = (parent: THREE.Object3D, top: number, bottom: number, h: number, material: THREE.Material | THREE.Material[], x = 0, y = 0, z = 0, sides = 18) =>
    mesh(parent, geometry(`cyl:${top}:${bottom}:${h}:${sides}`, () => new THREE.CylinderGeometry(top, bottom, h, sides)), material, x, y, z);

  const sphere = (parent: THREE.Object3D, r: number, material: THREE.Material | THREE.Material[], x: number, y: number, z: number, fine = false) => {
    const result = mesh(parent, unitSphere(fine), material, x, y, z);
    result.scale.setScalar(r);
    return result;
  };

  function plinth(name: string) {
    const group = new THREE.Group();
    group.name = name;
    box(group, 4.8, 0.16, 3.7, mat.navy, 0, 0.1, 0, 0.035);
    box(group, 4.65, 0.025, 3.55, mat.gold, 0, 0.1925, 0, 0.006);
    box(group, 4.52, 0.09, 3.42, mat.stone, 0, 0.25, 0, 0.018);
    return group;
  }

  function decal(parent: THREE.Object3D, map: THREE.Texture | null, w: number, h: number, x: number, y: number, z: number, material: THREE.Material | null = null) {
    return mesh(
      parent,
      new THREE.PlaneGeometry(w, h),
      material ?? new THREE.MeshPhysicalMaterial({ map, roughness: 0.6, transparent: true, alphaTest: 0.05 }),
      x,
      y,
      z
    );
  }

  function textMap(lines: string[], isPurple = false) {
    return texture(768, 384, (c, w, h) => {
      c.fillStyle = isPurple ? "#221340" : "#ffffff";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#dfaf47";
      c.fillRect(82, 60, 100, 4);
      c.textAlign = "center";
      lines.forEach((line, i) => {
        c.fillStyle = i ? "#b4852c" : isPurple ? "#fef08a" : "#1e1338";
        c.font = i ? "bold 32px DM Sans, sans-serif" : "bold 76px Georgia, serif";
        c.fillText(line, w / 2, i ? 285 : 205, w * 0.85);
      });
    });
  }

  function simpleBook(parent: THREE.Object3D, w = 2.3, d = 1.8, color = mat.leather, y = 0.35, yaw = 0) {
    const group = new THREE.Group();
    parent.add(group);
    group.position.y = y;
    group.rotation.y = yaw;
    box(group, w, 0.055, d, color, 0, 0, 0, 0.012);
    box(group, w - 0.09, 0.2, d - 0.08, gilded, 0.025, 0.125, 0);
    box(group, w, 0.055, d, color, 0, 0.25, 0, 0.012);
    box(group, 0.075, 0.26, d, color, -w / 2 + 0.04, 0.125, 0, 0.012);
    return group;
  }

  // ══════════════════════════════════════════════════════════════
  // SCENE 01: SCSA LEATHER CODEX (Hinged Cover & 20 Pages)
  // ══════════════════════════════════════════════════════════════
  const hero = plinth("Leather hardcover book — hinged cover and twenty pages");
  const book = new THREE.Group();
  hero.add(book);
  animated.book = book;
  box(book, 2.41, 0.12, 3.16, mat.leather, 1.17, 0.42, 0, 0.026);

  const spineHinge = new THREE.Group();
  spineHinge.position.y = 0.43;
  book.add(spineHinge);
  animated.spineHinge = spineHinge;
  box(spineHinge, 0.14, 0.7, 3.16, mat.leather, -0.035, 0.28, 0, 0.025);

  const softEdgeMap = texture(256, 256, (c) => {
    c.fillStyle = "#dfaf47";
    c.fillRect(0, 0, 256, 256);
    for (let i = 2; i < 256; i += 4) {
      c.fillStyle = i % 3 ? "#b4852c" : "#fef08a";
      c.fillRect(0, i, 256, 1);
    }
  });
  const softEdges = new THREE.MeshPhysicalMaterial({
    color: 0xfef08a,
    map: softEdgeMap,
    roughness: 0.65,
    metalness: 0.18,
  });

  function curvedPageBlock(left = false) {
    const vertices: number[] = [];
    const coordinates: { u: number; v: number; surface: number }[] = [];
    const uv: number[] = [];
    const indices: number[] = [];
    const sections = 18;

    function quad(points: [number, number, number][], reverse = false) {
      const base = coordinates.length;
      const edge = points.some((point) => point[2] !== points[0][2]);
      const end = points.every((point) => point[0] === points[0][0]);
      points.forEach(([u, v, surface]) => {
        coordinates.push({ u, v, surface });
        vertices.push(u * 2.25, 0, (v - 0.5) * 2.98);
        uv.push(edge && end ? v : u, edge ? surface : v);
      });
      if (reverse) indices.push(base, base + 2, base + 1, base, base + 3, base + 2);
      else indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }

    for (let i = 0; i < sections; i++) {
      const u = i / sections;
      const next = (i + 1) / sections;
      quad([[u, 0, 1], [u, 1, 1], [next, 1, 1], [next, 0, 1]]);
      quad([[u, 0, 0], [u, 1, 0], [next, 1, 0], [next, 0, 0]], true);
    }
    const capCount = indices.length;
    for (let i = 0; i < sections; i++) {
      const u = i / sections;
      const next = (i + 1) / sections;
      for (const v of [0, 1]) {
        quad([[u, v, 0], [u, v, 1], [next, v, 1], [next, v, 0]], v === 0);
      }
    }
    for (const u of [0, 1]) {
      quad([[u, 0, 0], [u, 1, 0], [u, 1, 1], [u, 0, 1]], u === 1);
    }

    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    result.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    result.setIndex(indices);
    result.addGroup(0, capCount, 0);
    result.addGroup(capCount, indices.length - capCount, 1);

    return {
      geometry: result,
      deform(open: number) {
        const positions = result.getAttribute("position");
        coordinates.forEach(({ u, surface }, index) => {
          const rise = Math.sin(Math.PI * u) * 0.16 + u * 0.055;
          const y = left
            ? surface
              ? 0.23 + open * 0.05
              : 0.01 + open * (0.14 - rise)
            : surface
            ? 0.755 + open * (-0.135 + rise)
            : 0.49;
          positions.setY(index, y);
        });
        positions.needsUpdate = true;
        result.computeVertexNormals();
        result.computeBoundingSphere();
        result.computeBoundingBox();
      },
    };
  }

  const rightPages = curvedPageBlock();
  mesh(book, rightPages.geometry, [paperMaterial, softEdges]);
  animated.rightPages = rightPages;

  const leftBlock = new THREE.Group();
  leftBlock.position.y = 0.77;
  book.add(leftBlock);
  animated.leftBlock = leftBlock;

  const leftPages = curvedPageBlock(true);
  mesh(leftBlock, leftPages.geometry, [paperMaterial, softEdges]);
  animated.leftPages = leftPages;

  const topCover = new THREE.Group();
  topCover.name = "Hinged purple leather front cover";
  topCover.position.y = 0.77;
  book.add(topCover);
  animated.cover = topCover;

  box(topCover, 2.41, 0.12, 3.16, mat.leather, 1.17, 0.3, 0, 0.026);
  const coverFoil = decal(topCover, foilMap, 2.12, 2.88, 1.17, 0.364, 0, foil);
  coverFoil.rotation.x = -Math.PI / 2;

  box(topCover, 2.2, 0.009, 2.95, mat.gold, 1.17, 0.235, 0);
  box(topCover, 2.13, 0.011, 2.88, mat.navy, 1.17, 0.228, 0);

  const spineMap = texture(1024, 256, (c) => {
    c.clearRect(0, 0, 1024, 256);
    c.fillStyle = "#dfaf47";
    c.textAlign = "center";
    c.font = "bold 90px Georgia, serif";
    c.fillText("SCSA", 512, 155);
    c.fillRect(100, 50, 4, 156);
    c.fillRect(920, 50, 4, 156);
  });
  const spine = decal(
    spineHinge,
    spineMap,
    2.92,
    0.54,
    -0.108,
    0.29,
    0,
    new THREE.MeshPhysicalMaterial({
      map: spineMap,
      transparent: true,
      alphaTest: 0.1,
      color: 0xdfaf47,
      metalness: 0.75,
      roughness: 0.25,
    })
  );
  spine.rotation.y = -Math.PI / 2;

  for (let i = 0; i < 20; i++) {
    const hinge = new THREE.Group();
    hinge.name = `Curved paper leaf ${i + 1}`;
    hinge.position.y = 0.78 + i * 0.0035;
    mesh(hinge, curvedSheet().clone(), paperMaterial);
    book.add(hinge);
    animated.pages.push({ hinge });
  }

  const bookmark = box(book, 0.075, 0.01, 1.74, mat.gold, 0.13, 0.776, 0.68);
  animated.bookmark = bookmark;

  // ══════════════════════════════════════════════════════════════
  // SCENE 02: CLASSICAL ACADEMIC CAMPUS & PILLARS
  // ══════════════════════════════════════════════════════════════
  const campus = plinth("Classical academic building");
  box(campus, 4.36, 0.12, 3.02, mat.stone, 0, 0.36, 0.1, 0.025);
  box(campus, 4.04, 0.12, 2.72, mat.ivory, 0, 0.48, -0.02, 0.023);
  box(campus, 3.75, 0.12, 2.35, mat.ivory, 0, 0.6, -0.13, 0.02);
  box(campus, 3.62, 1.64, 0.28, mat.navy, 0, 1.52, -0.83);

  const flutedColumn = geometry("fluted-stone-column", () => {
    const result = new THREE.CylinderGeometry(0.112, 0.138, 1.6, 20);
    const positions = result.getAttribute("position");
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      const flute = 1 + Math.cos(Math.atan2(x, z) * 10) * 0.035;
      positions.setX(i, x * flute);
      positions.setZ(i, z * flute);
    }
    result.computeVertexNormals();
    return result;
  });

  const columnPositions = [-1.4, -0.84, -0.28, 0.28, 0.84, 1.4];
  columnPositions.forEach((x) => {
    const group = new THREE.Group();
    group.position.set(x, 0.66, -0.66);
    campus.add(group);
    animated.columns.push(group);
    box(group, 0.34, 0.08, 0.34, mat.ivory, 0, 0.04, 0, 0.012);
    mesh(group, flutedColumn, mat.stone, 0, 0.88, 0);
    box(group, 0.36, 0.09, 0.36, mat.gold, 0, 1.72, 0, 0.012);
  });

  box(campus, 3.82, 0.22, 0.72, mat.ivory, 0, 2.54, -0.66, 0.02);
  box(campus, 3.96, 0.08, 0.82, mat.gold, 0, 2.68, -0.66, 0.012);

  const pediment = geometry("academic-pediment", () => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.95, 0);
    shape.lineTo(1.95, 0);
    shape.lineTo(0, 0.72);
    shape.closePath();
    const result = new THREE.ExtrudeGeometry(shape, {
      depth: 0.44,
      bevelEnabled: true,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    });
    result.translate(0, 0, -0.22);
    return result;
  });
  mesh(campus, pediment, mat.ivory, 0, 2.72, -0.66);

  // ══════════════════════════════════════════════════════════════
  // SCENE 03: CURRICULUM OUTLINE & ASSESSMENT STANDARDS
  // ══════════════════════════════════════════════════════════════
  const curriculum = plinth("Curriculum assessment standards desk");
  simpleBook(curriculum, 2.6, 1.9, mat.leather, 0.35, 0.12);
  simpleBook(curriculum, 2.4, 1.8, mat.leatherBlue, 0.65, -0.08);

  const ruler = box(curriculum, 2.6, 0.03, 0.18, mat.gold, 0, 0.98, 0.85);
  ruler.rotation.y = 0.2;

  const pencil = new THREE.Group();
  pencil.position.set(0.6, 1.05, 0.3);
  curriculum.add(pencil);
  animated.pencil = pencil;
  cylinder(pencil, 0.025, 0.025, 1.4, mat.clothBlue, 0, 0, 0);
  cylinder(pencil, 0, 0.025, 0.15, mat.wood, 0, 0.75, 0);

  // ══════════════════════════════════════════════════════════════
  // SCENE 04: INTERNATIONAL PRESENCE (Armillary Brass Globe)
  // ══════════════════════════════════════════════════════════════
  const students = plinth("Armillary Brass Globe & Global Network");
  cylinder(students, 0.45, 0.55, 0.22, mat.navy, 0, 0.38, 0);
  cylinder(students, 0.08, 0.08, 1.2, mat.gold, 0, 1.0, 0);

  const armillary = new THREE.Group();
  armillary.position.set(0, 1.85, 0);
  students.add(armillary);

  sphere(armillary, 0.92, mat.ivory, 0, 0, 0, true);

  const ringGeo = new THREE.TorusGeometry(1.22, 0.035, 12, 48);
  const ring1 = mesh(armillary, ringGeo, mat.gold, 0, 0, 0);
  ring1.rotation.x = Math.PI / 4;
  const ring2 = mesh(armillary, ringGeo, mat.gold, 0, 0, 0);
  ring2.rotation.y = Math.PI / 3;

  // ══════════════════════════════════════════════════════════════
  // SCENE 05: QUALIFICATIONS & PATHWAYS (WACE Diploma & Cap)
  // ══════════════════════════════════════════════════════════════
  const graduation = plinth("Qualifications WACE diploma and mortarboard");

  const cap = new THREE.Group();
  cap.position.set(0, 1.35, 0);
  graduation.add(cap);
  animated.cap = cap;

  box(cap, 1.6, 0.035, 1.6, mat.navy, 0, 0.45, 0);
  cylinder(cap, 0.45, 0.48, 0.42, mat.navy, 0, 0.22, 0);
  cylinder(cap, 0.015, 0.015, 0.75, mat.gold, 0.35, 0.22, 0.35);

  const diploma = new THREE.Group();
  diploma.position.set(0.65, 0.5, 0.6);
  diploma.rotation.z = Math.PI / 2;
  graduation.add(diploma);
  cylinder(diploma, 0.16, 0.16, 1.8, mat.ivory, 0, 0, 0);
  cylinder(diploma, 0.17, 0.17, 0.14, mat.gold, 0, 0, 0); // Gold ribbon band

  // ══════════════════════════════════════════════════════════════
  // SCENE 06: SCSA & WAEN PAKISTAN (Bilateral Collaboration)
  // ══════════════════════════════════════════════════════════════
  const partnership = plinth("SCSA and WAEN Pakistan collaboration");

  for (const [x, isDark] of [[-1.25, false], [1.25, true]] as [number, boolean][]) {
    box(partnership, 1.9, 0.14, 2.1, mat.navy, x, 0.35, 0, 0.02);
    box(partnership, 1.75, 0.065, 1.94, mat.gold, x, 1.54, -0.05, 0.014);
    decal(partnership, textMap(isDark ? ["WAEN", "PAKISTAN"] : ["SCSA"], isDark), 1.37, 0.68, x, 0.94, 0.886);
  }

  box(partnership, 1.43, 0.12, 0.9, mat.ivory, 0, 1.52, -0.05, 0.022);
  const shared = new THREE.Group();
  shared.position.set(0, 1.59, -0.08);
  shared.scale.setScalar(0.47);
  partnership.add(shared);
  animated.shared = shared;

  for (const side of [-1, 1]) {
    box(shared, 2.34, 0.1, 3.12, mat.leather, side * 1.15, 0.08, 0, 0.02);
    const sheet = mesh(shared, curvedSheet(), paperMaterial, 0, 0.16, 0);
    if (side < 0) sheet.rotation.z = Math.PI;
  }

  const groups = [hero, campus, curriculum, students, graduation, partnership];
  groups.forEach((group) => scene.add(group));

  function update(progress: number) {
    const p = clamp(Number.isFinite(progress) ? progress : 0);
    const open = smooth(p / 0.085);

    animated.book.position.x = -1.15 + open * 1.15;
    animated.cover.rotation.z = open * Math.PI;
    animated.spineHinge.rotation.z = (open * Math.PI) / 2;
    animated.leftBlock.rotation.z = smooth((p - 0.012) / 0.084) * Math.PI;
    animated.rightPages.deform(open);
    animated.leftPages.deform(open);
    animated.bookmark.position.y = 0.776 - open * 0.13;

    animated.pages.forEach(({ hinge, sheet }: any, i: number) => {
      const turn = smooth((p - 0.028 - i * 0.0032) / 0.055);
      const restingAngle = i < 15 ? Math.PI : Math.PI - 0.18 - (i - 15) * 0.2;
      const angle = turn * restingAngle;
      hinge.rotation.z = angle;
      hinge.position.y = 0.78 - open * 0.13 + i * 0.0035;

      const positions = sheet.geometry.getAttribute("position");
      const half = positions.count / 2;
      for (let vertex = 0; vertex < positions.count; vertex++) {
        const u = positions.getX(vertex) / 2.25;
        const arch =
          open * (Math.sin(u * Math.PI) * 0.16 + u * 0.045) * Math.cos(angle) +
          Math.sin(turn * Math.PI) * Math.sin(u * Math.PI) * 0.085;
        positions.setY(vertex, arch + (vertex < half ? 0.003 : -0.003));
      }
      positions.needsUpdate = true;
      sheet.geometry.computeVertexNormals();
      sheet.geometry.computeBoundingSphere();
      sheet.geometry.computeBoundingBox();
    });

    animated.columns.forEach((column: THREE.Group, i: number) => {
      column.scale.y = 0.04 + 0.96 * smooth((p - 0.1 - i * 0.009) / 0.075);
    });

    if (animated.pencil) {
      animated.pencil.rotation.set(-0.1, 0, -0.23 + smooth((p - 0.3) / 0.12) * 0.13);
    }
    if (animated.cap) {
      animated.cap.rotation.set(
        Math.sin(smooth((p - 0.68) / 0.2) * Math.PI) * -0.13,
        -0.25 + smooth((p - 0.66) / 0.23) * 0.67,
        -0.04
      );
    }
    if (animated.shared) {
      animated.shared.rotation.y = smooth((p - 0.86) / 0.14) * 0.12;
    }
  }

  update(0);
  return { groups, update };
}

