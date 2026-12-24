import { gsap } from 'gsap';
import { Rich } from '@/site/ui/Rich';

/** Text that is filled with light word by word. Move it with `lightUp`. On dark backgrounds only. */
export function LitText({ text }: { text: string }) {
  return (
    <span data-lit className="bg-[linear-gradient(#fff,#fff),linear-gradient(rgb(255_255_255/0.28),rgb(255_255_255/0.28))] bg-clip-text bg-no-repeat text-transparent">
      <Rich text={text} />
    </span>
  );
}

/** Lights up the text inside `element` while it passes the middle of the screen. */
export const lightUp = (element: HTMLElement, scrollTrigger: ScrollTrigger.Vars = { trigger: element, start: 'top 82%', end: 'bottom 52%', scrub: 0.4 }) =>
  gsap.fromTo(element.querySelector('[data-lit]'), { backgroundSize: '0% 100%, 100% 100%' }, { backgroundSize: '100% 100%, 100% 100%', ease: 'none', scrollTrigger });
