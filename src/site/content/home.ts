import type { ServiceCardData } from '@/site/sections/hero/ServiceCard';

/** Homepage text. Words between *stars* get the accent color. */
export const hero = {
  title: ['SEO that', 'makes you', '*hard to miss.*'],
  lead: 'SEOFAT is the SEO agency that helps businesses get found on Google, on maps and in AI answers.',
  button: 'Show me where I stand',
  turn: {
    title: ['Small gets', 'scrolled past.', '*Fat gets found.*'],
    text: 'We build the pages, the links and the technical base that help your business show up where customers look first: in search results, on the map and in AI answers.',
  },
};

/**
 * Cards that fly up through the hero, back to front.
 * big: height of the first word, as part of the card width, so it fills the card.
 * left: % of the screen. size: 1 is far away, 1.6 is close. The eye sits at 64%, so no card starts there. start and time: when it takes off and how long it takes (0 to 1).
 */
export const heroCards: ServiceCardData[] = [
  { name: 'PPC ads', picture: 'ppc', big: 0.34, href: '/ppc-services/', color: 'sky', left: 85, size: 0.85, start: 0.3, time: 0.36, turn: [-14, 10], sway: -35 },
  { name: 'Local SEO', picture: 'local', big: 0.34, href: '/local-seo-services/', color: 'white', left: 5, size: 0.95, start: 0.29, time: 0.37, turn: [12, -8], sway: 25 },
  { name: 'Content marketing', picture: 'content', big: 0.25, href: '/content-marketing-services/', color: 'sun', left: 71, size: 1, start: 0.24, time: 0.36, turn: [-10, 14], sway: 70 },
  { name: 'Ecommerce SEO', picture: 'ecommerce', big: 0.176, href: '/ecommerce-seo-services/', color: 'coral', left: 23, size: 1.15, start: 0.27, time: 0.35, turn: [16, -12], sway: -35 },
  { name: 'AI SEO', picture: 'ai', big: 0.34, href: '/ai-seo-agency/', color: 'lime', left: 41, size: 1.3, start: 0.37, time: 0.29, turn: [-18, 8], sway: -20 },
  { name: 'Technical SEO', picture: 'technical', big: 0.21, href: '/technical-seo-services/', color: 'white', left: 8, size: 1.5, start: 0.44, time: 0.26, turn: [10, -16], sway: 60 },
];

/** Banner after the services. */
export const lookCloser = {
  title: ['Let us take', 'a closer look.'],
  text: 'Send us your website for an SEO review. We look at your rankings, your technical health, your content and your closest competitors, and tell you in plain words what to fix first.',
  button: 'Look at my site',
  /**
   * The picture in four cut-outs, back to front, so the panels can move on their own.
   * left and top: % of the whole picture. rise: how far it comes up while scrolling. float: seconds per hover, 0 stands still.
   */
  pictureWidth: 1536,
  layers: [
    { src: '/assets/images/home/cta-man.avif', width: 1124, height: 949, left: 11.46, top: 7.32, rise: 14, float: 0 },
    { src: '/assets/images/home/cta-traffic.avif', width: 611, height: 547, left: 3.45, top: 3.12, rise: 45, float: 3.4 },
    { src: '/assets/images/home/cta-keywords.avif', width: 341, height: 288, left: 73.31, top: 8.4, rise: 130, float: 2.8 },
    { src: '/assets/images/home/cta-health.avif', width: 335, height: 293, left: 74.48, top: 37.99, rise: 90, float: 3.9 },
  ],
};
