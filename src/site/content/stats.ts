export type Stat = {
  number: string;
  label: string;
  image: string;
  /** Shape of the photo. */
  shape: 'tall' | 'square';
  /** Place on the screen in % of its width: [phone, desktop]. */
  left: [number, number];
  /** Card width on desktop, % of the screen. */
  width: number;
  /**
   * Where the card starts and how far it travels while the section is held, in % of the screen height: [phone, desktop].
   * More travel is faster. Cards in the same column must not catch up with each other.
   */
  start: [number, number];
  travel: [number, number];
  /** Seconds the card trails behind the scroll. */
  delay: number;
};

const photo = (file: string) => `/assets/images/stats/${file}.avif`;

/** Numbers come from the live seofat.com homepage. Photos are CC0 (StockSnap, rawpixel) until our own are ready. */
export const stats = {
  title: ['Our numbers', '*put on weight.*'],
  lead: 'More than ten years of SEO work, for small businesses, B2B companies and enterprises. These are the numbers behind it.',
  list: [
    { number: '1000+', label: 'Projects delivered', image: photo('projects-delivered'), shape: 'tall', left: [4, 5], width: 20, start: [105, 105], travel: [320, 300], delay: 0.3 },
    { number: '98%', label: 'Success rate', image: photo('success-rate'), shape: 'square', left: [52, 77], width: 18, start: [135, 125], travel: [250, 230], delay: 0.9 },
    { number: '100%', label: 'Client satisfaction', image: photo('happy-clients'), shape: 'tall', left: [4, 27], width: 17, start: [205, 230], travel: [345, 400], delay: 0.2 },
    { number: '10+', label: 'Years of experience', image: photo('ten-years'), shape: 'tall', left: [52, 55], width: 18, start: [195, 160], travel: [240, 250], delay: 0.6 },
    { number: '8', label: 'Services that work together', image: photo('eight-services'), shape: 'square', left: [4, 5], width: 18, start: [255, 270], travel: [205, 260], delay: 0.4 },
    { number: '1', label: 'Team that runs them all', image: photo('one-team'), shape: 'tall', left: [52, 77], width: 18, start: [255, 215], travel: [194, 190], delay: 1 },
  ] satisfies Stat[] as Stat[],
};
