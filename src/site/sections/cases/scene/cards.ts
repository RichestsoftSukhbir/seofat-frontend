import * as THREE from 'three';
import { pause } from '@/site/ui/pause';

const TAU = Math.PI * 2;
/** Half the width of a card, measured along the bend. */
const [THIN, FAT] = [0.7, 1.4];
const HEIGHT = 1.78;
const MIDDLE = -0.78;
const FAT_WIDTH = 2 * FAT;
const LABEL = { width: 1024, height: 230 };

const vertexShader = /* glsl */ `
  uniform float middle;
  uniform float halfWidth;
  uniform float ring;
  uniform float fat;
  varying vec2 spot;
  varying float facing;
  void main() {
    // The flat plane is bent around the ring.
    float angle = middle + position.x * 2.0 * halfWidth / ring;
    float radius = ring + fat * 0.14;
    float tall = ${HEIGHT.toFixed(2)} * (1.0 + fat * 0.1);
    spot = vec2(position.x * 2.0 * halfWidth, position.y * tall);
    vec4 seen = modelViewMatrix * vec4(sin(angle) * radius, position.y * tall + ${MIDDLE.toFixed(2)}, cos(angle) * radius, 1.0);
    facing = dot(normalize(normalMatrix * vec3(sin(angle), 0.0, cos(angle))), normalize(-seen.xyz));
    gl_Position = projectionMatrix * seen;
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D map;
  uniform sampler2D label;
  uniform float halfWidth;
  uniform float fat;
  uniform float ready;
  varying vec2 spot;
  varying float facing;
  void main() {
    vec2 size = vec2(2.0 * halfWidth, ${HEIGHT.toFixed(2)} * (1.0 + fat * 0.1));
    // Rounded corners with a soft edge.
    vec2 corner = abs(spot) - size * 0.5 + 0.13;
    float edge = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - 0.13;
    float soft = fwidth(edge);
    float shape = 1.0 - smoothstep(-soft, soft * 0.5, edge);
    if (shape < 0.01) discard;

    // Fills the card with the 4:3 picture, whatever its width. From inside the ring it is not mirrored.
    vec2 place = spot / size;
    if (facing < 0.0) place.x = -place.x;
    float wide = size.x / size.y * 0.75;
    vec2 cover = wide > 1.0 ? vec2(1.0, 1.0 / wide) : vec2(wide, 1.0);
    vec3 color = mix(vec3(0.03, 0.04, 0.06), texture2D(map, place * cover + 0.5).rgb, ready);

    // Resting cards are calm: black and white, a little cool. The open one gets its colors back.
    float gray = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = mix(gray * vec3(0.66, 0.72, 0.86) + vec3(0.006, 0.008, 0.014), color, fat);

    // Light that slides over the bend, and the dark inside of the ring.
    float front = max(facing, 0.0);
    color *= facing < 0.0 ? 0.26 : mix(0.4, 1.0, smoothstep(0.1, 0.95, front));
    color += step(0.0, facing) * (1.0 - fat) * 0.05 * smoothstep(0.12, 0.0, abs(front - 0.72));

    // The name of the project, only on the open card.
    float foot = smoothstep(0.05, 1.0, 0.5 - spot.y / size.y);
    color *= 1.0 - fat * 0.88 * foot * foot;
    vec2 text = vec2((spot.x + ${(FAT_WIDTH / 2).toFixed(4)}) / ${FAT_WIDTH.toFixed(4)}, (spot.y + size.y * 0.5) / ${((FAT_WIDTH * LABEL.height) / LABEL.width).toFixed(4)});
    if (fat > 0.01 && text.y < 1.0) {
      vec4 word = texture2D(label, text);
      color = mix(color, word.rgb, word.a * smoothstep(0.6, 1.0, fat));
    }

    // A thin bright line around the card, like cut glass.
    color += smoothstep(-0.03, -0.012, edge) * mix(0.05, 0.3, fat) * step(0.0, facing);
    gl_FragColor = vec4(color, shape);
    #include <colorspace_fragment>
  }
`;

export type RingCard = { name: string; kind: string; image: string };

/** Name and kind of business, drawn once as a picture. */
function drawLabel({ name, kind }: RingCard, fonts: { display: string; text: string }) {
  const canvas = Object.assign(document.createElement('canvas'), LABEL);
  const pen = canvas.getContext('2d')!;
  pen.fillStyle = '#fff';
  pen.font = `104px ${fonts.display}`;
  pen.fillText(name.toUpperCase(), 56, 122);
  pen.fillStyle = 'rgb(255 255 255 / 0.85)';
  pen.font = `46px ${fonts.text}`;
  pen.fillText(kind, 58, 188);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

async function loadPicture(file: string, width: number) {
  const answer = await fetch(file);
  // Unpacked and made smaller in the background, so the page never waits for it.
  const picture = await createImageBitmap(await answer.blob(), { imageOrientation: 'flipY', resizeWidth: width, resizeHeight: width * 0.75, resizeQuality: 'high' });
  const texture = new THREE.Texture(picture);
  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** Cards bent around a cylinder. The front one is wide, the others are narrow, and the gaps between them always stay the same. */
export function createCards(cards: RingCard[], radius: number, fonts: { display: string; text: string }) {
  const count = cards.length;
  const gap = (TAU * radius - 2 * FAT - 2 * THIN * (count - 1)) / count;
  const plane = new THREE.PlaneGeometry(1, 1, 40, 1);
  const group = new THREE.Group();
  const empty = new THREE.Texture();
  const meshes = cards.map((card) => {
    const uniforms = { map: { value: empty }, label: { value: drawLabel(card, fonts) as THREE.Texture }, middle: { value: 0 }, ring: { value: radius }, halfWidth: { value: THIN }, fat: { value: 0 }, ready: { value: 0 } };
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(plane, material);
    mesh.frustumCulled = false;
    group.add(mesh);
    return { mesh, material, uniforms };
  });

  return {
    group,
    /** One picture after the other, each with a frame of its own for the graphics card. */
    async load(renderer: THREE.WebGLRenderer, width: number, shown: (uniform: { value: number }) => void, stopped: () => boolean) {
      const textures = cards.map(({ image }) => loadPicture(image, width));
      textures.forEach((texture) => texture.catch(() => {}));
      for (const [index, waiting] of textures.entries()) {
        const texture = await waiting.catch(() => null);
        if (stopped()) return texture?.dispose();
        if (!texture) continue;
        await pause();
        renderer.initTexture(texture);
        meshes[index].uniforms.map.value = texture;
        shown(meshes[index].uniforms.ready);
      }
    },
    turn(turn: number) {
      const fats = cards.map((_, index) => {
        const away = Math.abs(THREE.MathUtils.euclideanModulo(index - turn + count / 2, count) - count / 2);
        return THREE.MathUtils.smoothstep(1 - away, 0, 1);
      });
      const middles: number[] = [];
      let edge = 0;
      for (const fat of fats) {
        const half = THREE.MathUtils.lerp(THIN, FAT, fat);
        middles.push(edge + half);
        edge += 2 * half + gap;
      }
      const whole = Math.floor(turn);
      const at = THREE.MathUtils.euclideanModulo(whole, count);
      const [a, b] = [middles[at], at + 1 < count ? middles[at + 1] : middles[0] + edge];
      const front = a + (b - a) * (turn - whole);
      meshes.forEach(({ mesh, uniforms }, index) => {
        uniforms.fat.value = fats[index];
        uniforms.halfWidth.value = THREE.MathUtils.lerp(THIN, FAT, fats[index]);
        uniforms.middle.value = (middles[index] - front) / radius;
        // From back to front, because the soft edges are see-through.
        mesh.renderOrder = Math.cos(uniforms.middle.value) * 10;
      });
    },
    /** Which card this ray hits first. */
    pick({ origin, direction }: THREE.Ray) {
      const a = direction.x ** 2 + direction.z ** 2;
      const b = origin.x * direction.x + origin.z * direction.z;
      const root = b * b - a * (origin.x ** 2 + origin.z ** 2 - radius ** 2);
      if (root < 0) return null;
      for (const way of [(-b - Math.sqrt(root)) / a, (-b + Math.sqrt(root)) / a]) {
        const [x, y, z] = [origin.x + direction.x * way, origin.y + direction.y * way, origin.z + direction.z * way];
        if (Math.abs(y - MIDDLE) > HEIGHT / 2) continue;
        const hit = meshes.findIndex(({ uniforms }) => Math.cos(Math.atan2(x, z) - uniforms.middle.value) > Math.cos(uniforms.halfWidth.value / radius));
        if (hit >= 0) return hit;
      }
      return null;
    },
    dispose() {
      plane.dispose();
      meshes.forEach(({ material, uniforms }) => {
        uniforms.map.value.dispose();
        uniforms.label.value.dispose();
        material.dispose();
      });
    },
  };
}
