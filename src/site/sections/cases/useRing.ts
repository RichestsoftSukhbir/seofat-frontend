import { gsap } from 'gsap';
import { type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';

/**
 * Turns the ring: by itself while it is on screen, by dragging, or to a chosen card.
 * place() tells how far it is, counted in cards; the 3D scene asks for it in every frame.
 */
export function useRing(count: number) {
  const stage = useRef<HTMLDivElement>(null);
  const state = useRef({ turn: 0, dragged: false, hold: false });
  const [front, setFront] = useState(0);
  const [seen, setSeen] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [playing, setPlaying] = useState(true);

  const turnTo = useCallback(
    (turn: number, duration = 1.1) => {
      setFront(gsap.utils.wrap(0, count, Math.round(turn)));
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) duration = 0;
      gsap.to(state.current, { turn, duration, ease: 'power3.out', overwrite: true });
    },
    [count],
  );

  /** The short way round to a card. */
  const show = useCallback((index: number) => turnTo(Math.round(state.current.turn + gsap.utils.wrap(-count / 2, count / 2, index - state.current.turn))), [count, turnTo]);
  const step = useCallback((by: number) => turnTo(Math.round(state.current.turn) + by), [turnTo]);

  useEffect(() => {
    const now = state.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(stage.current!);
    return () => {
      observer.disconnect();
      gsap.killTweensOf(now);
    };
  }, []);

  // The first time it is seen, the ring swings in from three cards away.
  useEffect(() => {
    if (!seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    state.current.turn = -3;
    turnTo(0, 2);
  }, [seen, turnTo]);

  useEffect(() => {
    if (!playing || !onScreen) return;
    const timer = setInterval(() => !state.current.hold && !document.hidden && step(1), 6500);
    return () => clearInterval(timer);
  }, [playing, onScreen, step]);

  const drag = (event: PointerEvent<HTMLElement>) => {
    if (event.button) return;
    const now = state.current;
    const [startX, startTurn] = [event.clientX, now.turn];
    const perCard = Math.min(stage.current!.offsetWidth * 0.4, 300);
    let speed = 0;
    now.dragged = false;
    const move = (next: globalThis.PointerEvent) => {
      if (next.pointerId !== event.pointerId) return;
      const way = next.clientX - startX;
      if (!now.dragged && Math.abs(way) < 6) return;
      if (!now.dragged) {
        now.dragged = true;
        setPlaying(false);
        gsap.killTweensOf(now);
      }
      const turn = startTurn - way / perCard;
      speed = 0.7 * speed + 0.3 * (turn - now.turn);
      now.turn = turn;
      setFront(gsap.utils.wrap(0, count, Math.round(turn)));
    };
    const end = (last: globalThis.PointerEvent) => {
      if (last.pointerId !== event.pointerId) return;
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', end);
      removeEventListener('pointercancel', end);
      if (now.dragged) turnTo(Math.round(now.turn + gsap.utils.clamp(-2, 2, speed * 8)), 0.9);
      // Letting go also counts as a click on the card below. Only that one is ignored.
      setTimeout(() => (now.dragged = false), 50);
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
  };

  /** For buttons and cards: whoever chooses something wants to read it, so the ring stops turning by itself. */
  const choose = <Event>(act: (event: Event) => void) => (event: Event) => {
    if (state.current.dragged) return;
    setPlaying(false);
    act(event);
  };
  const place = useCallback(() => state.current.turn, []);
  const hold = (on: boolean) => () => void (state.current.hold = on);

  return { stage, front, playing, setPlaying, show, step, drag, choose, hold, place };
}
