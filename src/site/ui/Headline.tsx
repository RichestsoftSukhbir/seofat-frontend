import { type CSSProperties, Fragment, type Ref } from 'react';

const sizes = { giant: 'text-giant', mega: 'text-mega', hero: 'text-hero', title: 'text-title', heading: 'text-heading' };

export type HeadlineProps = {
  /** One entry per line. Words between *stars* get the accent color. */
  lines: string[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  size?: keyof typeof sizes;
  /** Text color class for the starred words. */
  accent?: string;
  className?: string;
};

/** Splits text into words (which never break) and letters. `from` keeps counting over several parts of a line. */
function splitLetters(text: string, from: number) {
  let index = from;
  return text.split(/(\s+)/).map((word, position) =>
    word.trim() ? (
      <span key={position} className="letters-word">
        {[...word].map((letter, place) => (
          <span key={place} style={{ '--i': index++ } as CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
    ) : (
      word && ' '
    ),
  );
}

/** The big headline of the new design: Anton, capitals, tight lines. Use RevealHeadline to let the letters come in. */
export function Headline({
  lines,
  as: Tag = 'h2',
  size = 'title',
  accent = 'text-lime',
  className = '',
  letters = false,
  ref,
}: HeadlineProps & { letters?: boolean; ref?: Ref<HTMLHeadingElement> }) {
  let count = 0;
  const show = (text: string) => {
    if (!letters) return text;
    const from = count;
    count += text.replace(/\s/g, '').length;
    return splitLetters(text, from);
  };
  const content = lines.map((line) => (
    <span key={line} className="block">
      {line.split('*').map((part, i) => (i % 2 ? <span key={i} className={accent}>{show(part)}</span> : <Fragment key={i}>{show(part)}</Fragment>))}{' '}
    </span>
  ));

  return (
    <Tag ref={ref} aria-label={letters ? lines.join(' ').replaceAll('*', '') : undefined} className={`font-display uppercase ${sizes[size]} ${letters ? 'letters' : ''} ${className}`}>
      {letters ? (
        <span aria-hidden>{content}</span>
      ) : (
        content
      )}
    </Tag>
  );
}
