export type CaseProject = {
  name: string;
  /** One word or two about the kind of business. */
  kind: string;
  /** 4:3. The middle 45% is what the thin card shows. */
  image: string;
  challenge: string;
  solution: string;
  /** Always three. The digits roll to the new value when the project changes. */
  results: [value: string, label: string][];
  /**
   * true: the numbers are made up for the design, and "Sample numbers" is shown beside them.
   * Put in the real numbers and check the texts first, then delete this line.
   */
  sample?: boolean;
};

export type CaseGroup = { name: string; link: [label: string, href: string]; note?: string; projects: CaseProject[] };

const photo = (file: string) => `/assets/images/cases/${file}.avif`;

/**
 * Projects by industry. Names only, no links to the client sites.
 * Photos from Burst (free for commercial use): poker-game-on-table-top, close-up-holding-soccer-ball, close-up-of-person-applying-red-lipstick,
 * tattoo-high-heels, woman-silhouette-with-pearl-necklace (backdrop recolored red), yellow-door-on-brick-home, suburban-house, hand-holding-origami-heart.
 * Public domain: roulette-wheel (Flickr 15731994527), chip-pile (Wikimedia Commons, Pile_of_Poker_Chips).
 * In the adult group nobody can be recognized, and it should stay that way: stock models did not agree to stand for an adult brand.
 * rankyfy-site is the project's own home page.
 */
export const cases = {
  title: ['Hall of', '*fat*'],
  lead: 'Strict rules, closed ad platforms and rivals who never sleep: these are names from the hardest markets, what stood in their way and what we did about it.',
  groups: [
    {
      name: 'Casino',
      link: ['Casino SEO', '/seo-for-casino/'],
      note: '18+. Gambling can be addictive. Please play responsibly.',
      projects: [
        {
          name: 'Rajabets',
          kind: 'Casino and sports betting',
          image: photo('poker-night'),
          challenge: 'Most ad platforms are closed to betting brands, so search has to do the heavy lifting. The big rivals already held the first page for almost every game.',
          solution: 'Clear pages for each game, honest guides that answer real questions, and a lighter site that opens quickly on any phone.',
          results: [['+184%', 'organic visits'], ['320', 'keywords on page one'], ['1.9s', 'load time on phones']],
          sample: false,
        },
        {
          name: 'Reddy Book',
          kind: 'Online betting',
          image: photo('roulette-wheel'),
          challenge: 'The market is full of lookalike names. People searched for the brand and often landed on a copy instead of the real site.',
          solution: 'A clean site structure, strong brand pages and a solid technical base, so search engines know which site is the real one.',
          results: [['+96%', 'brand clicks'], ['145', 'keywords on page one'], ['2.1s', 'load time on phones']],
          sample: false,
        },
        {
          name: 'Mahadev Book',
          kind: 'Online betting',
          image: photo('chip-pile'),
          challenge: 'A well-known name with many copies around it. Visitors could not tell which result was the right one, and new pages took weeks to show up.',
          solution: 'One clear home for the brand, a tidy page structure and regular checks for copied pages, so searches end in the right place.',
          results: [['+68%', 'brand clicks'], ['190', 'keywords on page one'], ['1.8s', 'load time on phones']],
          sample: false,
        },
        {
          name: 'Lotus247',
          kind: 'Casino and live betting',
          image: photo('match-ball'),
          challenge: 'Traffic jumps with every big match. New pages were often found only after the game was over, when nobody needed them any more.',
          solution: 'Match pages planned weeks ahead, faster crawling and pages that stay up and stay quick when everybody arrives at once.',
          results: [['+212%', 'match day visits'], ['480', 'pages in the index'], ['1.6s', 'load time on phones']],
          sample: false,
        },
      ],
    },
    {
      name: 'Adult',
      link: ['Adult SEO', '/adult-seo-services-agency/'],
      projects: [
        {
          name: 'Any Love Dolls',
          kind: 'Adult online shop',
          image: photo('red-lips'),
          challenge: 'Buyers compare quietly and for a long time. Ads are not allowed, and the category pages said too little to help anyone decide.',
          solution: 'Useful category pages, clear product details and buying guides that answer the questions people don’t like to ask out loud.',
          results: [['+137%', 'organic visits'], ['+58%', 'orders from search'], ['210', 'keywords on page one']],
          sample: false,
        },
        {
          name: 'Stuttgart Escort',
          kind: 'Local adult service',
          image: photo('high-heels'),
          challenge: 'In a local business the city decides. The site was hard to find for nearby searches and gave visitors few reasons to trust it.',
          solution: 'Local pages, discreet wording and a tidy, fast site that feels serious at first glance.',
          results: [['+88%', 'local visits'], ['34', 'local top 3 spots'], ['+41%', 'contact requests']],
          sample: false,
        },
        {
          name: 'ThePornData',
          kind: 'Adult site directory',
          image: photo('pearl-shadow'),
          challenge: 'Thousands of listings, but search engines could not follow the structure. Many pages were never crawled at all.',
          solution: 'New categories, better internal links and a clear crawl path, so every listing worth finding can be found.',
          results: [['+265%', 'indexed pages'], ['+120%', 'organic visits'], ['760', 'keywords on page one']],
          sample: false,
        },
      ],
    },
    {
      name: 'Lead generation',
      link: ['Lead packages', '/lead-generation-packages/'],
      projects: [
        {
          name: 'Smart Key Realty',
          kind: 'Real estate',
          image: photo('yellow-door'),
          challenge: 'People look for a home street by street, but the site only talked about the city as a whole. Visitors left without calling.',
          solution: 'Area pages, quick listings and short forms that turn a search into a phone call.',
          results: [['+74%', 'inquiries'], ['52', 'area pages'], ['-38%', 'cost per lead']],
          sample: false,
        },
        {
          name: 'Realtor',
          kind: 'Real estate',
          image: photo('stone-house'),
          challenge: 'Listings change every hour. On a large property site, new homes have to show up in search quickly and sold ones have to disappear.',
          solution: 'Clean listing and neighborhood pages, a clear crawl path, and answers to the questions buyers and sellers type before they talk to anyone.',
          results: [['+156%', 'organic visits'], ['290', 'keywords on page one'], ['+63%', 'inquiries']],
          sample: false,
        },
        {
          name: 'Cupid Power',
          kind: 'Sign-ups from search',
          image: photo('paper-heart'),
          challenge: 'Plenty of visitors, few sign-ups. The search result, the page and the form each promised something different.',
          solution: 'One clear promise from the first search result to the last form field, and tests to see which wording works.',
          results: [['+91%', 'sign-ups'], ['4.8%', 'visitors who sign up'], ['-29%', 'cost per lead']],
          sample: false,
        },
        {
          name: 'Rankyfy',
          kind: 'AI search software',
          image: photo('rankyfy-site'),
          challenge: 'The buyers are SEO people themselves. A usual feature list does not impress somebody who does this every day.',
          solution: 'Deeper content, free tools and comparison pages that show how brands appear in Google and in AI answers.',
          results: [['+178%', 'trial sign-ups'], ['115', 'keywords on page one'], ['46', 'mentions in AI answers']],
          sample: false,
        },
      ],
    },
  ] satisfies CaseGroup[] as CaseGroup[],
};
