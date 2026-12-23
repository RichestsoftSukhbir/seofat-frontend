import * as THREE from 'three';
import { pause } from '@/site/ui/pause';

type Cloud = { places: Float32Array; tints: Float32Array };

/** Spreads points evenly over everything in the group, each with a color of the part it lies on. Sorted from bottom to top. */
async function scatter(group: THREE.Object3D, count: number): Promise<Cloud> {
  group.updateWorldMatrix(true, true);
  const home = group.matrixWorld.clone().invert();
  const [a, b, c, ab, ac] = Array.from({ length: 5 }, () => new THREE.Vector3());
  const corners: number[] = [];
  const sums: number[] = [];
  const colors: THREE.Color[][] = [];
  let sum = 0;
  const parts: THREE.Mesh[] = [];
  group.traverse((part) => part instanceof THREE.Mesh && parts.push(part));
  let started = performance.now();
  for (const part of parts) {
    if (performance.now() - started > 8) {
      await pause();
      started = performance.now();
    }
    const matrix = home.clone().multiply(part.matrixWorld);
    const { index, attributes } = part.geometry as THREE.BufferGeometry;
    const tints = (part.userData.tints as string[]).map((tint) => new THREE.Color(tint));
    const total = index ? index.count : attributes.position.count;
    for (let i = 0; i < total; i += 3) {
      [a, b, c].forEach((corner, j) => corner.fromBufferAttribute(attributes.position, index ? index.getX(i + j) : i + j).applyMatrix4(matrix));
      sum += ab.subVectors(b, a).cross(ac.subVectors(c, a)).length();
      sums.push(sum);
      corners.push(...a, ...b, ...c);
      colors.push(tints);
    }
  }
  await pause();

  const spots = Array.from({ length: count }, () => {
    const wanted = Math.random() * sum;
    let [low, high] = [0, sums.length - 1];
    while (low < high) {
      const middle = (low + high) >> 1;
      if (sums[middle] < wanted) low = middle + 1;
      else high = middle;
    }
    let [u, v] = [Math.random(), Math.random()];
    if (u + v > 1) [u, v] = [1 - u, 1 - v];
    const at = [0, 1, 2].map((axis) => {
      const [p, q, r] = [corners[low * 9 + axis], corners[low * 9 + 3 + axis], corners[low * 9 + 6 + axis]];
      return p + (q - p) * u + (r - p) * v;
    });
    const tints = colors[low];
    return { at, tint: tints[Math.floor(Math.random() * tints.length)] };
  }).sort((p, q) => p.at[1] - q.at[1]);

  const cloud = { places: new Float32Array(count * 3), tints: new Float32Array(count * 3) };
  spots.forEach(({ at, tint }, i) => {
    cloud.places.set(at, i * 3);
    cloud.tints.set([tint.r, tint.g, tint.b], i * 3);
  });
  return cloud;
}

const vertexShader = /* glsl */ `
  attribute vec3 from;
  attribute vec3 to;
  attribute vec3 tintFrom;
  attribute vec3 tintTo;
  attribute vec4 luck;
  uniform float change;
  varying vec3 tint;
  void main() {
    // luck.x follows the height, so the lowest grains leave first and arrive first.
    float t = clamp((change - luck.x * 0.32 - luck.y * 0.1) / 0.58, 0.0, 1.0);
    float eased = t * t * (3.0 - 2.0 * t);
    float away = sin(eased * 3.14159);
    vec3 place = mix(from, to, eased);
    float angle = eased * 6.28318 + away * luck.z;
    place.xz = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * place.xz * (1.0 + away * (0.1 + luck.w * 0.6));
    place.y += away * (luck.z - 0.5) * 0.7;
    vec3 side = normalize(normalMatrix * normal);
    tint = mix(tintFrom, tintTo, eased) * (0.45 + 0.75 * max(dot(side, normalize(vec3(-0.3, 0.8, 0.55))), 0.0));
    float size = (0.45 + luck.w * 0.9) * smoothstep(0.0, 0.12, t) * (1.0 - smoothstep(0.86, 1.0, t));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(place + position * size, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 tint;
  void main() {
    gl_FragColor = vec4(tint, 1.0);
    #include <colorspace_fragment>
  }
`;

/** The grains one figure falls into and the next one is made of. `change` runs from 0 to 1. */
export async function createDust(groups: THREE.Object3D[], count: number) {
  const clouds: Cloud[] = [];
  for (const group of groups) clouds.push(await scatter(group, count));
  const grain = new THREE.OctahedronGeometry(0.036, 1);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute('position', grain.attributes.position);
  geometry.setAttribute('normal', grain.attributes.normal);
  geometry.instanceCount = count;
  const names = ['from', 'to', 'tintFrom', 'tintTo'] as const;
  names.forEach((name) => geometry.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3)));
  geometry.setAttribute('luck', new THREE.InstancedBufferAttribute(Float32Array.from({ length: count * 4 }, (_, i) => (i % 4 ? Math.random() : i / 4 / count)), 4));
  const change = { value: 0 };
  const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { change } });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.visible = false;

  return {
    mesh,
    change,
    between(a: number, b: number) {
      [clouds[a].places, clouds[b].places, clouds[a].tints, clouds[b].tints].forEach((values, i) => {
        const attribute = geometry.attributes[names[i]] as THREE.InstancedBufferAttribute;
        attribute.array.set(values);
        attribute.needsUpdate = true;
      });
    },
    dispose() {
      grain.dispose();
      geometry.dispose();
      material.dispose();
    },
  };
}
