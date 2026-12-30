export type IndustriesContent = { title: string[]; lead: string; /** At least six: the cube has six sides. */ cube: Industry[]; moreTitle: string; moreText: string; more: [name: string, href: string][] };

export type Industry = {
  name: string;
  text: string;
  href: string;
  /** What customers type: the search bars on the empty side of the cube. */
  searches: [string, string, string];
  /** Square photo for the cube. */
  image: string;
};

const photo = (file: string) => `/assets/images/industries/${file}.avif`;

/**
 * Photos from Burst (shopify.com/stock-photos): free for commercial use, credit not required.
 * poker-table: poker-game-on-table-top, law-books: judge-gavel-and-law-books, health-care: doctor-and-patient-in-a-doctor-s-office,
 * pearl-shadow: woman-silhouette-with-pearl-necklace (backdrop recolored red), phone-call: stocksnap.io businessman-call-0MQJHREWOL (CC0),
 * real-estate: modern-house, crypto-coin: crypto-investor-gold-btc-coin, hotel-lobby: businesswoman-in-hotel-lobby
 */
export const industries = {
  title: ['We speak', 'your *market.*'],
  lead: 'Someone looking for a lawyer searches differently from someone booking a hotel. Our industry SEO starts with the words your customers type, the questions they ask AI and the rules your market has to follow.',
  /** In the order the cube turns. */
  cube: [
    { name: 'Casino SEO', text: 'Many ad platforms restrict gambling, so organic search has to carry more of the weight. We help licensed operators build pages for the markets they are allowed to serve, with fast review and game pages, clear license details, and 18+ and responsible gambling wording kept in place.', href: '/seo-for-casino/', searches: ['licensed online casino', 'casino payout time', 'is this casino legit'], image: photo('poker-table') },
    { name: 'Adult SEO', text: 'Most ad networks turn adult brands away, and many websites will not link to them. Search stays open. We sort your categories, write discreet content that answers real questions and earn mentions on sites that welcome your industry, so adults who are looking for you can find you.', href: '/adult-seo-services-agency/', searches: ['adult store online', 'discreet delivery', 'best adult sites'], image: photo('pearl-shadow') },
    { name: 'Lead generation', text: 'Visitors are nice, but inquiries pay the bills. We bring in people who are ready to talk, lead them to clear landing pages with short forms and visible phone numbers, and track which searches turn into real conversations.', href: '/lead-generation-services/', searches: ['get more leads', 'cost per lead', 'leads for my business'], image: photo('phone-call') },
    { name: 'Law firm SEO', text: 'People look for a lawyer in a stressful week, and they call a firm that feels right quickly. We build practice area pages, local pages and clear answers to legal questions, so the right cases can find you in Google, on maps and in AI answers.', href: '/lawyer-seo-services/', searches: ['lawyer near me', 'do I need a lawyer', 'divorce lawyer cost'], image: photo('law-books') },
    { name: 'Healthcare SEO', text: 'Health searches deserve care. We work with your specialists on treatment pages patients understand, keep your clinic details the same everywhere and fix what slows the site down. That helps people decide, and helps search engines trust what they read.', href: '/healthcare-seo-services/', searches: ['doctor open today', 'knee pain when walking', 'clinic near me'], image: photo('health-care') },
    { name: 'Real estate SEO', text: 'Big portals are hard to beat on broad searches. Local ones are a different game. We build area pages, fast listing pages and guides for buyers and sellers, so people searching a neighborhood, a property type or a price meet you early.', href: '/real-estate-seo/', searches: ['house for sale near me', 'what is my home worth', '2 bedroom apartment'], image: photo('real-estate') },
    { name: 'Crypto SEO', text: 'Searchers are careful with crypto, and many projects sound the same. We explain your product in plain words, fix the technical base and work on mentions from sites people already trust, so your exchange, wallet or token is found for more than its name.', href: '/crypto-seo-agency/', searches: ['how to buy bitcoin', 'safest crypto wallet', 'is this coin legit'], image: photo('crypto-coin') },
    { name: 'Hospitality SEO', text: 'A booking through a travel site usually costs you a commission. We help hotels, resorts and restaurants show up for their area, their rooms and their events, with pages that load fast and lead guests to your own booking page.', href: '/hospitality-seo-agency/', searches: ['hotel near the airport', 'boutique hotel this weekend', 'hotel with pool'], image: photo('hotel-lobby') },
  ] satisfies Industry[] as Industry[],
  moreTitle: 'SEO for more industries',
  moreText: 'Local trades, clinics, schools and dealers have their own searches too. Pick yours to see how we approach it.',
  more: [
    ['Education marketing', '/education-marketing-services/'],
    ['Dental SEO', '/dental-seo-services/'],
    ['Automotive SEO', '/automotive-seo-agency/'],
    ['Roofing SEO', '/roofing-seo-services/'],
    ['Plumbing SEO', '/plumbing-seo-services/'],
    ['Carpet cleaning SEO', '/seo-for-carpet-cleaning/'],
  ] as [name: string, href: string][],
};
