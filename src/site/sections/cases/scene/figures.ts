import * as THREE from 'three';

/** One thing in the middle of the ring. `float` lists the parts that hover, `gone` goes from 0 (there) to 1 (dissolved). */
export type Figure = { group: THREE.Group; float: THREE.Object3D[]; gone: { value: number } };

const drawing = (width: number, height: number, draw: (pen: CanvasRenderingContext2D) => void) => {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  draw(canvas.getContext('2d')!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

/** Lets a material dissolve from bottom to top, with a glowing edge. */
function dissolving<T extends THREE.MeshStandardMaterial>(material: T, gone: Figure['gone']) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.gone = gone;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSpot;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpot = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vSpot;
        uniform float gone;
        float grain(vec3 p) {
          vec3 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          #define R(o) fract(sin(dot(i + o, vec3(127.1, 311.7, 74.7))) * 43758.5453)
          return mix(mix(mix(R(vec3(0,0,0)), R(vec3(1,0,0)), f.x), mix(R(vec3(0,1,0)), R(vec3(1,1,0)), f.x), f.y),
                     mix(mix(R(vec3(0,0,1)), R(vec3(1,0,1)), f.x), mix(R(vec3(0,1,1)), R(vec3(1,1,1)), f.x), f.y), f.z);
        }`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        if (gone > 0.0) {
          float left = clamp((vSpot.y + 0.6) / 3.2, 0.0, 1.0) * 0.6 + grain(vSpot * 7.0) * 0.4 - gone * 1.02;
          if (left < 0.0) discard;
          totalEmissiveRadiance += vec3(0.72, 0.98, 0.24) * smoothstep(0.07, 0.0, left) * 2.0;
        }`,
      );
  };
  return material;
}

/* ---------- Casino: poker chips ---------- */

const CHIP = { radius: 0.62, height: 0.15 };
const SPOTS = 8;

function createChips(display: string): Figure {
  const gone = { value: 0 };
  const group = new THREE.Group();

  const [r, h, round] = [CHIP.radius, CHIP.height / 2, 0.035];
  const outline = [new THREE.Vector2(0, -h)];
  for (let i = 0; i <= 5; i++) outline.push(new THREE.Vector2(r - round + Math.sin((i / 5) * (Math.PI / 2)) * round, -h + round - Math.cos((i / 5) * (Math.PI / 2)) * round));
  for (let i = 0; i <= 5; i++) outline.push(new THREE.Vector2(r - round + Math.cos((i / 5) * (Math.PI / 2)) * round, h - round + Math.sin((i / 5) * (Math.PI / 2)) * round));
  outline.push(new THREE.Vector2(0, h));
  const body = new THREE.LatheGeometry(outline, 72);
  const disc = new THREE.CircleGeometry(r - round * 0.6, 64).rotateX(-Math.PI / 2);

  const kinds = [
    { color: '#d3122e', light: '#fff6e6' },
    { color: '#15171f', light: '#f3c969' },
    { color: '#f4efe4', light: '#d3122e' },
    { color: '#1c49c9', light: '#fff6e6' },
  ].map(({ color, light }) => {
    const side = drawing(1024, 8, (pen) => {
      pen.fillStyle = color;
      pen.fillRect(0, 0, 1024, 8);
      pen.fillStyle = light;
      for (let i = 0; i <= SPOTS; i++) pen.fillRect((i / SPOTS) * 1024 - 29, 0, 58, 8);
    });
    const face = drawing(512, 512, (pen) => {
      pen.translate(256, 256);
      const circle = (radius: number, fill: string) => {
        pen.beginPath();
        pen.arc(0, 0, radius, 0, 7);
        pen.fillStyle = fill;
        pen.fill();
      };
      circle(256, color);
      pen.strokeStyle = light;
      // The spots of the edge go on over the face.
      pen.lineWidth = 66;
      for (let i = 0; i < SPOTS; i++) {
        const middle = (i / SPOTS) * Math.PI * 2;
        pen.beginPath();
        pen.arc(0, 0, 224, middle - 0.18, middle + 0.18);
        pen.stroke();
      }
      pen.lineWidth = 5;
      pen.beginPath();
      pen.arc(0, 0, 178, 0, 7);
      pen.stroke();
      pen.setLineDash([14, 12]);
      pen.lineWidth = 9;
      pen.beginPath();
      pen.arc(0, 0, 160, 0, 7);
      pen.stroke();
      circle(136, light);
      pen.fillStyle = color;
      pen.textAlign = 'center';
      pen.font = `112px ${display}`;
      pen.fillText('SEO', 0, -4);
      pen.fillText('FAT', 0, 106);
    });
    const look = { roughness: 0.32, metalness: 0.02, envMapIntensity: 0.9 };
    return {
      side: dissolving(new THREE.MeshStandardMaterial({ map: side, ...look }), gone),
      face: dissolving(new THREE.MeshStandardMaterial({ map: face, ...look }), gone),
      tints: [color, color, light],
    };
  });

  const chip = (kind: number, x: number, y: number, z: number, turn = 0) => {
    const { side, face, tints } = kinds[kind];
    const whole = new THREE.Group();
    const top = new THREE.Mesh(disc, face);
    top.position.y = h + 0.002;
    const bottom = new THREE.Mesh(disc, face);
    bottom.position.y = -h - 0.002;
    bottom.rotation.x = Math.PI;
    whole.add(new THREE.Mesh(body, side), top, bottom);
    whole.children.forEach((part) => (part.userData.tints = tints));
    whole.position.set(x, y, z);
    whole.rotation.y = turn;
    group.add(whole);
    return whole;
  };

  // Two stacks, never quite straight, like after a good evening.
  [0, 1, 0, 2, 0, 1, 3, 0].forEach((kind, i) => chip(kind, -0.5 + Math.sin(i * 2.4) * 0.035, -1.05 + i * CHIP.height, 0.18 + Math.cos(i * 1.7) * 0.035, i * 0.9));
  [1, 2, 3, 1, 0].forEach((kind, i) => chip(kind, 0.62 + Math.sin(i * 1.9) * 0.035, -1.05 + i * CHIP.height, -0.22 + Math.cos(i * 2.2) * 0.035, i * 1.3));
  const big = chip(1, 0.05, 0.88, 0);
  big.scale.setScalar(1.3);
  // Leans back, so its face can be seen from every side while it turns.
  big.rotation.set(0.95, 0, 0.3);
  const left = chip(0, -1.12, 0.72, 0.3);
  left.scale.setScalar(0.72);
  left.rotation.set(1.0, 0.4, 0.7);
  const right = chip(3, 1.18, 0.35, 0.2);
  right.scale.setScalar(0.78);
  right.rotation.set(0.9, 0, -0.75);
  const near = chip(2, 0.75, 1.0, 0.75);
  near.scale.setScalar(0.5);
  near.rotation.set(1.2, 0, 0.5);
  const far = chip(0, -0.7, 1.15, -0.7);
  far.scale.setScalar(0.55);
  far.rotation.set(0.7, 0, -0.9);
  return { group, float: [big, left, right, near, far], gone };
}

/* ---------- Adult: a heart with horns and a tail ---------- */

function createHeart(): Figure {
  const gone = { value: 0 };
  const group = new THREE.Group();
  const red = dissolving(new THREE.MeshPhysicalMaterial({ color: '#f0123f', roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.08 }), gone);
  const dark = dissolving(new THREE.MeshPhysicalMaterial({ color: '#8d0626', roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 }), gone);

  const line = new THREE.Shape();
  line.moveTo(0, -0.92);
  line.bezierCurveTo(-0.35, -0.6, -0.98, -0.2, -0.98, 0.32);
  line.bezierCurveTo(-0.98, 0.92, -0.24, 1.0, 0, 0.46);
  line.bezierCurveTo(0.24, 1.0, 0.98, 0.92, 0.98, 0.32);
  line.bezierCurveTo(0.98, -0.2, 0.35, -0.6, 0, -0.92);
  const puffy = new THREE.ExtrudeGeometry(line, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.34, bevelSize: 0.2, bevelOffset: -0.12, bevelSegments: 14, curveSegments: 40 }).translate(0, 0, -0.06);
  const parts: THREE.Mesh[] = [new THREE.Mesh(puffy, red)];

  for (const side of [-1, 1]) {
    const horn = new THREE.ConeGeometry(0.17, 0.72, 28, 14).translate(0, 0.36, 0);
    const spots = horn.attributes.position;
    for (let i = 0; i < spots.count; i++) spots.setX(i, spots.getX(i) + side * (0.5 * Math.sin((spots.getY(i) / 0.72) * Math.PI) * 0.36));
    horn.computeVertexNormals();
    const mesh = new THREE.Mesh(horn, dark);
    mesh.position.set(side * 0.52, 0.72, 0);
    mesh.rotation.z = -side * 0.22;
    parts.push(mesh);
  }
  const way = new THREE.CatmullRomCurve3([[0.35, -0.5, -0.2], [0.85, -0.85, -0.45], [1.32, -0.62, -0.4], [1.2, -0.12, -0.3], [1.42, 0.3, -0.25]].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  parts.push(new THREE.Mesh(new THREE.TubeGeometry(way, 60, 0.05, 14), dark));
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.3, 4), dark);
  tip.position.set(1.48, 0.42, -0.24);
  tip.rotation.z = -0.42;
  tip.scale.z = 0.5;
  parts.push(tip);

  parts.forEach((part) => (part.userData.tints = [(part.material as THREE.MeshStandardMaterial).color.getStyle()]));
  const whole = new THREE.Group().add(...parts);
  whole.position.y = 0.12;
  group.add(whole);
  return { group, float: [whole], gone };
}

/* ---------- Lead generation: a magnet that pulls in letters ---------- */

function createMagnet(): Figure {
  const gone = { value: 0 };
  const group = new THREE.Group();
  const red = dissolving(new THREE.MeshPhysicalMaterial({ color: '#e3142d', roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.1 }), gone);
  const steel = dissolving(new THREE.MeshStandardMaterial({ color: '#dfe5ef', roughness: 0.2, metalness: 1, envMapIntensity: 2.4 }), gone);
  const bevel = { depth: 0.36, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.07, bevelOffset: -0.07, bevelSegments: 6, curveSegments: 40 };
  const [outer, inner, top] = [0.92, 0.42, 0.42];

  const bow = new THREE.Shape();
  bow.moveTo(-outer, top);
  bow.lineTo(-outer, 0);
  bow.absarc(0, 0, outer, Math.PI, Math.PI * 2, false);
  bow.lineTo(outer, top);
  bow.lineTo(inner, top);
  bow.lineTo(inner, 0);
  bow.absarc(0, 0, inner, 0, -Math.PI, true);
  bow.lineTo(-inner, top);
  const magnet = new THREE.Group().add(new THREE.Mesh(new THREE.ExtrudeGeometry(bow, bevel).translate(0, 0, -0.18), red));
  for (const side of [-1, 1]) {
    const end = new THREE.Shape();
    end.moveTo(side * inner, top + 0.01).lineTo(side * outer, top + 0.01).lineTo(side * outer, top + 0.46).lineTo(side * inner, top + 0.46);
    magnet.add(new THREE.Mesh(new THREE.ExtrudeGeometry(end, bevel).translate(0, 0, -0.18), steel));
  }
  magnet.position.y = -0.1;
  magnet.rotation.z = -0.24;
  magnet.scale.setScalar(1.12);
  group.add(magnet);

  const paper = drawing(256, 172, (pen) => {
    pen.fillStyle = '#fffaf0';
    pen.fillRect(0, 0, 256, 172);
    pen.strokeStyle = '#c9bfae';
    pen.lineWidth = 5;
    pen.lineJoin = 'round';
    pen.beginPath();
    pen.moveTo(4, 168);
    pen.lineTo(98, 82);
    pen.moveTo(252, 168);
    pen.lineTo(158, 82);
    pen.moveTo(4, 6);
    pen.lineTo(128, 108);
    pen.lineTo(252, 6);
    pen.stroke();
    pen.fillStyle = '#e3142d';
    pen.beginPath();
    pen.arc(128, 100, 21, 0, 7);
    pen.fill();
  });
  const letter = new THREE.BoxGeometry(0.46, 0.31, 0.035);
  const letterLook = dissolving(new THREE.MeshStandardMaterial({ map: paper, roughness: 0.6 }), gone);
  const letters = [[-0.42, 1.12, 0.1, 0.3], [0.66, 1.02, -0.05, -0.35], [0.14, 1.42, 0.05, 0.12], [-1.12, 0.72, 0.25, 0.7], [1.28, 0.42, 0.2, -0.6]].map(([x, y, z, tilt], i) => {
    const mesh = new THREE.Mesh(letter, letterLook);
    mesh.position.set(x, y, z);
    mesh.rotation.set(-0.25, i * 1.3, tilt);
    return mesh;
  });
  group.add(...letters);

  magnet.children.forEach((part, i) => (part.userData.tints = [i ? '#dfe5ef' : '#e3142d']));
  letters.forEach((part) => (part.userData.tints = ['#fffaf0']));
  return { group, float: letters, gone };
}

/** One per group in content/cases.ts, in the same order. */
export const figureMakers: ((display: string) => Figure)[] = [createChips, createHeart, createMagnet];
