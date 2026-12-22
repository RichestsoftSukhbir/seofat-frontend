'use client';

import { type CSSProperties, type InputHTMLAttributes, useEffect, useRef, useState } from 'react';

type Letter = { id: number; sign: string; wait: number };

/** The line reaches its full thickness after this many letters. */
const FULL = 16;

/**
 * A text field where every new letter jumps in, and the line below gets fatter the more you write.
 * The real input stays on top with see-through text, so the cursor, selecting, autofill and screen readers work as usual.
 */
export function TypedInput({ className = '', ...input }: InputHTMLAttributes<HTMLInputElement>) {
  const field = useRef<HTMLInputElement>(null);
  const copy = useRef<HTMLSpanElement>(null);
  const nextId = useRef(0);
  // null until the page is interactive: before that the input shows its own text.
  const [letters, setLetters] = useState<Letter[] | null>(null);

  /** Keeps the letters that were there before and after the change, so only the new ones move. */
  const update = () => {
    const text = [...field.current!.value];
    setLetters((old) => {
      const before = old ?? [];
      let start = 0;
      while (start < text.length && start < before.length && before[start].sign === text[start]) start++;
      let end = 0;
      while (end < text.length - start && end < before.length - start && before[before.length - 1 - end].sign === text[text.length - 1 - end]) end++;
      const added = text.slice(start, text.length - end).map((sign, index) => ({ id: nextId.current++, sign, wait: Math.min(index, 24) * 18 }));
      return [...before.slice(0, start), ...added, ...before.slice(before.length - end)];
    });
  };
  const follow = () => {
    if (copy.current && field.current) copy.current.style.translate = `${-field.current.scrollLeft}px 0`;
  };

  useEffect(update, []);
  useEffect(follow, [letters]);

  const fat = letters?.length ? Math.min(1, 0.3 + (letters.length / FULL) * 0.7) : 0;

  return (
    <div className="relative [font-kerning:none] [font-variant-ligatures:none]">
      <input
        ref={field}
        onInput={update}
        onScroll={follow}
        onSelect={follow}
        className={`peer caret-lime ${letters ? 'text-transparent autofill:[-webkit-text-fill-color:transparent] autofill:[transition:background-color_99999s]' : 'text-white'} ${className}`}
        {...input}
      />
      <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center overflow-hidden">
        <span ref={copy} className="text-lead whitespace-pre text-white">
          {letters?.map(({ id, sign, wait }) => (
            <span key={id} className="typed-letter" style={{ animationDelay: `${wait}ms` }}>
              {sign}
            </span>
          ))}
        </span>
      </span>
      <span
        aria-hidden
        style={{ '--fat': fat } as CSSProperties}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 origin-bottom scale-y-(--fat) rounded-full bg-lime transition-transform duration-300 ease-out peer-focus:scale-y-[max(var(--fat),0.35)] motion-reduce:transition-none"
      />
    </div>
  );
}
