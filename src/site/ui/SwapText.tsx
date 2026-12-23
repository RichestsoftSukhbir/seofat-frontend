import { type CSSProperties, Fragment, type RefObject, useLayoutEffect } from 'react';

type Props = {
  text: string;
  /** letter: one after the other. line: all words of a line together. */
  by: 'letter' | 'line';
  /** Seconds before the first one moves. */
  start?: number;
};

/** Text in pieces that rise out of their own line. useSwap on an element around it says when (.swap in styles.css). */
export function SwapText({ text, by, start = 0 }: Props) {
  const style = { '--start': `${start}s`, '--gap': by === 'letter' ? '28ms' : '90ms' } as CSSProperties;
  if (by === 'line')
    return (
      <span data-lines style={style}>
        {text.split(' ').map((word, index) => (
          <Fragment key={index}>
            <span className="swap">
              <span>{word}</span>
            </span>{' '}
          </Fragment>
        ))}
      </span>
    );

  let count = 0;
  return (
    <span style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(' ').map((word, index) => (
          <Fragment key={index}>
            <span className="swap">
              {[...word].map((letter, place) => (
                <span key={place} style={{ '--n': count++ } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </span>
  );
}

export type SwapState = 'wait' | 'in' | 'out';

/** Moves all SwapTexts inside the element: in from below, or out at the top. The element starts with data-swap="wait". */
export function useSwap(root: RefObject<HTMLElement | null>, state: SwapState) {
  useLayoutEffect(() => {
    const element = root.current!;
    if (state !== 'in') {
      element.dataset.swap = state;
      return;
    }
    // Back to below the line first. Reading the positions also makes the browser notice that, so the way up is animated.
    element.dataset.swap = 'wait';
    element.querySelectorAll('[data-lines]').forEach((lines) => {
      const words = [...lines.children] as HTMLElement[];
      const tops = words.map((word) => word.offsetTop);
      let line = 0;
      words.forEach((word, index) => {
        if (index && tops[index] > tops[index - 1] + 4) line++;
        word.style.setProperty('--n', String(line));
      });
    });
    void element.offsetWidth;
    element.dataset.swap = 'in';
  }, [root, state]);
}
