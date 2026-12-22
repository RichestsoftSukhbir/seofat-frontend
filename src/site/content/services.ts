export type Service = {
  name: string;
  line: string;
  href: string;
  /** Upright photo (9:16) with calm space at the top and bottom, where the text goes. */
  image: string;
};

/**
 * Tall photos, 3:5 (1400 x 2300). The name lies on the top fifth and the text on the lower third, so the subject belongs in the middle.
 * From unsplash.com (free licence, credit not required):
 * ai-seo: photo-1673023238955-c93cdacff6d1
 * local-seo: photo-1604706924699-108850a7df9e
 * ecommerce-seo: photo-1788145586641-1c65a83fdcc3
 * technical-seo: photo-1754548930550-be9fa88874f4
 * marketing-automation: photo-1774977865287-888d3b7493f6
 * content-marketing: photo-1635714257063-3277d61cb1df
 * ppc-ads: photo-1793343088429-bf6d82887dc9
 * online-reputation: photo-1567845735143-5e5d9d3f8f81
 */
const photo = (file: string) => `/assets/images/services/${file}.avif`;

export const services = {
  title: ['Everything', 'that gets', 'you *found.*'],
  lead: 'Our SEO services cover Google search, maps, AI answers and ads. One team handles all of it, so your content, your technical fixes and your campaigns push in the same direction.',
  list: [
    { name: 'AI SEO', line: 'People now ask ChatGPT, Gemini and Google’s AI Overviews who to choose. We structure your content, your facts and your mentions so AI search engines can understand your brand and have good reasons to name it.', href: '/ai-seo-agency/', image: photo('ai-seo') },
    { name: 'Local SEO', line: 'When someone nearby is ready to call, the map comes first. We look after your Google Business Profile, local pages, reviews and listings, so you can be found in the places you actually serve.', href: '/local-seo-services/', image: photo('local-seo') },
    { name: 'Ecommerce SEO', line: 'Shoppers search before they shop. We improve category pages, product pages, filters and structured data, so your store can show up for the exact things people want to buy, not only for your brand name.', href: '/ecommerce-seo-services/', image: photo('ecommerce-seo') },
    { name: 'Technical SEO', line: 'Good content can’t rank if Google trips on the way in. We check crawling, indexing, speed, mobile use and site structure, then fix the problems in order of impact, together with your developers.', href: '/technical-seo-services/', image: photo('technical-seo') },
    { name: 'Marketing automation', line: 'An enquiry that waits too long goes cold. We set up email flows, lead scoring and reminders that answer on time, so your team talks to people while they are still interested.', href: '/marketing-automation-agency/', image: photo('marketing-automation') },
    { name: 'Content marketing', line: 'Pages worth reading get found, shared and quoted. We research what your customers ask, plan the topics and write service pages, guides and articles that answer them clearly.', href: '/content-marketing-services/', image: photo('content-marketing') },
    { name: 'PPC ads', line: 'SEO grows over time. Ads can start this week. We build Google Ads campaigns around searches that show intent to buy, and keep cutting the clicks that bring you nothing.', href: '/ppc-services/', image: photo('ppc-ads') },
    { name: 'Online reputation', line: 'People look you up before they call. We help you earn and answer reviews, publish pages you are proud of and work on what shows up when someone searches your name.', href: '/orm-services/', image: photo('online-reputation') },
  ] satisfies Service[] as Service[],
};
