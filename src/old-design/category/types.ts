import type { LucideIcon } from 'lucide-react';

/** Headline lines. Words between *stars* are set fat, the rest thin. Keep a line under about 22 characters. */
export type Lines = string[];

export type Item = { title: string; text: string };

/**
 * The sections a category page can use. A page lists the ones its content needs, in any order;
 * the design of each section is shared by every page.
 */
export type Section =
  /** Definition or main point in large type, with supporting facts. */
  | { type: 'statement'; title: Lines; lead: string; text: string; points?: string[] }
  /** The usual way against our way, row by row. */
  | {
      type: 'versus';
      title: Lines;
      text: string;
      before: string;
      after: string;
      rows: { label: string; before: string; after: string }[];
    }
  /** Services dealt onto the page like cards. Best with 6. */
  | { type: 'deal'; title: Lines; text: string; cards: (Item & { icon: LucideIcon })[] }
  /** A process whose steps spell a word. */
  | { type: 'word'; title: Lines; text: string; steps: (Item & { letter: string; lead: string; points: string[] })[] }
  /** Full-width panels that stack on top of each other. Best with 3 or 4. */
  | { type: 'panels'; title: Lines; text: string; panels: { title: string; points: string[] }[] }
  /** Principles: a short promise and the detail behind it. */
  | { type: 'rules'; title: Lines; text: string; rules: Item[] }
  /** Honest timeline and outcomes. */
  | { type: 'expect'; title: Lines; text: string; timeline: { when: string; what: string }[]; outcomes: string[] }
  /** Rows that open on click. */
  | {
      type: 'channels';
      title: Lines;
      text: string;
      channels: (Item & { points: string[]; link?: { label: string; href: string } })[];
    }
  /** Plain two-column list. */
  | { type: 'ledger'; title: Lines; text: string; items: Item[]; dark?: boolean }
  /** Banner with a picture that breaks out of the top edge. */
  | { type: 'cta'; title: string; text: string; button: string; image: 'stack' | 'spill' | 'plates'; tone?: 'lime' | 'pop' }
  | { type: 'faq'; title: Lines; items: { q: string; a: string }[] };

export type CategoryContent = {
  /** Colors of the category: page base, its lighter step, and one signal color. */
  theme: { base: string; soft: string; pop: string };
  hero: {
    title: Lines;
    lead: string;
    button: string;
    /** 3D scene, see scenes/index.tsx */
    scene: 'chips';
    /** Second half of the hero, when the scene settles. */
    turn: { title: Lines; text: string };
  };
  sections: Section[];
  contact: { title: Lines; text: string; note?: string };
};
