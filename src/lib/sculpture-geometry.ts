import { BufferGeometry, Curve, Float32BufferAttribute, Mesh, SphereGeometry, TubeGeometry, Vector3 } from "three";
import { MeshSurfaceSampler } from "three/addons/math/MeshSurfaceSampler.js";

const turn = Math.PI * 2;
type Surface = (u: number, v: number) => Vector3;
type Field = (x: number, y: number, z: number) => number;

class ClosedCurve extends Curve<Vector3> {
  constructor(private readonly pointAt: (angle: number, target: Vector3) => Vector3) { super(); }

  getPoint(t: number, target = new Vector3()) {
    return this.pointAt(t * turn, target);
  }
}

function torusKnot(p: number, q: number, thickness: number) {
  const curve = new ClosedCurve((t, target) => {
    const radius = .72 + .25 * Math.cos(q * t);
    return target.set(radius * Math.cos(p * t), radius * Math.sin(p * t), .36 * Math.sin(q * t));
  });
  return new TubeGeometry(curve, 216, thickness, 19, true);
}

function figureEight() {
  const curve = new ClosedCurve((t, target) => {
    const radius = 2 + Math.cos(2 * t);
    return target.set(radius * Math.cos(3 * t), radius * Math.sin(3 * t), 1.55 * Math.sin(4 * t));
  });
  return new TubeGeometry(curve, 240, .32, 18, true);
}

function thickSurface(surface: Surface, thickness: number) {
  const divisions = 57;
  const stride = divisions + 1;
  const count = stride * stride;
  const positions = new Float32Array(count * 6);
  const faces: number[] = [];
  const rim: number[] = [];
  const delta = .001;

  for (let row = 0; row < stride; row++) {
    for (let column = 0; column < stride; column++) {
      const u = 2 * row / divisions - 1;
      const v = 2 * column / divisions - 1;
      const point = surface(u, v);
      const tangentU = surface(u + delta, v).sub(surface(u - delta, v));
      const tangentV = surface(u, v + delta).sub(surface(u, v - delta));
      const normal = tangentU.cross(tangentV).normalize().multiplyScalar(thickness);
      const index = row * stride + column;
      point.clone().add(normal).toArray(positions, index * 3);
      point.sub(normal).toArray(positions, (index + count) * 3);
      if (row === divisions || column === divisions) continue;
      const next = index + stride;
      faces.push(index, next, next + 1, index, next + 1, index + 1);
      faces.push(index + count, next + 1 + count, next + count, index + count, index + 1 + count, next + 1 + count);
    }
  }
  for (let index = 0; index < divisions; index++) rim.push(index * stride);
  for (let index = 0; index < divisions; index++) rim.push(divisions * stride + index);
  for (let index = divisions; index > 0; index--) rim.push(index * stride + divisions);
  for (let index = divisions; index > 0; index--) rim.push(index);
  rim.forEach((a, index) => {
    const b = rim[(index + 1) % rim.length];
    faces.push(a, a + count, b + count, a, b + count, b);
  });
  const mesh = new BufferGeometry();
  mesh.setAttribute("position", new Float32BufferAttribute(positions, 3));
  mesh.setIndex(faces);
  mesh.computeVertexNormals();
  return mesh;
}

const tetrahedra = [[0, 5, 1, 6], [0, 1, 2, 6], [0, 2, 3, 6], [0, 3, 7, 6], [0, 7, 4, 6], [0, 4, 5, 6]];

// Bound the periodic sheet with a sphere and triangulate the zero set of its thickened field.
function periodicSolid(periodicField: Field, thickness: number) {
  const steps = 56;
  const stride = steps + 1;
  const slice = stride * stride;
  const span = 2.18;
  const field: Field = (x, y, z) => {
    const wave = periodicField(x * 4.56, y * 4.56, z * 4.56);
    const sheet = (Math.sqrt(wave * wave + .018) - thickness) / 4.56;
    const bound = Math.hypot(x, y, z) - 1;
    const overlap = Math.max(0, .11 - Math.abs(sheet - bound));
    return Math.max(sheet, bound) + overlap * overlap / .44;
  };
  const lattice = new Array<Vector3>(stride * slice);
  const values = new Float32Array(lattice.length);
  const positions: number[] = [];
  const normals: number[] = [];
  const inside: number[] = [];
  const outside: number[] = [];
  const edgeA = new Vector3();
  const edgeB = new Vector3();

  for (let z = 0; z < stride; z++) {
    for (let y = 0; y < stride; y++) {
      for (let x = 0; x < stride; x++) {
        const index = x + y * stride + z * slice;
        const point = new Vector3(x / steps * span - span / 2, y / steps * span - span / 2, z / steps * span - span / 2);
        lattice[index] = point;
        values[index] = field(point.x, point.y, point.z);
      }
    }
  }

  function crossing(a: number, b: number) {
    return lattice[a].clone().lerp(lattice[b], values[a] / (values[a] - values[b]));
  }

  function gradient({ x, y, z }: Vector3) {
    const d = .003;
    return new Vector3(
      field(x + d, y, z) - field(x - d, y, z),
      field(x, y + d, z) - field(x, y - d, z),
      field(x, y, z + d) - field(x, y, z - d),
    ).normalize();
  }

  function triangle(a: Vector3, b: Vector3, c: Vector3) {
    const center = new Vector3().addVectors(a, b).add(c).multiplyScalar(1 / 3);
    if (edgeA.subVectors(b, a).cross(edgeB.subVectors(c, a)).dot(gradient(center)) < 0) [b, c] = [c, b];
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    const normalA = gradient(a);
    const normalB = gradient(b);
    const normalC = gradient(c);
    normals.push(normalA.x, normalA.y, normalA.z, normalB.x, normalB.y, normalB.z, normalC.x, normalC.y, normalC.z);
  }

  for (let z = 0; z < steps; z++) {
    for (let y = 0; y < steps; y++) {
      for (let x = 0; x < steps; x++) {
        const base = x + y * stride + z * slice;
        const corners = [base, base + 1, base + stride + 1, base + stride,
          base + slice, base + slice + 1, base + slice + stride + 1, base + slice + stride];
        const sign = values[base] < 0;
        if (corners.every((index) => (values[index] < 0) === sign)) continue;
        for (const tetrahedron of tetrahedra) {
          inside.length = 0;
          outside.length = 0;
          for (const corner of tetrahedron) {
            const index = corners[corner];
            (values[index] < 0 ? inside : outside).push(index);
          }
          if (inside.length === 2) {
            const a = crossing(inside[0], outside[0]);
            const b = crossing(inside[0], outside[1]);
            const c = crossing(inside[1], outside[1]);
            const d = crossing(inside[1], outside[0]);
            triangle(a, b, c);
            triangle(a, c, d);
          } else if (inside.length === 1 || outside.length === 1) {
            const [single, rest] = inside.length === 1 ? [inside[0], outside] : [outside[0], inside];
            triangle(crossing(single, rest[0]), crossing(single, rest[1]), crossing(single, rest[2]));
          }
        }
      }
    }
  }
  const mesh = new BufferGeometry();
  mesh.setAttribute("position", new Float32BufferAttribute(positions, 3));
  mesh.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  return mesh;
}

function harmonicShell() {
  const sphere = new SphereGeometry(1, 144, 88);
  const coordinates = sphere.getAttribute("position");
  const point = new Vector3();
  for (let index = 0; index < coordinates.count; index++) {
    point.fromBufferAttribute(coordinates, index);
    const y = point.y;
    const phi = Math.atan2(point.z, point.x);
    const quadrupole = (1 - y * y) * (7 * y * y - 1) * Math.cos(2 * phi);
    const octupole = (1 - y * y) ** 1.5 * Math.cos(3 * phi);
    point.multiplyScalar(1 + .31 * quadrupole + .29 * octupole + .12 * (5 * y ** 3 - 3 * y));
    coordinates.setXYZ(index, point.x, point.y, point.z);
  }
  sphere.computeVertexNormals();
  return sphere;
}

// The stage order matches the hero and the six SVG checkpoints.
export const sculptureForms = [
  { name: "Trefoil knot", make: () => torusKnot(2, 3, .15) },
  { name: "Enneper surface", make: () => thickSurface((a, b) => {
    const u = 1.26 * a * Math.sqrt(1 - b * b / 2);
    const v = 1.26 * b * Math.sqrt(1 - a * a / 2);
    return new Vector3(u - u ** 3 / 3 + u * v * v, v - v ** 3 / 3 + v * u * u, u * u - v * v);
  }, .075) },
  { name: "Figure-eight knot", make: figureEight },
  { name: "Helicoid", make: () => thickSurface((u, v) => {
    const angle = u * Math.PI * 1.48;
    return new Vector3(v * Math.cos(angle), angle * .204, v * Math.sin(angle));
  }, .066) },
  { name: "Gyroid", make: () => periodicSolid((x, y, z) =>
    Math.sin(x) * Math.cos(y) + Math.sin(y) * Math.cos(z) + Math.sin(z) * Math.cos(x), .38) },
  { name: "Spherical harmonic shell", make: harmonicShell },
  { name: "Schwarz P surface", make: () => periodicSolid((x, y, z) =>
    Math.cos(x) + Math.cos(y) + Math.cos(z), .40) },
  { name: "(3,5) torus knot", make: () => torusKnot(3, 5, .098) },
];

export function makeSculpture(index: number) {
  const mesh = sculptureForms[index].make();
  mesh.center();
  mesh.computeBoundingSphere();
  const scale = 1 / Math.max(.001, mesh.boundingSphere!.radius);
  mesh.scale(scale, scale, scale);
  mesh.computeBoundingSphere();
  return mesh;
}

export function sampleSculpture(index: number, count: number) {
  const geometry = makeSculpture(index);
  const sampler = new MeshSurfaceSampler(new Mesh(geometry)).build();
  const samples = new Float32Array(count * 3);
  const point = new Vector3();
  for (let particle = 0; particle < count; particle++) {
    sampler.sample(point);
    point.toArray(samples, particle * 3);
  }
  return {
    index,
    position: geometry.getAttribute("position").array as Float32Array,
    normal: geometry.getAttribute("normal").array as Float32Array,
    triangles: geometry.index?.array as Uint16Array | Uint32Array | undefined,
    samples,
  };
}
