import * as THREE from './assets/three.module.min.js';

const cache = new Map();
const geometry = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };
const clamp = value => Math.max(0, Math.min(1, value));
const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
const unitBox = () => geometry('unit-box', () => new THREE.BoxGeometry(1, 1, 1));
const unitSphere = (fine = false) => geometry(`sphere:${fine}`, () => new THREE.SphereGeometry(1, fine ? 18 : 8, fine ? 12 : 6));

function bevelBox(w, h, d, bevel = .035) {
  return geometry(`bevel:${w}:${h}:${d}:${bevel}`, () => {
    const b = Math.min(bevel, h / 4, w / 8, d / 8), x = w / 2 - b, z = d / 2 - b, r = Math.min(.10, x / 3, z / 3);
    const shape = new THREE.Shape();
    shape.moveTo(-x + r, -z); shape.lineTo(x - r, -z); shape.quadraticCurveTo(x, -z, x, -z + r);
    shape.lineTo(x, z - r); shape.quadraticCurveTo(x, z, x - r, z); shape.lineTo(-x + r, z);
    shape.quadraticCurveTo(-x, z, -x, z - r); shape.lineTo(-x, -z + r); shape.quadraticCurveTo(-x, -z, -x + r, -z);
    const extrusion = h - 2 * b;
    const result = new THREE.ExtrudeGeometry(shape, { depth: extrusion, bevelEnabled: true, bevelSegments: 1, bevelSize: b, bevelThickness: b, curveSegments: 2, steps: 1 });
    result.rotateX(-Math.PI / 2); result.translate(0, -extrusion / 2, 0);
    return result;
  });
}

function texture(w, h, draw) {
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const context = canvas.getContext('2d'); if (!context) return null;
  draw(context, w, h);
  const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  return map;
}

function curvedSheet() {
  return geometry('curved-paper-sheet', () => {
    const p = [], uv = [], indices = [], n = 18, width = 2.25, depth = 2.97;
    // A very thin closed sheet: both printed faces and its real paper edge.
    for (const side of [1, -1]) for (let i = 0; i <= n; i++) {
      const u = i / n, arch = Math.sin(u * Math.PI) * .033;
      for (const v of [0, 1]) { p.push(u * width, arch + side * .003, (v - .5) * depth); uv.push(u, v); }
    }
    const row = (n + 1) * 2;
    for (let i = 0; i < n; i++) {
      const a = i * 2, b = a + 2;
      indices.push(a, a + 1, b + 1, a, b + 1, b);
      indices.push(a + row, b + 1 + row, a + 1 + row, a + row, b + row, b + 1 + row);
      indices.push(a, b, b + row, a, b + row, a + row);
      indices.push(a + 1, a + 1 + row, b + 1 + row, a + 1, b + 1 + row, b + 1);
    }
    indices.push(0, row, row + 1, 0, row + 1, 1);
    const edge = n * 2; indices.push(edge, edge + 1, edge + row + 1, edge, edge + row + 1, edge + row);
    const result = new THREE.BufferGeometry(); result.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); result.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); result.setIndex(indices); result.computeVertexNormals(); return result;
  });
}

/** Real mesh subjects only. The caller owns camera, lighting and render timing. */
export function createCinematicObjects(scene) {
  const make = (color, roughness = .55, metalness = 0) => new THREE.MeshPhysicalMaterial({ color, roughness, metalness });
  const grain = texture(512, 512, (c, w, h) => {
    c.fillStyle = '#999999'; c.fillRect(0, 0, w, h);
    let seed = 9137; const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < 6500; i++) { const value = Math.floor(72 + random() * 112); c.fillStyle = `rgb(${value},${value},${value})`; c.fillRect(random() * w, random() * h, 1 + random() * 2, 1 + random() * 2); }
  });
  const cloth = texture(256, 256, c => {
    c.fillStyle = '#999999'; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 256; i += 4) { c.fillStyle = i % 8 ? '#777777' : '#bbbbbb'; c.fillRect(i, 0, 1, 256); c.fillRect(0, i, 256, 1); }
  });
  if (grain) { grain.colorSpace = THREE.NoColorSpace; grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.repeat.set(3, 3); }
  if (cloth) { cloth.colorSpace = THREE.NoColorSpace; cloth.wrapS = cloth.wrapT = THREE.RepeatWrapping; cloth.repeat.set(4, 4); }
  const mat = {
    leather: new THREE.MeshPhysicalMaterial({ color: 0x492471, roughness: .40, metalness: .08, bumpMap: grain, bumpScale: .026, clearcoat: .2, clearcoatRoughness: .40 }),
    leatherBlue: new THREE.MeshPhysicalMaterial({ color: 0x7653a6, roughness: .48, bumpMap: grain, bumpScale: .02 }),
    cloth: new THREE.MeshPhysicalMaterial({ color: 0x462760, roughness: .93, bumpMap: cloth, bumpScale: .022 }),
    clothLight: new THREE.MeshPhysicalMaterial({ color: 0xe9e2f4, roughness: .96, bumpMap: cloth, bumpScale: .014 }),
    clothBlue: new THREE.MeshPhysicalMaterial({ color: 0x8d6cb1, roughness: .90, bumpMap: cloth, bumpScale: .015 }),
    ivory: make(0xf1ebf9, .64), paper: make(0xfffcff, .83), navy: make(0x492471, .40, .12),
    gold: new THREE.MeshPhysicalMaterial({ color: 0x9563d3, roughness: .28, metalness: .85, clearcoat: .12 }),
    oldGold: make(0x7850aa, .46, .55), stone: make(0xb4a3c8, .74), dark: make(0x402754, .82),
    wood: make(0xbca3cf, .68), hair: make(0x292b29, .91), skinLight: make(0xd4ac8b, .82), skinMid: make(0xae8162, .82), skinDark: make(0x76533e, .83),
  };
  const pageMap = texture(768, 1024, (c, w, h) => {
    c.fillStyle = '#fffcff'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#9c6aba'; c.fillRect(86, 104, 192, 7);
    c.fillStyle = '#684380'; c.font = '500 35px Georgia,serif'; c.fillText('SCHOOL CURRICULUM', 86, 164); c.fillText('AND STANDARDS AUTHORITY', 86, 207);
    for (let row = 0; row < 26; row++) { c.fillStyle = row % 7 === 0 ? '#ab95bb' : '#c5b6d0'; c.fillRect(86, 260 + row * 22, row % 7 === 6 ? 350 : row % 3 === 0 ? 530 : 580, 3); }
    c.fillStyle = '#c5a3de'; c.fillRect(86, 898, 580, 2); c.font = '24px Georgia,serif'; c.fillText('SCSA', 86, 946);
  });
  const paperMaterial = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: pageMap, bumpMap: grain, bumpScale: .004, roughness: .84, side: THREE.DoubleSide });
  const edgeMap = texture(256, 256, c => { c.fillStyle = '#bc94dc'; c.fillRect(0, 0, 256, 256); for (let i = 2; i < 256; i += 5) { c.fillStyle = i % 3 ? '#9270b0' : '#e6d4f5'; c.fillRect(0, i, 256, 1); } });
  const gilded = new THREE.MeshPhysicalMaterial({ color: 0xdbc1ef, map: edgeMap, roughness: .43, metalness: .48 });
  const foilMap = texture(768, 1024, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.strokeStyle = '#c49bde'; c.lineWidth = 3; c.strokeRect(41, 44, w - 82, h - 88); c.strokeRect(52, 55, w - 104, h - 110);
    c.textAlign = 'center'; c.fillStyle = '#e6cff8'; c.font = '500 156px Georgia,serif'; c.fillText('SCSA', w / 2, 402);
    c.font = '31px Georgia,serif'; c.fillText('SCHOOL CURRICULUM', w / 2, 484); c.fillText('AND STANDARDS AUTHORITY', w / 2, 537);
    c.fillRect(w / 2 - 74, 600, 148, 3); c.font = '25px Georgia,serif'; c.fillText('Kindergarten to Year 12', w / 2, 793);
  });
  const foil = new THREE.MeshPhysicalMaterial({ color: 0xd7b8ef, map: foilMap, transparent: true, alphaTest: .05, roughness: .25, metalness: .75, depthWrite: false });
  const animated = { pages: [], columns: [], figures: [] };

  const mesh = (parent, geo, material, x = 0, y = 0, z = 0) => { const object = new THREE.Mesh(geo, material); object.position.set(x, y, z); parent.add(object); return object; };
  const box = (parent, w, h, d, material, x = 0, y = 0, z = 0, bevel = 0) => { const object = mesh(parent, bevel ? bevelBox(w, h, d, bevel) : unitBox(), material, x, y, z); if (!bevel) object.scale.set(w, h, d); return object; };
  const cylinder = (parent, top, bottom, h, material, x = 0, y = 0, z = 0, sides = 16) => mesh(parent, geometry(`cyl:${top}:${bottom}:${h}:${sides}`, () => new THREE.CylinderGeometry(top, bottom, h, sides)), material, x, y, z);
  const sphere = (parent, r, material, x, y, z, fine = false) => { const result = mesh(parent, unitSphere(fine), material, x, y, z); result.scale.setScalar(r); return result; };
  function plinth(name) {
    const group = new THREE.Group(); group.name = name;
    box(group, 4.8, .16, 3.7, mat.navy, 0, .10, 0, .035);
    box(group, 4.65, .025, 3.55, mat.oldGold, 0, .1925, 0, .006);
    box(group, 4.52, .09, 3.42, mat.stone, 0, .25, 0, .018);
    return group;
  }
  function decal(parent, map, w, h, x, y, z, material = null) {
    return mesh(parent, new THREE.PlaneGeometry(w, h), material ?? new THREE.MeshPhysicalMaterial({ map, roughness: .64, transparent: true, alphaTest: .05 }), x, y, z);
  }
  function textMap(lines, dark = false) {
    return texture(768, 384, (c, w, h) => {
      c.fillStyle = dark ? '#542e74' : '#f1ebf9'; c.fillRect(0, 0, w, h); c.fillStyle = '#b286cf'; c.fillRect(82, 60, 100, 3);
      c.textAlign = 'center'; lines.forEach((line, i) => { c.fillStyle = i ? '#ae86c9' : dark ? '#f0e4fa' : '#633d7a'; c.font = i ? '30px Arial,sans-serif' : '72px Georgia,serif'; c.fillText(line, w / 2, i ? 285 : 205, w * .85); });
    });
  }
  function simpleBook(parent, w = 2.3, d = 1.8, color = mat.leather, y = .35, yaw = 0) {
    const group = new THREE.Group(); parent.add(group); group.position.y = y; group.rotation.y = yaw;
    box(group, w, .055, d, color, 0, 0, 0, .012); box(group, w - .09, .20, d - .08, gilded, .025, .125, 0);
    box(group, w, .055, d, color, 0, .25, 0, .012); box(group, .075, .26, d, color, -w / 2 + .04, .125, 0, .012);
    return group;
  }

  // 01. An actual hardcover construction: a hinged board, hinged page block,
  // leather grain, foil face and spine, gilt paper layers, twenty separate leaves.
  const hero = plinth('Leather hardcover book — hinged cover and twenty pages');
  const book = new THREE.Group(); hero.add(book); animated.book = book;
  box(book, 2.41, .12, 3.16, mat.leather, 1.17, .42, 0, .026);
  const spineHinge = new THREE.Group(); spineHinge.position.y = .43; book.add(spineHinge); animated.spineHinge = spineHinge;
  box(spineHinge, .14, .70, 3.16, mat.leather, -.035, .28, 0, .025);
  const softEdgeMap = texture(256, 256, c => {
    c.fillStyle = '#efe5f7'; c.fillRect(0, 0, 256, 256);
    for (let i = 2; i < 256; i += 4) { c.fillStyle = i % 3 ? '#cbb2df' : '#f9f1ff'; c.fillRect(0, i, 256, 1); }
  });
  const softEdges = new THREE.MeshPhysicalMaterial({ color: 0xe9d8f7, map: softEdgeMap, roughness: .70, metalness: .12 });
  function curvedPageBlock(left = false) {
    const vertices = [], coordinates = [], uv = [], indices = [];
    const sections = 18;
    function quad(points, reverse = false) {
      const base = coordinates.length;
      const edge = points.some(point => point[2] !== points[0][2]);
      const end = points.every(point => point[0] === points[0][0]);
      points.forEach(([u, v, surface]) => { coordinates.push({ u, v, surface }); vertices.push(u * 2.25, 0, (v - .5) * 2.98); uv.push(edge && end ? v : u, edge ? surface : v); });
      if (reverse) indices.push(base, base + 2, base + 1, base, base + 3, base + 2);
      else indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    for (let i = 0; i < sections; i++) {
      const u = i / sections, next = (i + 1) / sections;
      quad([[u, 0, 1], [u, 1, 1], [next, 1, 1], [next, 0, 1]]);
      quad([[u, 0, 0], [u, 1, 0], [next, 1, 0], [next, 0, 0]], true);
    }
    const capCount = indices.length;
    for (let i = 0; i < sections; i++) {
      const u = i / sections, next = (i + 1) / sections;
      for (const v of [0, 1]) quad([[u, v, 0], [u, v, 1], [next, v, 1], [next, v, 0]], v === 0);
    }
    for (const u of [0, 1]) quad([[u, 0, 0], [u, 1, 0], [u, 1, 1], [u, 0, 1]], u === 1);
    const result = new THREE.BufferGeometry(); result.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3)); result.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); result.setIndex(indices); result.addGroup(0, capCount, 0); result.addGroup(capCount, indices.length - capCount, 1);
    return { geometry: result, deform(open) {
      const positions = result.getAttribute('position');
      coordinates.forEach(({ u, surface }, index) => {
        const rise = Math.sin(Math.PI * u) * .16 + u * .055;
        const y = left ? surface ? .23 + open * .05 : .01 + open * (.14 - rise) : surface ? .755 + open * (-.135 + rise) : .49;
        positions.setY(index, y);
      });
      positions.needsUpdate = true; result.computeVertexNormals(); result.computeBoundingSphere(); result.computeBoundingBox();
    } };
  }
  const rightPages = curvedPageBlock(); mesh(book, rightPages.geometry, [paperMaterial, softEdges]); animated.rightPages = rightPages;
  const leftBlock = new THREE.Group(); leftBlock.position.y = .77; book.add(leftBlock); animated.leftBlock = leftBlock;
  const leftPages = curvedPageBlock(true); mesh(leftBlock, leftPages.geometry, [paperMaterial, softEdges]); animated.leftPages = leftPages;
  const topCover = new THREE.Group(); topCover.name = 'Hinged navy leather front cover'; topCover.position.y = .77; book.add(topCover); animated.cover = topCover;
  box(topCover, 2.41, .12, 3.16, mat.leather, 1.17, .30, 0, .026);
  const coverFoil = decal(topCover, foilMap, 2.12, 2.88, 1.17, .364, 0, foil); coverFoil.rotation.x = -Math.PI / 2;
  const innerLine = box(topCover, 2.20, .009, 2.95, mat.oldGold, 1.17, .235, 0); box(topCover, 2.13, .011, 2.88, mat.navy, 1.17, .228, 0);
  const spineMap = texture(1024, 256, c => { c.clearRect(0, 0, 1024, 256); c.fillStyle = '#d2adeb'; c.textAlign = 'center'; c.font = '90px Georgia,serif'; c.fillText('SCSA', 512, 155); c.fillRect(100, 50, 3, 156); c.fillRect(920, 50, 3, 156); });
  const spine = decal(spineHinge, spineMap, 2.92, .54, -.108, .29, 0, new THREE.MeshPhysicalMaterial({ map: spineMap, transparent: true, alphaTest: .1, color: 0xdcc1f0, metalness: .65, roughness: .3 })); spine.rotation.y = -Math.PI / 2;
  for (let i = 0; i < 20; i++) {
    const hinge = new THREE.Group(); hinge.name = `Curved paper leaf ${i + 1}`; hinge.position.y = .78 + i * .0035;
    const sheet = mesh(hinge, curvedSheet().clone(), paperMaterial); book.add(hinge); animated.pages.push({ hinge, sheet });
  }
  const bookmark = box(book, .075, .01, 1.74, mat.gold, .13, .776, .68); animated.bookmark = bookmark;

  // 02. Generic classical academic building, with fluted columns and stone work.
  const campus = plinth('Classical academic building');
  box(campus, 4.36, .12, 3.02, mat.stone, 0, .36, .10, .025);
  box(campus, 4.04, .12, 2.72, mat.ivory, 0, .48, -.02, .023);
  box(campus, 3.75, .12, 2.35, mat.ivory, 0, .60, -.13, .020);
  box(campus, 3.62, 1.64, .28, mat.navy, 0, 1.52, -.83);
  const flutedColumn = geometry('fluted-stone-column', () => {
    const result = new THREE.CylinderGeometry(.112, .138, 1.60, 20);
    const positions = result.getAttribute('position');
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i), z = positions.getZ(i);
      const flute = 1 + Math.cos(Math.atan2(x, z) * 10) * .035;
      positions.setX(i, x * flute); positions.setZ(i, z * flute);
    }
    result.computeVertexNormals(); return result;
  });
  for (const x of [-1.49, -.90, -.30, .30, .90, 1.49]) {
    const column = new THREE.Group(); column.position.set(x, .66, .45); campus.add(column); animated.columns.push(column);
    mesh(column, flutedColumn, mat.ivory, 0, .85, 0);
    box(column, .32, .10, .32, mat.ivory, 0, .06, 0, .012); box(column, .33, .12, .33, mat.ivory, 0, 1.69, 0, .012);
    cylinder(column, .15, .15, .05, mat.oldGold, 0, 1.59, 0, 16);
  }
  box(campus, 4.0, .19, 2.12, mat.ivory, 0, 2.48, -.13, .02); box(campus, 4.05, .035, 2.15, mat.oldGold, 0, 2.60, -.13);
  const pediment = new THREE.Shape(); pediment.moveTo(-2.12, 0); pediment.lineTo(0, .66); pediment.lineTo(2.12, 0); pediment.closePath();
  mesh(campus, new THREE.ExtrudeGeometry(pediment, { depth: 2.12, bevelEnabled: true, bevelSize: .018, bevelThickness: .018, bevelSegments: 1, steps: 1 }), mat.ivory, 0, 2.63, -1.19);
  const shield = new THREE.Shape(); shield.moveTo(-.14, .17); shield.lineTo(.14, .17); shield.lineTo(.12, -.04); shield.quadraticCurveTo(.09, -.15, 0, -.22); shield.quadraticCurveTo(-.09, -.15, -.12, -.04); shield.closePath();
  mesh(campus, new THREE.ShapeGeometry(shield), mat.gold, 0, 2.84, .955);
  for (const x of [-1.15, 0, 1.15]) { box(campus, .38, 1.02, .025, mat.leatherBlue, x, 1.38, -.675); box(campus, .025, 1.04, .025, mat.oldGold, x, 1.38, -.653); }

  // 03. Books, a physical clipboard with a printed checklist, and a hex pencil.
  const curriculum = plinth('Curriculum — textbooks, checklist and pencil');
  const textOne = simpleBook(curriculum, 2.55, 1.92, mat.leather, .34, -.12); textOne.position.x = -.67;
  const textTwo = simpleBook(curriculum, 2.39, 1.82, mat.leatherBlue, .66, .09); textTwo.position.x = -.63;
  const textThree = simpleBook(curriculum, 2.19, 1.70, mat.leather, .98, -.02); textThree.position.x = -.66;
  const topFoil = decal(textThree, textMap(['Curriculum & Assessment'], true), 1.65, 1.12, 0, .282, 0); topFoil.rotation.x = -Math.PI / 2;
  const clipboard = new THREE.Group(); clipboard.position.set(1.25, 1.46, -.41); clipboard.rotation.y = -.12; curriculum.add(clipboard);
  box(clipboard, 1.28, 1.95, .11, mat.leather, 0, 0, 0, .035);
  const checklistMap = texture(512, 768, (c, w, h) => {
    c.fillStyle = '#fdfaff'; c.fillRect(0, 0, w, h); c.fillStyle = '#68467c'; c.font = '32px Georgia,serif'; c.fillText('Curriculum & Assessment', 46, 96); c.fillStyle = '#b68acf'; c.fillRect(46, 132, 103, 4);
    for (let i = 0; i < 6; i++) { const y = 216 + i * 78; c.strokeStyle = '#ad7fcd'; c.lineWidth = 3; c.strokeRect(46, y - 17, 25, 25); c.beginPath(); c.moveTo(51, y - 4); c.lineTo(58, y + 3); c.lineTo(72, y - 14); c.stroke(); c.fillStyle = '#a08aaf'; c.fillRect(100, y - 8, i % 2 ? 283 : 321, 4); c.fillStyle = '#cfc0da'; c.fillRect(100, y + 9, 228, 3); }
  });
  decal(clipboard, checklistMap, 1.13, 1.77, 0, 0, .061); box(clipboard, .39, .14, .10, mat.gold, 0, .98, .055, .023);
  const pencil = new THREE.Group(); pencil.position.set(1.63, 1.45, .70); curriculum.add(pencil); animated.pencil = pencil;
  cylinder(pencil, .063, .063, 1.76, mat.gold, 0, 0, 0, 6); cylinder(pencil, .012, .063, .24, mat.wood, 0, 1, 0, 6); cylinder(pencil, 0, .023, .12, mat.dark, 0, 1.17, 0, 6); cylinder(pencil, .064, .064, .09, mat.navy, 0, -.93, 0, 12); cylinder(pencil, .06, .06, .14, mat.ivory, 0, -1.04, 0, 12);

  // 04. Adult-proportioned student figures: small heads, long limbs and clothing.
  const students = plinth('Students — books and backpacks');
  function student(x, z, color, skin, yaw, stature = 1) {
    const person = new THREE.Group(); person.position.set(x, .32, z); person.scale.setScalar(stature); person.rotation.y = yaw; students.add(person);
    for (const side of [-1, 1]) {
      const thigh = cylinder(person, .073, .062, .41, mat.cloth, side * .10, .59, 0, 10); thigh.rotation.z = side * .02;
      cylinder(person, .058, .042, .37, mat.cloth, side * .105, .22, .014, 10); box(person, .13, .07, .26, mat.dark, side * .105, .035, .067, .018);
    }
    box(person, .31, .24, .20, mat.cloth, 0, .82, 0, .035); box(person, .36, .47, .22, color, 0, 1.14, 0, .055);
    cylinder(person, .043, .047, .09, skin, 0, 1.42, .005, 10);
    const head = sphere(person, .112, skin, 0, 1.575, .008, true); head.scale.y = .14; head.scale.z = .105;
    mesh(person, geometry('proportioned-hair', () => new THREE.SphereGeometry(.115, 14, 7, 0, Math.PI * 2, 0, Math.PI * .48)), mat.hair, 0, 1.602, -.003);
    for (const side of [-1, 1]) {
      sphere(person, .022, skin, side * .111, 1.575, .008);
      sphere(person, .009, mat.dark, side * .039, 1.603, .105);
      const arm = cylinder(person, .047, .039, .27, color, side * .22, 1.20, .028, 10); arm.rotation.z = side * .16; arm.rotation.x = -.12;
      const forearm = cylinder(person, .039, .032, .26, color, side * .19, .98, .12, 10); forearm.rotation.x = -.50; forearm.rotation.z = -side * .24;
      sphere(person, .037, skin, side * .15, .88, .19);
    }
    const nose = sphere(person, .016, skin, 0, 1.575, .113); nose.scale.y = .025;
    box(person, .28, .35, .065, mat.leather, .045, 1.035, .205, .012); box(person, .22, .017, .005, mat.gold, .045, 1.10, .24);
    box(person, .29, .38, .16, mat.clothBlue, 0, 1.15, -.20, .055);
    for (const side of [-1, 1]) box(person, .023, .41, .035, mat.leather, side * .13, 1.16, -.086);
    animated.figures.push({ person, yaw });
  }
  student(-1.50, -.42, mat.clothLight, mat.skinDark, .19, 1.10); student(-.47, .72, mat.clothBlue, mat.skinLight, .04, 1.03); student(.64, -.47, mat.clothLight, mat.skinMid, -.12, 1.12); student(1.55, .66, mat.clothBlue, mat.skinDark, -.24, .99);
  box(students, 3.85, .035, .16, mat.oldGold, 0, .312, .1);

  // 05. Cloth mortarboard, individual tassel strands and a paper diploma roll.
  const graduation = plinth('Graduation — cloth cap and rolled diploma');
  box(graduation, 3.12, .18, 2.65, mat.ivory, 0, .39, -.10, .028); box(graduation, 2.65, .20, 2.16, mat.stone, 0, .58, -.12, .025);
  const cap = new THREE.Group(); cap.position.y = .04; graduation.add(cap); animated.cap = cap;
  cylinder(cap, .59, .68, .44, mat.cloth, 0, 1.26, -.15, 32); cylinder(cap, .675, .675, .035, mat.leather, 0, 1.055, -.15, 32);
  box(cap, 2.67, .105, 2.67, mat.cloth, 0, 1.54, -.15, .024); sphere(cap, .064, mat.gold, 0, 1.62, -.15).scale.y = .035;
  const tasselPath = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.62, -.15), new THREE.Vector3(.35, 1.64, .62), new THREE.Vector3(.86, 1.56, 1.21), new THREE.Vector3(.94, .99, 1.24)]);
  mesh(cap, new THREE.TubeGeometry(tasselPath, 20, .018, 5, false), mat.gold); sphere(cap, .053, mat.oldGold, .94, .99, 1.24);
  for (let i = 0; i < 12; i++) {
    const angle = i / 12 * Math.PI * 2, x = Math.cos(angle) * .062, z = Math.sin(angle) * .062;
    const strand = new THREE.CatmullRomCurve3([new THREE.Vector3(.94, .99, 1.24), new THREE.Vector3(.94 + x * .7, .82, 1.24 + z * .7), new THREE.Vector3(.94 + x, .66 + (i % 3) * .012, 1.24 + z)]);
    mesh(cap, new THREE.TubeGeometry(strand, 5, .008, 3, false), mat.gold);
  }
  const diploma = new THREE.Group(); diploma.position.set(-.18, .91, .86); diploma.rotation.set(0, -.15, Math.PI / 2); graduation.add(diploma);
  cylinder(diploma, .183, .183, 2.15, mat.paper, 0, 0, 0, 28); cylinder(diploma, .192, .192, .18, mat.gold, 0, 0, 0, 28);
  const rollMap = texture(256, 256, c => { c.fillStyle = '#f9f1ff'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#bd9dd3'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 180; i++) { const t = i / 179, angle = t * Math.PI * 6, r = 4 + t * 119, x = 128 + Math.cos(angle) * r, y = 128 + Math.sin(angle) * r; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); });
  for (const side of [-1, 1]) { const end = mesh(diploma, geometry('rolled-paper-end', () => new THREE.CircleGeometry(.184, 28)), new THREE.MeshPhysicalMaterial({ map: rollMap, roughness: .85, side: THREE.DoubleSide }), 0, side * 1.079, 0); end.rotation.x = Math.PI / 2; }

  // 06. Two separately identified responsibilities with a shared book bridge.
  const partnership = plinth('SCSA and WAEN Pakistan — distinct responsibilities');
  for (const [x, dark] of [[-1.32, false], [1.32, true]]) {
    box(partnership, 1.68, 1.19, 1.86, dark ? mat.leather : mat.ivory, x, .91, -.05, .045);
    box(partnership, 1.75, .065, 1.94, mat.gold, x, 1.54, -.05, .014);
    decal(partnership, textMap(dark ? ['WAEN', 'PAKISTAN'] : ['SCSA'], dark), 1.37, .68, x, .94, .886);
  }
  box(partnership, 1.43, .12, .90, mat.ivory, 0, 1.52, -.05, .022);
  const shared = new THREE.Group(); shared.position.set(0, 1.59, -.08); shared.scale.setScalar(.47); partnership.add(shared); animated.shared = shared;
  for (const side of [-1, 1]) {
    box(shared, 2.34, .10, 3.12, mat.leather, side * 1.15, .08, 0, .02);
    const sheet = mesh(shared, curvedSheet(), paperMaterial, 0, .16, 0); if (side < 0) sheet.rotation.z = Math.PI;
  }

  const groups = [hero, campus, curriculum, students, graduation, partnership];
  groups.forEach(group => scene.add(group));
  function update(progress) {
    const p = clamp(Number.isFinite(progress) ? progress : 0), open = smooth(p / .085);
    animated.book.position.x = -1.15 + open * 1.15;
    animated.cover.rotation.z = open * Math.PI;
    animated.spineHinge.rotation.z = open * Math.PI / 2;
    animated.leftBlock.rotation.z = smooth((p - .012) / .084) * Math.PI;
    animated.rightPages.deform(open); animated.leftPages.deform(open);
    animated.bookmark.position.y = .776 - open * .13;
    animated.pages.forEach(({ hinge, sheet }, i) => {
      const turn = smooth((p - .028 - i * .0032) / .055);
      const restingAngle = i < 15 ? Math.PI : Math.PI - .18 - (i - 15) * .20;
      const angle = turn * restingAngle;
      hinge.rotation.z = angle; hinge.position.y = .78 - open * .13 + i * .0035;
      const positions = sheet.geometry.getAttribute('position');
      const half = positions.count / 2;
      for (let vertex = 0; vertex < positions.count; vertex++) {
        const u = positions.getX(vertex) / 2.25;
        const arch = open * (Math.sin(u * Math.PI) * .16 + u * .045) * Math.cos(angle) + Math.sin(turn * Math.PI) * Math.sin(u * Math.PI) * .085;
        positions.setY(vertex, arch + (vertex < half ? .003 : -.003));
      }
      positions.needsUpdate = true; sheet.geometry.computeVertexNormals(); sheet.geometry.computeBoundingSphere(); sheet.geometry.computeBoundingBox();
    });
    animated.columns.forEach((column, i) => { column.scale.y = .04 + .96 * smooth((p - .10 - i * .009) / .075); });
    animated.pencil.rotation.set(-.1, 0, -.23 + smooth((p - .30) / .12) * .13);
    animated.cap.rotation.set(Math.sin(smooth((p - .68) / .20) * Math.PI) * -.13, -.25 + smooth((p - .66) / .23) * .67, -.04);
    animated.shared.rotation.y = smooth((p - .86) / .14) * .12;
    animated.figures.forEach(({ person, yaw }, i) => { person.rotation.y = yaw + Math.sin(p * Math.PI + i * .4) * .025; });
  }
  update(0);
  return { groups, update };
}
