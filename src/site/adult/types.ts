import type { Question } from '@/site/content/faq';

/** Words between *stars* in a title are pink or lime. Texts can hold links: [words](/address/). */
export type Item = { title: string; text: string };
type Action = { label: string; href: string };

/**
 * The sections an adult page can use, in any order. The story of these pages: from hidden to seen.
 * Nothing explicit and nobody who can be recognized, in pictures as well as in words.
 */
export type Section =
  /** Opening. Moving silk with a keyhole; the scroll goes through the keyhole into the bright room behind it (`inside`). */
  | { type: 'keyhole'; title: string[]; texts: string[]; action: Action; inside: { title: string; text: string; points: string[]; texts: string[] } }
  /** A row of big rolling numbers. Up to 5. */
  | { type: 'counters'; items: { value: string; label: string }[] }
  /** A contract. Black bars hide its words and slide away; the points are stamped below. */
  | { type: 'paper'; title: string; texts: string[]; points: string[]; action: Action }
  /** Projects on a rotating billboard: photo (4:3), logo, story, and `value` and `label` for the one number that counts. Best with 6. */
  | { type: 'billboard'; title: string; text: string; items: (Item & { value: string; label: string; image: string; logo: string })[] }
  /** The dial of a safe turns to each number: a problem, then the way out. Up to 10. */
  | { type: 'dial'; title: string; text: string; labels: [string, string]; items: { title: string; problem: string; help: string }[] }
  /** Lipsticks that turn up one after the other, like the bars of a chart. Up to 8. */
  | { type: 'lipsticks'; title: string; texts: string[]; items: Item[] }
  /** A big price tag that swings. */
  | { type: 'price'; title: string; from: string; to: string; unit: string; texts: string[]; action: Action }
  /** Tall photo cards on a curved wall that the scroll turns. 6 to 9. Photos: scripts/adult-night.mjs. */
  | { type: 'wall'; title: string; text: string; items: (Item & { image: string })[] }
  /** Call to action. `lady`: the silhouette with the pearls. `silk`: lime silk. `laces`: two halves that are laced together. */
  | { type: 'banner'; look: 'lady' | 'silk' | 'laces'; title: string; texts: string[]; action: Action }
  /** Names on club wristbands that cross the screen. Up to 8. */
  | { type: 'bands'; title: string; text: string; names: string[]; action: Action }
  /** Blinds: every slat turns to one point. Best with 8. */
  | { type: 'blinds'; title: string; text: string; items: Item[] }
  /** Many links beside the earth at night, which turns to the place of each link (latitude, longitude). */
  | { type: 'globe'; title: string; text: string; links: [label: string, href: string, place?: [number, number]][] }
  | { type: 'faq'; title: string; questions: Question[] }
  /** The contact form. */
  | { type: 'contact'; title: string; texts: string[]; button: string };

export type AdultContent = { sections: Section[] };
/** Content of one kind of section. */
export type Of<T extends Section['type']> = Omit<Extract<Section, { type: T }>, 'type'>;
