import * as THREE from 'three';
import { loadTexture } from './texture';
import { random, smooth } from './math';

/** Size of the hero photo, and the middle of the pupil in the lens, in photo pixels. */
export const PHOTO = { width: 2688, height: 1512 };
export const PUPIL = { x: 1726, y: 517, radius: 12 };

export type View = {
  /** Middle of the pupil on the canvas, in CSS pixels from the top left. */
  eye: { x: number; y: number };
  /** CSS pixels per photo pixel. */
  scale: number;
  /** 1 = the photo as it stands, about 60 = inside the pupil. */
  zoom: number;
  /** Flight into the eye, 0 to 1. */
  flight: number;
  /** Hero scroll, 0 to 1. */
  progress: number;
  pointer: { x: number; y: number; moved: number };
  width: number;
  height: number;
  time: number;
  /** Device pixels per CSS pixel. */
  ratio: number;
};

const vertex = /* glsl */ `
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
  uniform sampler2D photo;
  uniform sampler2D mask;
  uniform sampler2D sky;
  uniform vec2 eye;     // pupil on the canvas, in device pixels from the bottom left
  uniform float scale;  // device pixels per photo pixel
  uniform float zoom;
  uniform float flight; // start of the flight, 0 to 1
  uniform float flown;  // the whole flight, 0 to 1
  uniform float roll;
  uniform float time;
  uniform float calm;   // 1 while the headline is on the left: deep, quiet sky behind it
  uniform vec2 sway;
  uniform vec2 gaze;
  uniform float blink;  // 0 open, 1 closed
  uniform float pupil;  // radius in photo pixels

  const vec2 SIZE = vec2(${PHOTO.width}.0, ${PHOTO.height}.0);
  const vec2 EYE = vec2(${PUPIL.x}.0, ${PUPIL.y}.0);
  const float IRIS = 46.0;
  const vec3 INK = vec3(21.0, 25.0, 35.0) / 255.0;

  // Eyelid edges, measured in the photo: x, upper lid, lower lid.
  const vec3 LENS[12] = vec3[12](
    vec3(1637.0, 527.0, 527.0), vec3(1660.0, 508.0, 538.0), vec3(1680.0, 498.0, 549.0), vec3(1700.0, 493.0, 556.0),
    vec3(1720.0, 491.0, 559.0), vec3(1740.0, 493.0, 559.0), vec3(1760.0, 498.0, 558.0), vec3(1780.0, 506.0, 556.0),
    vec3(1800.0, 518.0, 555.0), vec3(1820.0, 536.0, 557.0), vec3(1840.0, 553.0, 562.0), vec3(1850.0, 564.0, 564.0));
  const vec3 SMALL[8] = vec3[8](
    vec3(1974.0, 556.0, 556.0), vec3(1980.0, 551.0, 559.0), vec3(1990.0, 548.0, 561.0), vec3(2000.0, 547.0, 565.0),
    vec3(2010.0, 548.0, 569.0), vec3(2020.0, 553.0, 572.0), vec3(2030.0, 563.0, 574.0), vec3(2037.0, 575.0, 575.0));

  float hash(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    vec2 o = vec2(0.0, 1.0);
    return mix(
      mix(mix(hash(i), hash(i + o.yxx), f.x), mix(hash(i + o.xyx), hash(i + o.yyx), f.x), f.y),
      mix(mix(hash(i + o.xxy), hash(i + o.yxy), f.x), mix(hash(i + o.xyy), hash(i + o.yyy), f.x), f.y), f.z);
  }
  float layers(vec3 p) {
    return noise(p) * 0.52 + noise(p * 2.1 + 7.0) * 0.27 + noise(p * 4.3 + 3.0) * 0.14 + noise(p * 8.7) * 0.07;
  }

  // A smooth curve through the measured points.
  vec2 curve(vec3 before, vec3 a, vec3 b, vec3 after, float x) {
    float w = b.x - a.x, t = (x - a.x) / w;
    vec2 from = (b.yz - before.yz) / (b.x - before.x) * w, to = (after.yz - a.yz) / (after.x - a.x) * w;
    float t2 = t * t, t3 = t2 * t;
    return a.yz * (2.0 * t3 - 3.0 * t2 + 1.0) + from * (t3 - 2.0 * t2 + t) + b.yz * (3.0 * t2 - 2.0 * t3) + to * (t3 - t2);
  }
  vec2 lensLids(float x) {
    x = clamp(x, LENS[0].x, LENS[11].x);
    int i = 0;
    while (i < 10 && x > LENS[i + 1].x) i++;
    return curve(LENS[max(i - 1, 0)], LENS[i], LENS[i + 1], LENS[min(i + 2, 11)], x);
  }
  vec2 smallLids(float x) {
    x = clamp(x, SMALL[0].x, SMALL[7].x);
    int i = 0;
    while (i < 6 && x > SMALL[i + 1].x) i++;
    return curve(SMALL[max(i - 1, 0)], SMALL[i], SMALL[i + 1], SMALL[min(i + 2, 7)], x);
  }

  // Where to read the photo so the eye looks around and the lid slides over it. open: 1 inside the open eye.
  vec2 moveEye(vec2 p, vec2 middle, float radius, vec2 look, vec2 lids, float skin, out float open) {
    float edge = mix(lids.x, lids.y, blink);
    float top = lids.x - skin;
    open = smoothstep(-0.02, 0.03, (p.y - edge) / radius) * smoothstep(0.03, -0.02, (p.y - lids.y) / radius);
    if (p.y < edge) return vec2(p.x, p.y < top ? p.y : top + (p.y - top) * skin / (edge - top));
    if (p.y > lids.y) return p;
    vec2 from = p - look * (1.0 - smoothstep(radius, radius * 1.8, length(p - middle - look)));
    from.y = clamp(from.y, min(lids.x + radius * 0.05, lids.y), lids.y);
    return from;
  }

  // A sharp iris for when the photo runs out of pixels. r: 0 at the pupil edge, 1 at the outer edge.
  vec3 iris(vec2 q, float r) {
    vec2 way = normalize(q + 0.0001);
    float wide = noise(vec3(way * 9.0, r * 1.6));
    float bent = r + (wide - 0.5) * 0.16;
    float fibres = noise(vec3(way * 34.0, bent * 2.2)) * 0.6 + noise(vec3(way * 88.0, bent * 3.5 + 9.0)) * 0.4;
    float deep = noise(vec3(way * 20.0, bent * 1.3 + 20.0));
    vec3 color = mix(vec3(0.40, 0.21, 0.08), vec3(0.58, 0.38, 0.15), smoothstep(0.0, 0.42, bent));
    color = mix(color, vec3(0.40, 0.35, 0.22), smoothstep(0.4, 0.8, bent));
    color *= 0.5 + 0.95 * smoothstep(0.2, 0.8, fibres);
    color *= 0.5 + 0.75 * smoothstep(0.25, 0.6, deep);
    color += vec3(0.16, 0.12, 0.06) * smoothstep(0.62, 0.85, fibres) * smoothstep(0.55, 0.15, abs(bent - 0.3));
    color = mix(color, vec3(0.085, 0.09, 0.1), smoothstep(0.7, 1.0, r));
    return color * (0.25 + 0.75 * smoothstep(-0.02, 0.16, r));
  }

  void main() {
    vec2 d = (gl_FragCoord.xy - eye) * vec2(1.0, -1.0) / scale;
    float c = cos(roll), s = sin(roll);
    d = mat2(c, s, -s, c) * d;
    vec2 p = EYE + d;

    // Sky: the colors of the photo, with clouds that drift.
    vec2 far = p - sway * 0.3;
    vec3 color = texture2D(sky, vec2(far.x, SIZE.y - far.y) / SIZE).rgb;
    if (zoom < 6.0) {
      vec3 at = vec3(far.x / 620.0 - time * 0.022, far.y / 170.0 + far.x / 2400.0, time * 0.016);
      float cloud = layers(at + vec3(0.0, noise(at * 0.7) * 1.3, 0.0));
      cloud = smoothstep(0.5, 0.82, cloud) * smoothstep(-100.0, 500.0, far.y);
      float left = smoothstep(1500.0, 150.0, far.x) * calm;
      color = mix(color, vec3(1.0, 0.9, 0.8), cloud * 0.42 * (1.0 - 0.8 * left));
      color = mix(color, vec3(0.012, 0.2, 0.34), left * (0.45 + 0.45 * smoothstep(500.0, 1500.0, far.y)));
    }

    // Man: wind in the suit (found by its color) and in the hair.
    vec2 m = p - sway;
    vec3 near = texture2D(photo, vec2(m.x, SIZE.y - m.y) / SIZE, 5.0).rgb;
    float suit = smoothstep(0.12, 0.3, near.g - near.b) * smoothstep(-0.02, 0.06, near.g - near.r) * (1.0 - flight);
    float gusts = 0.55 + 0.45 * sin(time * 0.7 + m.x * 0.002);
    float a = m.x * 0.017 + m.y * 0.011 - time * 4.2;
    float b = m.x * 0.009 - m.y * 0.023 - time * 3.1;
    float ripple = sin(a) + 0.6 * sin(b + sin(a * 0.5));
    float hair = smoothstep(440.0, 270.0, m.y) * smoothstep(1850.0, 1960.0, m.x) * smoothstep(262.0, 300.0, distance(m, vec2(1712.0, 498.0)));
    vec2 from = m;
    from += suit * gusts * vec2(ripple * 2.6, cos(b) * 1.8);
    from += hair * gusts * vec2(sin(m.y * 0.035 - time * 5.0) + sin(m.x * 0.05 - time * 7.3), sin(m.x * 0.04 - time * 5.7)) * vec2(3.4, 2.4);

    // Eyes.
    float open = 0.0;
    float other = 0.0;
    vec2 lids = vec2(0.0);
    if (abs(m.x - 1743.0) < 108.0 && m.y > 400.0 && m.y < 600.0) {
      lids = lensLids(m.x);
      from = moveEye(m, EYE, IRIS, gaze, lids, 62.0, open);
    } else if (abs(m.x - 2005.0) < 32.0 && m.y > 525.0 && m.y < 590.0) {
      from = moveEye(m, vec2(2004.0, 556.0), 14.0, gaze * 0.3, smallLids(m.x), 9.0, other);
    }
    vec2 q = m - EYE - gaze;
    float r = length(q);
    float ring = (r - pupil) / (IRIS - pupil);
    if (open > 0.0 && r < IRIS) {
      // The pupil opens: the photo is pushed outward around it.
      float source = r < pupil ? r * ${PUPIL.radius}.0 / pupil : IRIS - (IRIS - r) * (IRIS - ${PUPIL.radius}.0) / (IRIS - pupil);
      from = EYE + q / max(r, 0.001) * source;
      from.y = max(from.y, min(lids.x + 2.0, lids.y));
    }

    vec2 uv = vec2(from.x, SIZE.y - from.y) / SIZE;
    vec3 man = texture2D(photo, uv).rgb;
    man *= 1.0 + suit * gusts * cos(a) * 0.055;

    float sharp = smoothstep(2.2, 6.0, zoom);
    if (open > 0.0 && sharp > 0.0) {
      vec3 drawn = r < IRIS * 1.1 ? iris(q, ring) : man;
      // Up close it keeps the light of the photo and only adds the fine lines.
      if (r < IRIS) drawn = mix(man * (0.45 + 2.2 * dot(drawn, vec3(0.4))), drawn, smoothstep(10.0, 34.0, zoom));
      float edge = mix(lids.x, lids.y, blink);
      drawn *= 0.35 + 0.65 * smoothstep(0.0, 20.0, m.y - edge);
      man = mix(man, drawn, sharp * open * smoothstep(IRIS * 1.03, IRIS * 0.93, r));
      float rough = (noise(vec3(normalize(q + 0.0001) * 16.0, time * 0.15)) - 0.5) * 0.07;
      // Darkest behind the rim, with a faint reflection of the sky that fades as the camera goes in.
      vec3 deep = INK * mix(1.0, 0.45, smoothstep(0.55, 1.0, r / pupil) * smoothstep(1.0, 0.6, flown));
      deep += vec3(0.16, 0.27, 0.34) * smoothstep(0.75, 0.1, length((q - pupil * vec2(0.28, -0.42)) / (pupil * vec2(0.62, 0.4)))) * smoothstep(0.75, 0.35, flown);
      man = mix(man, deep, open * sharp * smoothstep(0.035, -0.045, ring + rough));
    }
    color = mix(color, man, texture2D(mask, uv).r);

    float grain = hash(vec3(gl_FragCoord.xy, floor(time * 12.0))) - 0.5;
    color += grain * 0.022 * (1.0 - smoothstep(0.02, -0.02, ring) * step(6.0, zoom));
    gl_FragColor = vec4(color, 1.0);
  }
`;

/** The man from the photo, alive: clouds drift behind him, wind moves his suit and hair, his eyes blink and follow the mouse. */
export async function createMan(small: boolean) {
  const load = (file: string) => loadTexture(`/assets/images/home/${file}`);
  const [photo, mask, sky] = await Promise.all([load(small ? 'hero-small.avif' : 'hero-photo.avif'), load('hero-mask.png'), load('hero-sky.png')]);

  const uniforms = {
    photo: { value: photo },
    mask: { value: mask },
    sky: { value: sky },
    eye: { value: new THREE.Vector2() },
    scale: { value: 1 },
    zoom: { value: 1 },
    flight: { value: 0 },
    flown: { value: 0 },
    roll: { value: 0 },
    time: { value: 0 },
    calm: { value: 1 },
    sway: { value: new THREE.Vector2() },
    gaze: { value: new THREE.Vector2() },
    blink: { value: 0 },
    pupil: { value: PUPIL.radius },
  };
  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, depthTest: false, depthWrite: false });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;

  const lean = new THREE.Vector2();
  let last = 0;
  let nextBlink = 0;
  let blinkStart = -1;
  let nextGlance = 0;
  let glances = 0;
  const glance = new THREE.Vector2();

  return {
    mesh,
    mask,
    textures: [photo, mask, sky],
    /** Returns how far the man moved (photo pixels), so the cards stay in line with him. */
    update({ eye, scale, zoom, flight, progress, pointer, width, height, time, ratio }: View) {
      const step = Math.min(0.1, time - last);
      last = time;
      const calm = 1 - smooth(flight, 0, 0.35);
      const follow = pointer.moved > 0 && time - pointer.moved < 4;

      // Looks at the mouse, or glances around by himself.
      if (time > nextGlance) {
        glances++;
        const away = glances % 2 === 1;
        glance.set(away ? (random(glances) - 0.5) * 16 : 0, away ? (random(glances + 50) - 0.4) * 5 : 0);
        nextGlance = time + 0.9 + random(glances + 9) * 1.8;
      }
      const reach = (value: number) => Math.max(-1, Math.min(1, value));
      const lookX = follow ? reach((pointer.x - eye.x) / (width * 0.3)) * 10 : glance.x;
      const lookY = follow ? reach((pointer.y - eye.y) / (height * 0.4)) * 5 : glance.y;
      const quick = 1 - Math.exp(-step * 14);
      uniforms.gaze.value.x += (lookX * calm - uniforms.gaze.value.x) * quick;
      uniforms.gaze.value.y += (lookY * calm - uniforms.gaze.value.y) * quick;

      // A blink takes a fifth of a second. None during the flight.
      if (!nextBlink) nextBlink = time + 1.6;
      if (time > nextBlink) {
        blinkStart = time;
        nextBlink = time + 2.6 + random(glances + 3) * 3;
      }
      const passed = blinkStart < 0 ? 1 : (time - blinkStart) / 0.24;
      const closed = passed < 1 ? smooth(passed, 0, 0.4) * (1 - smooth(passed, 0.5, 1)) : 0;
      uniforms.blink.value = closed * calm;

      const slow = 1 - Math.exp(-step * 3);
      lean.x += ((follow ? reach(pointer.x / width - 0.5) * -14 : 0) - lean.x) * slow;
      lean.y += ((follow ? reach(pointer.y / height - 0.5) * -6 : 0) - lean.y) * slow;
      uniforms.sway.value.set(lean.x + Math.sin(time * 0.6) * 2.2, lean.y + Math.sin(time * 1.3) * 1.8 + 1.8).multiplyScalar(calm);

      uniforms.pupil.value = PUPIL.radius * (1 + 0.05 * Math.sin(time * 1.7) * calm + 1.4 * smooth(flight, 0.2, 0.95));
      uniforms.eye.value.set(eye.x * ratio, (height - eye.y) * ratio);
      uniforms.scale.value = scale * ratio;
      uniforms.zoom.value = zoom;
      uniforms.flight.value = smooth(flight, 0, 0.35);
      uniforms.flown.value = flight;
      uniforms.roll.value = smooth(flight, 0, 1) * 0.5;
      uniforms.time.value = time;
      uniforms.calm.value = 1 - smooth(progress, 0.08, 0.24);
      return uniforms.sway.value;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      photo.dispose();
      mask.dispose();
      sky.dispose();
    },
  };
}
