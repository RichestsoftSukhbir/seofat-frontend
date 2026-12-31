import type { Clean } from '@/site/clean/types';
import type { Question } from '@/site/content/faq';
import type { IndustriesContent } from '@/site/content/industries';
import type { JourneyContent } from '@/site/content/journey';
import type { ServicesContent } from '@/site/content/services';
import type { Compare } from './parts/sample-leads';

/** Words between *stars* in a title are lime. Texts can hold links: [words](/address/). */
export type Item = { title: string; text: string };
export type Action = { label: string; href: string };
export type Plan = { name: string; for?: string; label?: string; image?: string; points: string[]; action: Action };

/** A tab of the dashboard. */
type View = { name: string; by: Compare };

/**
 * The sections a lead generation page can use, in any order. The story of these pages: out of a crowd of strangers, one person comes to your door.
 * Every page has its own world. Use only words of the page itself: no invented numbers. Only the dashboard has some, marked as sample data (parts/sample-leads.ts).
 */
export type Section =
  | Clean
  /** Three numbers on the peaks of a heartbeat. */
  | { type: 'pulse'; items: { value: string; label: string }[] }
  /**
   * The lead dashboard with charts. It runs by itself: weeks go by and every lead goes through `stages`; then its tabs compare the leads.
   * `rows`: six leads, what they are about and where they came from. `views`: the tabs and what each one compares.
   */
  | { type: 'board'; first: Item; second?: Item & { points?: string[] }; rows: [name: string, source: string][]; stages: [string, string, string]; columns: [string, string, string, string]; views: [View, View, View]; action?: Action }
  /** Logos. `dark` for white logos, `light` for colored ones. */
  | { type: 'logos'; tone: 'dark' | 'light'; title: string; text?: string; logos: { name: string; image: string }[] }
  /** Two kinds of customers as two photos. The one that is told about gets wide, the other one thin. */
  | { type: 'sides'; title: string; text?: string; /** `short`: name on the narrow panel. */ items: (Item & { image: string; short?: string })[]; end?: string; action?: Action }
  /** The steps of a process as x-ray films that are pushed onto a light box. 4 to 6. */
  | { type: 'films'; title: string; text: string; items: (Item & { image: string })[] }
  /** Rules and privacy: panes of frosted glass in front of a photo. 4. */
  | { type: 'glass'; title: string; text: string; image: string; items: Item[] }
  /** Three packages. Their pictures show little, half and full. `capsules`: capsules fly around them. `object`: a cut-out thing instead of pictures; one, a few, many of it. */
  | { type: 'plans'; title: string; text?: string; plans: Plan[]; capsules?: boolean; object?: string }
  /** Reasons, seen through a microscope: the round picture changes with the reason. 3 to 6. */
  | { type: 'scope'; title: string; text: string; items: (Item & { image: string })[]; action?: Action }
  /** Lead scoring: an example lead collects the points of its signals (5, 100 together), the card gets warmer. `names`: cold, warm and hot. */
  | { type: 'score'; title: string; text: string; items: Item[]; card: string; signals: [name: string, points: number][]; names: [string, string, string] }
  /** A table: us and two other ways. Every row: the topic, then one answer for each way. */
  | { type: 'compare'; title: string; text: string; ways: [string, string, string]; rows: [topic: string, us: string, second: string, third: string][] }
  /** Benefits: a photo with a magnet, which pulls the cards into place. Dark words on `color`, the wall of the photo. 5 cards. */
  | { type: 'pull'; title: string; text: string; image: string; color: string; items: Item[]; action?: Action }
  /** Cards that show what you do not get (`not`, two short words), then turn around. Upright photos, the subject at the top; `color`: their wall. 3. */
  | { type: 'turns'; title: string; items: (Item & { not: string; image: string; color: string })[] }
  /** Sections of the homepage with other content. */
  | ({ type: 'services' } & ServicesContent)
  | ({ type: 'journey' } & JourneyContent)
  | ({ type: 'industries' } & IndustriesContent)
  | { type: 'faq'; title: string; questions: Question[] }
  /** The contact form. */
  | { type: 'contact'; title: string; texts: string[]; button?: string };

export type LeadsContent = { sections: Section[] };
/** Content of one kind of section. */
export type Of<T extends Section['type']> = Omit<Extract<Section, { type: T }>, 'type'>;
