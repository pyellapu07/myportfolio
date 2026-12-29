import * as THREE from "three";

// Small line-drawn models of the place each role happened, built from plain
// shapes so they read like survey models on the summits. Each is about one
// unit tall, centred on x/z, standing on y = 0.

type Part = THREE.BufferGeometry;

const box = (w: number, h: number, d: number, x = 0, y = 0, z = 0): Part => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
const cyl = (rt: number, rb: number, h: number, x = 0, y = 0, z = 0, seg = 12): Part => new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y + h / 2, z);
const dome = (r: number, x = 0, y = 0, z = 0, seg = 16): Part => new THREE.SphereGeometry(r, seg, 8, 0, Math.PI * 2, 0, Math.PI / 2).translate(x, y, z);
const cone = (r: number, h: number, x = 0, y = 0, z = 0, seg = 12): Part => new THREE.ConeGeometry(r, h, seg).translate(x, y + h / 2, z);
const roof = (w: number, h: number, d: number, x = 0, y = 0, z = 0): Part => {
  // A triangular pediment, extruded front to back.
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(w / 2, 0);
  s.lineTo(0, h);
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(x, y, z - d / 2);
};
const row = (n: number, from: number, to: number, make: (x: number) => Part) => Array.from({ length: n }, (_, i) => make(from + ((to - from) * i) / Math.max(1, n - 1)));

/** Ahmedabad: the Jhulta Minar, two slender minarets over a stone gateway. */
function ahmedabad(): Part[] {
  const minaret = (x: number) => [
    cyl(0.05, 0.075, 0.95, x, 0.28),
    cyl(0.1, 0.1, 0.03, x, 0.55),
    cyl(0.085, 0.085, 0.03, x, 0.85),
    cyl(0.04, 0.05, 0.1, x, 1.23),
    cone(0.05, 0.08, x, 1.33),
  ];
  return [box(0.9, 0.28, 0.22), box(0.34, 0.1, 0.24, 0, 0.28), ...minaret(-0.32), ...minaret(0.32)];
}

/** Bengaluru: the Vidhana Soudha, a long colonnaded front under a central dome. */
function bengaluru(): Part[] {
  return [
    box(1.6, 0.1, 0.5),
    box(1.5, 0.32, 0.36, 0, 0.1),
    ...row(9, -0.4, 0.4, (x) => cyl(0.018, 0.018, 0.3, x, 0.1, 0.22, 6)),
    box(0.95, 0.04, 0.12, 0, 0.4, 0.22),
    roof(0.5, 0.12, 0.12, 0, 0.44, 0.22),
    box(0.4, 0.16, 0.3, 0, 0.42),
    cyl(0.14, 0.14, 0.08, 0, 0.58),
    dome(0.15, 0, 0.66),
    cyl(0.01, 0.01, 0.1, 0, 0.8, 0, 6),
    ...[-0.62, 0.62].flatMap((x) => [box(0.2, 0.1, 0.2, x, 0.42), dome(0.08, x, 0.52)]),
  ];
}

/** College Park: McKeldin Library at UMD, a columned portico and white cupola. */
function collegePark(): Part[] {
  return [
    box(1.2, 0.42, 0.5),
    box(0.5, 0.04, 0.16, 0, 0, 0.32),
    ...row(6, -0.2, 0.2, (x) => cyl(0.018, 0.018, 0.34, x, 0.04, 0.35, 6)),
    box(0.52, 0.04, 0.14, 0, 0.38, 0.34),
    roof(0.52, 0.12, 0.14, 0, 0.42, 0.34),
    box(0.18, 0.14, 0.18, 0, 0.42),
    cyl(0.07, 0.07, 0.16, 0, 0.56, 0, 8),
    dome(0.07, 0, 0.72, 0, 8),
    cone(0.015, 0.22, 0, 0.78, 0, 6),
  ];
}

/** San Francisco: the Golden Gate, two towers and the cables between them. */
function sanFrancisco(): Part[] {
  const tower = (x: number) => [
    box(0.035, 1.05, 0.035, x, 0, -0.07),
    box(0.035, 1.05, 0.035, x, 0, 0.07),
    ...[0.42, 0.7, 0.92, 1.04].map((y) => box(0.03, 0.035, 0.17, x, y)),
  ];
  const cable = (z: number) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const x = -0.95 + (1.9 * i) / 40;
      // Hangs between the towers at ±0.45, rises to the anchorages at the ends.
      const ax = Math.abs(x);
      const y = ax <= 0.45 ? 0.38 + 0.68 * (x / 0.45) ** 2 : 1.06 - ((ax - 0.45) / 0.5) * 0.86;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.006, 4);
  };
  return [box(1.9, 0.03, 0.14, 0, 0.32), ...tower(-0.45), ...tower(0.45), cable(-0.07), cable(0.07), ...row(11, -0.4, 0.4, (x) => box(0.004, 0.06 + 0.6 * (x / 0.45) ** 2, 0.004, x, 0.35, 0.07))];
}

/** Nairobi (where the Xylem work went live): the KICC tower, fluted shaft, saucer top, cone at its foot. */
function nairobi(): Part[] {
  return [
    box(0.9, 0.04, 0.6),
    cone(0.26, 0.26, 0.28, 0.04, 0, 14),
    cyl(0.12, 0.13, 0.95, 0, 0.04, 0, 16),
    ...row(8, 0, Math.PI * 1.75, (a) => box(0.025, 0.9, 0.025, Math.cos(a) * 0.13, 0.06, Math.sin(a) * 0.13)),
    cyl(0.2, 0.13, 0.06, 0, 0.99, 0, 18),
    cyl(0.2, 0.2, 0.025, 0, 1.05, 0, 18),
    cyl(0.01, 0.01, 0.12, 0, 1.075, 0, 6),
  ];
}

/** Dallas-Fort Worth, for Cleburne: Reunion Tower, three shafts under a geodesic ball. */
function dfw(): Part[] {
  const ball = new THREE.IcosahedronGeometry(0.17, 1).translate(0, 1.12, 0);
  return [
    box(0.5, 0.04, 0.5),
    ...[0, 2.09, 4.19].map((a) => cyl(0.03, 0.035, 0.98, Math.cos(a) * 0.045, 0.04, Math.sin(a) * 0.045, 8)),
    cyl(0.12, 0.06, 0.05, 0, 0.94, 0, 12),
    ball,
  ];
}

const BUILDERS: Record<string, () => Part[]> = {
  "Ahmedabad, India": ahmedabad,
  "Bengaluru, India": bengaluru,
  "San Francisco, CA": sanFrancisco,
  "Cleburne, TX": dfw,
};

/** Which model stands for a role: by place. The Xylem role, run from College Park, took me to Nairobi, so it gets the KICC. */
export function landmarkFor(place: string, org: string): Part[] {
  if (place.startsWith("College Park")) return /harvest|xylem/i.test(org) ? nairobi() : collegePark();
  return (BUILDERS[place] ?? collegePark)();
}

/** The name of the model a role gets, for its summit label. */
export function landmarkName(place: string, org: string) {
  if (place.startsWith("College Park")) return /harvest|xylem/i.test(org) ? "KICC, Nairobi" : "McKeldin Library";
  return ({ "Ahmedabad, India": "Jhulta Minar", "Bengaluru, India": "Vidhana Soudha", "San Francisco, CA": "Golden Gate", "Cleburne, TX": "Reunion Tower, Dallas" } as Record<string, string>)[place] ?? "";
}

/** The landmark as a dark solid with glowing edges; returns the materials to fade. */
export function buildLandmark(parts: Part[], solidColor: THREE.ColorRepresentation, edgeColor: THREE.ColorRepresentation) {
  const group = new THREE.Group();
  const solid = new THREE.MeshBasicMaterial({ color: solidColor, transparent: true, opacity: 0 });
  const edge = new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: 0, depthWrite: false });
  for (const g of parts) {
    group.add(new THREE.Mesh(g, solid));
    group.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 28), edge));
  }
  return { group, solid, edge };
}
