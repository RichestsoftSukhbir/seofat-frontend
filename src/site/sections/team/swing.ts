import { gsap } from 'gsap';

/** One step of the physics, in seconds. Small steps keep the band from shaking. */
const STEP = 1 / 120;
const GRAVITY = 3200;
const LINKS = 6;

type Point = { x: number; y: number; oldX: number; oldY: number; weight: number };

export type Swing = {
  run: (on: boolean) => void;
  /** Lets the badges fall into their bands. */
  drop: () => void;
  stop: () => void;
};

/** Where the band runs, softly bent through its points. */
function bandPath(points: { x: number; y: number }[]) {
  let path = `M${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [a, b] = [points[i], points[i + 1]];
    const last = i === points.length - 2;
    path += `Q${a.x.toFixed(1)} ${a.y.toFixed(1)} ${(last ? b.x : (a.x + b.x) / 2).toFixed(1)} ${(last ? b.y : (a.y + b.y) / 2).toFixed(1)}`;
  }
  return path;
}

/**
 * Real swinging for ID badges on bands. A band is a chain of points, the badge is a heavy point below its end.
 * `place` is the box a badge hangs in: the band starts at the middle of its top edge. The badge element itself stays where CSS puts it
 * (hanging straight) and is only moved from there.
 */
function createBadge(place: HTMLElement, turned: () => boolean) {
  const card = place.querySelector<HTMLElement>('[data-card]')!;
  const flip = place.querySelector<HTMLElement>('[data-flip]')!;
  const shine = place.querySelector<HTMLElement>('[data-shine]')!;
  const band = place.querySelector<SVGPathElement>('[data-band]')!;
  let [middle, length, reach] = [0, 0, 0];
  let points: Point[] = [];
  let [yaw, yawSpeed] = [0, 0];
  let hand: { x: number; y: number } | null = null;
  const wind = Math.random() * 10;

  const measure = () => {
    middle = place.offsetWidth / 2;
    length = card.offsetTop;
    reach = card.offsetHeight * 0.6;
  };
  const straight = () => {
    points = Array.from({ length: LINKS + 2 }, (_, i) => {
      const y = i <= LINKS ? (length * i) / LINKS : length + reach;
      return { x: middle, y, oldX: middle, oldY: y, weight: i === 0 ? 0 : i <= LINKS ? 1 : 0.12 };
    });
  };
  measure();
  straight();

  const step = (time: number) => {
    const heavy = points[LINKS + 1];
    for (const point of points) {
      if (!point.weight) continue;
      const [speedX, speedY] = [(point.x - point.oldX) * 0.9875, (point.y - point.oldY) * 0.9875];
      point.oldX = point.x;
      point.oldY = point.y;
      // A light draft, so the badges never hang quite still.
      point.x += speedX + Math.sin(time * 0.9 + wind) * 60 * STEP * STEP;
      point.y += speedY + GRAVITY * STEP * STEP;
    }
    // Pulling hard stretches the band a little.
    let stretch = 1;
    if (hand) {
      const pull = Math.hypot(hand.x - middle, hand.y);
      const most = (length + reach) * 1.28;
      const part = Math.min(1, most / pull);
      const [x, y] = [middle + (hand.x - middle) * part, hand.y * part];
      heavy.x += (x - heavy.x) * 0.22;
      heavy.y += (y - heavy.y) * 0.22;
      stretch = Math.max(1, (Math.hypot(heavy.x - middle, heavy.y) - reach) / length);
    }
    for (let round = 0; round < 12; round++) {
      for (let i = 0; i <= LINKS; i++) {
        const [a, b] = [points[i], points[i + 1]];
        const wanted = i === LINKS ? reach : (length / LINKS) * stretch;
        const [dx, dy] = [b.x - a.x, b.y - a.y];
        const far = Math.hypot(dx, dy) || 1;
        // The band can hang loose, but the badge is stiff.
        if (i < LINKS && far < wanted) continue;
        const held = hand && i === LINKS ? 0 : b.weight;
        const share = (far - wanted) / far / (a.weight + held || 1);
        a.x += dx * share * a.weight;
        a.y += dy * share * a.weight;
        b.x -= dx * share * held;
        b.y -= dy * share * held;
      }
    }
    // Sideways movement also turns the badge around its band, and it swings back.
    const target = turned() ? 180 : 0;
    yawSpeed += ((target - yaw) * 60 - yawSpeed * 7 + (heavy.x - heavy.oldX) * 420) * STEP;
    yaw += yawSpeed * STEP;
  };

  const draw = () => {
    const [end, heavy] = [points[LINKS], points[LINKS + 1]];
    const lean = (Math.atan2(end.x - heavy.x, heavy.y - end.y) * 180) / Math.PI;
    card.style.transform = `translate3d(${(end.x - middle).toFixed(2)}px, ${(end.y - length).toFixed(2)}px, 0) rotate(${lean.toFixed(2)}deg)`;
    flip.style.transform = `rotateY(${yaw.toFixed(2)}deg)`;
    shine.style.transform = `translateX(${(yaw * 2.2 + lean * 3).toFixed(1)}%)`;
    band.setAttribute('d', bandPath(points.slice(0, LINKS + 1)));
  };

  return {
    step,
    draw,
    measure() {
      const old = length;
      measure();
      if (old !== length || Math.abs(points[0].x - middle) > 1) straight();
      draw();
    },
    fall() {
      // Rolled up above the rail, a little to the side.
      const side = (Math.random() - 0.5) * 36;
      points.forEach((point, i) => {
        if (!i) return;
        point.x = point.oldX = middle + (side * i) / LINKS;
        point.y = point.oldY = -(card.offsetHeight + 60) + i;
      });
      points[LINKS + 1].y = points[LINKS + 1].oldY = points[LINKS].y + reach;
    },
    push(x: number) {
      points[LINKS + 1].oldX -= x;
    },
    /** Takes the badge in the hand; the returned function follows the pointer. */
    grab(x: number, y: number) {
      const box = place.getBoundingClientRect();
      const heavy = points[LINKS + 1];
      const [offX, offY] = [heavy.x - (x - box.left), heavy.y - (y - box.top)];
      hand = { x: heavy.x, y: heavy.y };
      return (nextX: number, nextY: number) => {
        hand = { x: nextX - box.left + offX, y: nextY - box.top + offY };
      };
    },
    letGo() {
      hand = null;
    },
  };
}

/** For reduced motion: only draws the bands, straight down. */
export function hangStill(root: HTMLElement) {
  const draw = () =>
    root.querySelectorAll<HTMLElement>('[data-place]').forEach((place) => {
      const middle = place.offsetWidth / 2;
      place.querySelector('[data-band]')!.setAttribute('d', `M${middle} 0V${place.querySelector<HTMLElement>('[data-card]')!.offsetTop}`);
    });
  const resize = new ResizeObserver(draw);
  resize.observe(root);
  return () => resize.disconnect();
}

export function createSwing(root: HTMLElement): Swing {
  const row = root.querySelector<HTMLElement>('[data-row]')!;
  const places = [...root.querySelectorAll<HTMLElement>('[data-place]')];
  const badges = places.map((place) => createBadge(place, () => place.querySelector('[data-turn]')!.getAttribute('aria-pressed') === 'true'));
  const waiting = new Set<number>();
  const control = new AbortController();
  const { signal } = control;
  let [left, clock, running] = [0, 0, false];
  let scrolled = row.scrollLeft;

  const tick = (_: number, delta: number) => {
    left += Math.min(delta, 40) / 1000;
    // On phones the row is swiped: the badges stay behind a little, like real ones.
    const moved = row.scrollLeft - scrolled;
    scrolled += moved;
    if (moved) badges.forEach((badge) => badge.push(-gsap.utils.clamp(-14, 14, moved) * 0.07));
    while (left >= STEP) {
      left -= STEP;
      clock += STEP;
      badges.forEach((badge, index) => waiting.has(index) || badge.step(clock));
    }
    badges.forEach((badge, index) => waiting.has(index) || badge.draw());
  };

  places.forEach((place, index) => {
    const badge = badges[index];
    const card = place.querySelector<HTMLElement>('[data-card]')!;
    // Walking past with the mouse gives the badge a nudge.
    place.addEventListener('pointermove', (event) => event.pointerType === 'mouse' && !event.buttons && badge.push(gsap.utils.clamp(-12, 12, event.movementX) * 0.05), { signal });
    card.addEventListener(
      'pointerdown',
      (event) => {
        // Fingers swipe the row or scroll the page; there a tap turns the badge.
        if (event.pointerType === 'touch' || event.button) return;
        const follow = badge.grab(event.clientX, event.clientY);
        const [startX, startY] = [event.clientX, event.clientY];
        const hand = new AbortController();
        place.style.zIndex = '1';
        const move = (next: PointerEvent) => {
          if (Math.hypot(next.clientX - startX, next.clientY - startY) > 6) card.dataset.dragged = '';
          follow(next.clientX, next.clientY);
        };
        const end = () => {
          hand.abort();
          badge.letGo();
          place.style.zIndex = '';
          // The click that comes with letting go must not turn the badge.
          setTimeout(() => delete card.dataset.dragged, 50);
        };
        addEventListener('pointermove', move, { signal: hand.signal });
        addEventListener('pointerup', end, { signal: hand.signal });
        addEventListener('pointercancel', end, { signal: hand.signal });
      },
      { signal },
    );
  });

  const resize = new ResizeObserver(() => badges.forEach((badge, index) => waiting.has(index) || badge.measure()));
  resize.observe(row);

  return {
    run(on) {
      if (on === running) return;
      running = on;
      if (on) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    },
    drop() {
      badges.forEach((badge, index) => {
        waiting.add(index);
        gsap.delayedCall(index * 0.13, () => {
          badge.measure();
          badge.fall();
          badge.draw();
          waiting.delete(index);
          places[index].dataset.live = '';
        });
      });
    },
    stop() {
      gsap.ticker.remove(tick);
      control.abort();
      resize.disconnect();
      places.forEach((place) => delete place.dataset.live);
    },
  };
}
