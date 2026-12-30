type Draw = (now: number) => void;

type Setup = (tools: {
  gl: WebGLRenderingContext;
  /** Place of a uniform in the shader. */
  at: (name: string) => WebGLUniformLocation | null;
}) => {
  /** Gives the shader its values. The rectangle is drawn right after it. */
  draw: Draw;
  /** Canvas pixels per screen pixel. */
  scale: () => number;
  /** Something other than time has changed, so a picture is needed even on slow devices. */
  changed?: () => boolean;
  ready?: () => void;
  stop?: () => void;
};

const vertex = 'attribute vec2 at;void main(){gl_Position=vec4(at,0.,1.);}';

/**
 * Runs one shader over a whole canvas, without a 3D library. It starts when somebody gets near, waits until the page itself is done, and rests off screen.
 * Phones get 30 pictures a second; where even that is too much, it stands still unless something has `changed`. Reduced motion: one still picture.
 * Without WebGL nothing happens. Returns the function that ends it.
 */
export function runShader(element: HTMLCanvasElement, fragment: string, setup: Setup) {
  const phone = matchMedia('(pointer: coarse)').matches;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;
  let idle = 0;
  let later: ReturnType<typeof setTimeout> | undefined;
  let stop = () => {};

  const start = () => {
    const gl = element.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'at');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

    const { draw, scale, changed, ready, stop: end } = setup({ gl, at: (name) => gl.getUniformLocation(program, name) });
    let again = true;
    let last = 0;
    let slow = 0;
    const paint = (now: number) => {
      draw(now);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      element.width = Math.round(element.clientWidth * scale());
      element.height = Math.round(element.clientHeight * scale());
      gl.viewport(0, 0, element.width, element.height);
      again = true;
      if (still) paint(9000);
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const needed = again || changed?.();
      if (!needed && (slow > 3 || (phone && now - last < 30))) return;
      const before = performance.now();
      if (slow <= 3) last = now;
      paint(last);
      again = false;
      slow = performance.now() - before > 14 ? slow + 1 : Math.max(0, slow - (slow > 3 ? 0 : 0.2));
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(element);
    resize();
    paint(still ? 9000 : performance.now());
    ready?.();
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    view.observe(element);
    stop = () => {
      sizes.disconnect();
      view.disconnect();
      end?.();
    };
  };

  const near = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      // Safari has no requestIdleCallback.
      if ('requestIdleCallback' in window) idle = requestIdleCallback(start, { timeout: 1500 });
      else later = setTimeout(start, 300);
    },
    { rootMargin: '50%' },
  );
  near.observe(element);
  return () => {
    near.disconnect();
    if (idle) cancelIdleCallback(idle);
    clearTimeout(later);
    cancelAnimationFrame(frame);
    stop();
  };
}
