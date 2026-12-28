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
  /**
   * Opening. A photo with an effect that changes with the scroll: `rain` on a window, a `harbour` at night, a censored `mosaic`, a `torch` in a dark shop,
   * a camera that finds its `focus`, a `stage` with lights, `sand` in the wind, `smoke` that clears, the `glitter` of a mirror ball. `layers` (a website in its parts) and `apps` (a wall of app tiles) have their own pictures.
   * `middle`: the part of the photo that must stay visible on phones, 0 to 1 from the top left.
   */
  | { type: 'opening'; scene: 'rain' | 'harbour' | 'mosaic' | 'torch' | 'focus' | 'stage' | 'sand' | 'smoke' | 'glitter' | 'layers' | 'apps'; title: string[]; texts: string[]; points?: string[]; action: Action; image?: string; middle?: [number, number] }
  /** A wide photo that fades into the night, the headline on it, then texts that light up. Points can be "Name: what it means". */
  | { type: 'story'; title: string; texts: string[]; image: string; points?: string[]; end?: string; action?: Action }
  /** Services with a photo that fills the screen. `shop`: opens in a circle. `trip`: slides in. `camera`: seen through a camera. `browser`: in a browser window with tabs. Up to 6. */
  | { type: 'rooms'; look: 'shop' | 'trip' | 'camera' | 'browser'; title: string; text?: string; items: { title: string; text?: string; label?: string; points?: string[]; end?: string; image: string }[] }
  /** Printed photos thrown on a pile, one for each point. 4 to 6. */
  | { type: 'prints'; title: string; text?: string; items: (Item & { image: string })[] }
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
  /** A row of big rolling numbers. Up to 5. */
  | { type: 'counters'; title?: string; text?: string; items: { value: string; label: string }[] }
  /** A contract. Black bars hide its words and slide away; the points are stamped below. */
  | { type: 'paper'; title: string; texts: string[]; points?: string[]; action?: Action }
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
  /** Call to action. `lady`: the silhouette with the pearls. `silk`: lime silk. `laces`: two halves that are laced together. `thing`: one object on a color; `image` is a photo of it on white. */
  | { type: 'banner'; look: 'lady' | 'silk' | 'laces' | 'thing'; tone?: 'rose' | 'lime' | 'blush'; image?: string; title: string; texts: string[]; action: Action }
  /** Names on club wristbands that cross the screen. Up to 8. */
  | { type: 'bands'; title: string; text: string | string[]; names: string[]; end?: string; action?: Action }
  /** Blinds: every slat turns to one point. Best with 8. */
  | { type: 'blinds'; title: string; text?: string; items: Item[]; action?: Action }
  /** Many links beside the earth at night, which turns to the place of each link (latitude, longitude). */
  | { type: 'globe'; title: string; text: string; links: [label: string, href: string, place?: [number, number]][] }
  | { type: 'faq'; title: string; questions: Question[] }
  /** The contact form. */
  | { type: 'contact'; title: string; texts: string[]; button: string };

export type AdultContent = { sections: Section[] };
/** Content of one kind of section. */
export type Of<T extends Section['type']> = Omit<Extract<Section, { type: T }>, 'type'>;
