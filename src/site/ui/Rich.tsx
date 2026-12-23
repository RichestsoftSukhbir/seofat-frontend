import { Fragment } from 'react';

/** Text with links in it, written as [words](/address/). */
export function Rich({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? (
      <a key={index} href={link[2]} className="font-semibold underline decoration-lime decoration-2 underline-offset-4 hover:text-lime">
        {link[1]}
      </a>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    );
  });
}
