import { gsap } from 'gsap';
import { stand, wrap } from './sides';

/** Seconds a card stands still to be read, and seconds until the next one is there. */
const [REST, GO] = [3.6, 1.3];

/** 0 to 1 for one industry: rests, then goes. Standing really still while it rests costs the phone nothing. */
const travel = (seconds: number) => {
  const go = gsap.utils.clamp(0, 1, (seconds - REST) / GO);
  return go * go * go * (go * (go * 6 - 15) + 10);
};

export type Roll = { hold: (on: boolean) => void; choose: (index: number) => void; stop: () => void };

/**
 * Phones and tablets: the cards pass from left to right without end, and the cube turns to the next photo with every card.
 * A swipe moves both by hand. Only runs while it is on screen.
 */
export function createRoll(root: HTMLElement, onMove: (place: number) => void, onChange: (index: number) => void): Roll {
  const stage = root.querySelector<HTMLElement>('[data-track]')!;
  const cards = gsap.utils.toArray<HTMLElement>('[data-industry]', root);
  const [lean, turnX, turnY] = ['[data-lean]', '[data-turn-x]', '[data-turn-y]'].map((name) => root.querySelector(name)!);

  let base = 0;
  let time = 0;
  /** Card in the middle, counted without end. 2.5: halfway from the third to the fourth. */
  const at = { place: 0 };
  let drag: { id: number; x: number; from: number; last: number; speed: number } | null = null;
  let settle: gsap.core.Tween | undefined;
  let held = false;
  let front = 0;

  const show = () => {
    const { place } = at;
    cards.forEach((card, index) => {
      const away = wrap(place - index + cards.length / 2, cards.length) - cards.length / 2;
      const seen = Math.abs(away) < 1;
      if (seen) card.style.transform = `translate3d(${away * 100}%, 0, 0)`;
      card.style.visibility = seen ? 'visible' : 'hidden';
    });
    onMove(place);
    const { rotationX, rotationY } = stand(place);
    gsap.set(turnX, { rotationX });
    gsap.set(turnY, { rotationY });
    const now = wrap(Math.round(place), cards.length);
    if (now !== front) onChange((front = now));
  };

  const tick = (_: number, delta: number) => {
    if (held || drag || settle?.isActive()) return;
    time += Math.min(delta, 50) / 1000;
    if (time < REST) return;
    at.place = base + travel(time);
    if (time >= REST + GO) {
      time = 0;
      base += 1;
      at.place = base;
    }
    show();
  };

  const settleOn = (place: number) => {
    base = place;
    time = 0;
    settle?.kill();
    settle = gsap.to(at, { place, duration: 0.8, ease: 'power3.out', onUpdate: show });
  };

  const down = (event: PointerEvent) => {
    if (!event.isPrimary || !(event.target as Element).closest('[data-swipe]')) return;
    settle?.kill();
    drag = { id: event.pointerId, x: event.clientX, from: at.place, last: event.clientX, speed: 0 };
  };
  const move = (event: PointerEvent) => {
    if (event.pointerId !== drag?.id) return;
    drag.speed = event.clientX - drag.last;
    drag.last = event.clientX;
    if (Math.abs(event.clientX - drag.x) > 8 && !stage.hasPointerCapture(drag.id)) stage.setPointerCapture(drag.id);
    at.place = drag.from + gsap.utils.clamp(-1, 1, (event.clientX - drag.x) / innerWidth);
    show();
  };
  const up = (event: PointerEvent) => {
    if (event.pointerId !== drag?.id) return;
    const { from, speed } = drag;
    drag = null;
    const start = Math.round(from);
    const way = Math.abs(speed) > 4 ? Math.sign(speed) : 0;
    settleOn(way && Math.abs(at.place - from) > 0.03 ? start + way : Math.round(at.place));
  };
  /** Keyboard: a card that gets the focus comes to the middle. */
  const focus = (event: FocusEvent) => {
    const index = cards.findIndex((card) => card.contains(event.target as Node));
    if (index < 0 || !(event.target as Element).matches(':focus-visible')) return;
    root.scrollLeft = 0;
    settleOn(at.place - (wrap(at.place - index + cards.length / 2, cards.length) - cards.length / 2));
  };

  // Seen from above and a little from the side, so it is always a cube and never a flat photo.
  gsap.set(lean, { rotationX: -20, rotationY: 24 });
  show();
  const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)));
  observer.observe(stage);
  stage.addEventListener('pointerdown', down);
  stage.addEventListener('pointermove', move);
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);
  stage.addEventListener('focusin', focus);

  return {
    hold: (on) => void (held = on),
    choose: (index) => settleOn(Math.round(at.place) - Math.round(wrap(Math.round(at.place) - index + cards.length / 2, cards.length) - cards.length / 2)),
    stop: () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      settle?.kill();
      stage.removeEventListener('pointerdown', down);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerup', up);
      stage.removeEventListener('pointercancel', up);
      stage.removeEventListener('focusin', focus);
      cards.forEach((card) => card.removeAttribute('style'));
      gsap.set([lean, turnX, turnY], { clearProps: 'transform' });
    },
  };
}
