import type { Review } from '@/site/ui/ReviewFan';

export type Action = { label: string; href: string };
type Item = { title: string; text: string };

export type HeroMotionName = 'secret' | 'flip' | 'tiles' | 'bands' | 'rise' | 'wind' | 'cut' | 'lid' | 'print' | 'censor' | 'handset' | 'spots' | 'posters' | 'focus' | 'page' | 'blinds' | 'doors' | 'columns';

/** The shape from which the picture of an `opening` opens. Every page has its own; it belongs to the picture. */
export type OpeningShape = 'circle' | 'door' | 'phone' | 'tape' | 'binoculars' | 'fan';

/**
 * The clean sections. Every category can use them. The rule: one clever picture per section that tells the message without words, on one color, and calm text beside it.
 * Pictures: "Scenes" in scripts/made-photos.txt. `color`: the color at the edge of the picture, so that both flow into each other.
 * Words between *stars* in a title are lime. Texts can hold links: [words](/address/).
 */
export type Clean =
  /** First screen: a big headline (`title`, lime), the words before and after it (`before`, `more`, white) and one photo over the whole screen. `motion`: what happens while scrolling (heroes/, one file each). The hero is never held and the words stay; only the photo itself moves, nothing is drawn. No two pages share a motion. */
  | { type: 'hero'; before?: string[]; title: string[]; more: string[]; image: string; color: string; motion: HeroMotionName; action: Action; middle?: number }
  /** What the page is about: a title and texts that light up while they are read. */
  | { type: 'statement'; title: string; texts: string[]; points?: string[]; color: string; action?: Action }
  /** One half is a picture that stays, the other half calm white cards. `parts`: a card with several short texts under a label. */
  | { type: 'split'; title: string; text?: string; image: string; color: string; flip?: boolean; /** Height of the picture that shows, 0 (top) to 100. */ high?: number; items: { title: string; text?: string; parts?: [label: string, text: string][] }[]; texts?: string[]; action?: Action }
  /** A headline as wide as the screen, with a cut-out figure in front of it. */
  | { type: 'giant'; title: string[]; texts: string[]; points?: string[]; image: string; action?: Action }
  /** Case studies: names on the left, the photo in the middle, the result on the right. */
  | { type: 'cases'; title: string; text: string; items: (Item & { value: string; label: string; image: string; logo?: string })[] }
  /** A list of big names; the photo behind it changes with the name. Up to 8. */
  | { type: 'names'; title: string; text: string; items: { name: string; text?: string; image: string }[]; end?: string; action?: Action }
  /** One picture in the middle and the points on both sides. The picture has the background color of the page (#151923). Best with 6 or 8. */
  | { type: 'around'; title: string; text: string; image: string; items: Item[]; end?: string; action?: Action }
  /** Photo cards that tumble up into a grid. Best with 4 or 8. */
  | { type: 'cards'; title: string; text: string; items: (Item & { image: string })[] }
  /** 5 or 6 reasons or steps on the empty wall of one picture, which opens from a small `shape` over the whole screen. `color`: the wall in the picture. `base`: the section before it opens. `light`: dark words. An item can be one sentence. */
  | { type: 'opening'; shape: OpeningShape; image: string; color: string; base: string; accent: string; light?: boolean; title: string; text?: string; items: (string | Item)[]; end?: string; action?: Action }
  /** What clients say, as a fan of cards. 5 or more look best. Only their own words. */
  | { type: 'voices'; title?: string; text?: string; items: Review[] }
  /** The steps of a process beside one picture. 4 to 7. */
  | { type: 'steps'; title: string; text?: string; image: string; items: Item[]; end?: string }
  /** A row of big rolling numbers. Up to 5. */
  | { type: 'counters'; title?: string; text?: string; items: { value: string; label: string }[] }
  /** Two prices and one object on a color. The photo has a white background. */
  | { type: 'cost'; title: string; from: string; to: string; unit: string; texts: string[]; image: string; action: Action }
  /** Call to action: a wide room in one color, the subject on the right, the words on the empty wall. `dark`: white words. */
  | { type: 'scene'; title: string; texts: string[]; image: string; color: string; dark?: boolean; action: Action };

export type CleanOf<T extends Clean['type']> = Omit<Extract<Clean, { type: T }>, 'type'>;
