import type { Clean } from '@/site/clean/types';
import type { Question } from '@/site/content/faq';

/** Words between *stars* in a title are pink or lime. Texts can hold links: [words](/address/). */
export type Item = { title: string; text: string };
type Action = { label: string; href: string };

/**
 * The sections an adult page can use, in any order. The story of these pages: from hidden to seen.
 * Nothing explicit and nobody who can be recognized, in pictures as well as in words.
 */
export type Section =
  | Clean
  /** A wide photo that fades into the night, the headline on it, then texts that light up. Points can be "Name: what it means". */
  | { type: 'story'; title: string; texts: string[]; image: string; points?: string[]; end?: string; action?: Action }
  /** Services with a photo that fills the screen. `shop`: opens in a circle. `trip`: slides in. `camera`: seen through a camera. `browser`: in a browser window with tabs. Up to 6. */
  | { type: 'rooms'; look: 'shop' | 'trip' | 'camera' | 'browser'; title: string; text?: string; items: { title: string; text?: string; label?: string; points?: string[]; end?: string; image: string }[] }
  /** Problems that are crossed out with lipstick, then the answers. Short lines. */
  | { type: 'rewrite'; title: string; text: string; problems: { title: string; items: string[] }; answers: { title: string; items: string[] } }
  /** The steps of a process as pearls of a necklace. 5 or 6. A step can be one sentence. */
  | { type: 'pearls'; satin?: boolean; title: string; text?: string; items: (string | Item)[]; end?: string; action?: Action }
  /** Wide photo cards that stop on top of each other until their names form a list. 4 to 6. */
  | { type: 'stack'; title: string; text?: string; items: { title: string; text?: string; points?: string[]; image: string }[]; end?: string; action?: Action }
  /** What clients say, one voice at a time. */
  | { type: 'quotes'; title: string; image: string; items: { quote: string; name: string; role: string }[] }
  /** A list under black light; every line that the lamp has passed gets a tick. Points can be "Name: what it means". */
  | { type: 'checks'; title: string; texts?: string[]; label?: string; points: string[]; end?: string; action?: Action }
  /** A big phone with one screen for each service. For many short texts. */
  | { type: 'phone'; title: string; text: string; items: (Item & { image: string })[] }
  /** A film as wide as the screen, one frame for each point. Without a title it goes on with the points of the section before it. */
  | { type: 'reel'; title?: string; text?: string; items: (Item & { image: string })[] }
  /** Long texts to read. A string is a paragraph, a list of strings a list. */
  | { type: 'chapters'; title: string; texts?: string[]; items: { title: string; blocks: (string | string[])[] }[]; end?: { title: string; texts: string[] } }
  /** A contract. Black bars hide its words and slide away; the points are stamped below. */
  | { type: 'paper'; title: string; texts: string[]; points?: string[]; action?: Action }
  /** Tall photo cards on a curved wall that the scroll turns. 6 to 9. Photos: scripts/adult-night.mjs. */
  | { type: 'wall'; title: string; text: string; items: (Item & { image: string })[] }
  /** Many links beside the earth at night, which turns to the place of each link (latitude, longitude). */
  | { type: 'globe'; title: string; text: string; links: [label: string, href: string, place?: [number, number]][] }
  | { type: 'faq'; title: string; questions: Question[] }
  /** The contact form. */
  | { type: 'contact'; title: string; texts: string[]; button: string };

export type AdultContent = { sections: Section[] };
/** Content of one kind of section. */
export type Of<T extends Section['type']> = Omit<Extract<Section, { type: T }>, 'type'>;
