import type { Question } from '@/site/content/faq';

/** Words between *stars* in a title are lime. Texts can hold links: [words](/address/). */
export type Item = { title: string; text: string };
type Action = { label: string; href: string };

/**
 * The sections a casino page can use, in any order. A page lists only the ones its content needs.
 * To make two pages feel different: another opening, another order, and another section for the same kind of content
 * (a list of points can be `felt`, `dealer`, `wheel`, `trail` or `stacks`).
 */
export type Section =
  /** Opening. Chips fall from the air, stack up as ten search results, and the lime one climbs them. */
  | { type: 'ten-seats'; title: string[]; texts: string[]; action: Action }
  /** Opening. Three photo cards in a fan that are laid out over the whole screen. Three cards. */
  | { type: 'three-tables'; title: string[]; texts: string[]; action: Action; cards: { name: string; image: string }[] }
  /** Long printed slips in a row that runs sideways. */
  | { type: 'slips'; title: string; text?: string; items: Item[] }
  /** The whole headline in the middle, with small photos between the words, and one text at a time below. */
  | { type: 'lead'; title: string; texts: string[]; photos: string[] }
  /** Points on a betting table. A chip moves from field to field. Best with 6. */
  | { type: 'felt'; title: string; text?: string; items: Item[] }
  /** Cards with the SEOFAT back, dealt from a deck; each turns around to one point. Best with 5. */
  | { type: 'dealer'; title?: string; lead?: string; text: string; items: Item[] }
  /** A roulette wheel that lands on each service. Needs 6. */
  | { type: 'wheel'; title: string; text: string; items: Item[]; action?: Action & { text: string } }
  /** One project: a screenshot of its website, story and big rolling numbers. */
  | { type: 'proof'; title: string; name: string; text: string; note: string; numbers: { value: string; label: string }[]; action: Action; image: { src: string; alt: string; width: number; height: number } }
  /** Rules beside a big neon 18+. */
  | { type: 'house-rules'; title: string; text: string; items?: Item[]; points?: string[]; end?: string }
  /** One line per point, each on a taller stack of chips, and a card about the time it takes. */
  | { type: 'stacks'; title: string; text?: string; points: string[]; time?: { title: string; text: string; action: Action } }
  /** Call to action with a person: a dealer who throws the cards S, E, O, or a player who flips the chip. */
  | { type: 'banner'; title: string; text?: string; action: Action; look: 'cards' | 'chip' }
  /** Photo cards dealt from a pile into a checkerboard. Best with 3 or 6. Photos: made red with scripts/casino-red.mjs. */
  | { type: 'dealt'; title: string; text: string; listTitle: string; items: (Item & { points: string[]; image: string })[] }
  /** Rows with a chip that rolls in. */
  | { type: 'trail'; title: string; text: string; items: Item[] }
  /** Cards that turn around and spell a word. */
  | { type: 'word'; title: string; texts: string[]; cards: { letter: string; name: string }[]; next?: { title: string; text: string; action: Action } }
  /** Four big playing cards that land on top of each other, one per suit. */
  | { type: 'suits'; title: string; text: string; items: { title: string; points: string[] }[] }
  /** A big die that rolls to the number of each point. Up to 6. */
  | { type: 'die'; title: string; text: string; items: Item[] }
  | { type: 'faq'; title: string; questions: Question[] }
  /** The contact form. */
  | { type: 'contact'; title: string; texts: string[]; button: string };

export type CasinoContent = { sections: Section[] };
/** Content of one kind of section. */
export type Of<T extends Section['type']> = Omit<Extract<Section, { type: T }>, 'type'>;
