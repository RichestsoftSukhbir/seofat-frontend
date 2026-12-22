import { FileText, Gauge, Globe, Link, Search, Smartphone } from 'lucide-react';
import type { CategoryContent } from '../../types';
import { casinoTheme } from './theme';

const content: CategoryContent = {
  theme: casinoTheme,
  hero: {
    title: ['*Casino SEO*', 'services for licensed', 'online casinos'],
    lead: 'Players compare casinos before they register. We help licensed operators show up while they’re still deciding.',
    button: 'Get my casino SEO proposal',
    scene: 'chips',
    turn: {
      title: ['Ads are a bet.', '*Rankings*', '*are a stack.*'],
      text: 'A campaign ends and the traffic goes with it. Search visibility builds, one page and one earned link at a time.',
    },
  },
  sections: [
    {
      type: 'versus',
      title: ['When ads are', '*off the table*'],
      text: 'Google and other platforms accept gambling ads only from certified advertisers, in specific countries, with creative limits and high acquisition costs. So where does your next player come from?',
      before: 'Paid ads alone',
      after: 'With casino SEO',
      rows: [
        {
          label: 'Who gets to play',
          before: 'Certified advertisers, in approved countries only',
          after: 'Licensed operators, in every market the licence covers',
        },
        {
          label: 'When the budget stops',
          before: 'So does the traffic',
          after: 'Your pages keep working after the campaign ends',
        },
        {
          label: 'What a player costs',
          before: 'High acquisition costs, campaign after campaign',
          after: 'A blended cost per depositing player that can fall over time',
        },
        {
          label: 'What players learn',
          before: 'Whatever fits in a restricted ad',
          after: 'Your licence, games, payments, withdrawal times and bonus terms',
        },
      ],
    },
    {
      type: 'statement',
      title: ['What is', '*casino SEO?*'],
      lead: 'Casino SEO is the process of improving a licensed online casino, sportsbook or iGaming site so it appears in organic search when players in permitted markets look for games, reviews, bonuses and trusted operators.',
      text: 'It takes the fundamentals of search (keywords, on-page work, technical health, content and links) and applies them to real-money gaming. If your pages don’t clearly answer what players ask, a competitor or an affiliate will. Here’s what makes it harder than ordinary SEO:',
      points: [
        'What you can promote, and to whom, depends on the jurisdiction and your licence.',
        'Landing pages may only target markets where you’re permitted to operate.',
        'Real-money game, live dealer and bonus keywords are fought over by operators and affiliates.',
        'Players and search engines look for licence details, responsible-gambling tools and clear terms.',
        'Gambling results swing after algorithm and spam-policy updates, so only sustainable tactics last.',
        'Many publishers decline gambling content, so relevant editorial links take extra research.',
      ],
    },
    {
      type: 'deal',
      title: ['Six ways', 'we stack', '*the deck*'],
      text: 'All above the table. Each one is planned for the markets where you hold a licence.',
      cards: [
        {
          title: 'Keywords with intent',
          text: 'Game, brand, payment and bonus searches mapped to the right page, ranked by commercial value.',
          icon: Search,
        },
        {
          title: 'A page for every market',
          text: 'Local language, currency, payment methods and regulator details for each licensed market.',
          icon: Globe,
        },
        {
          title: 'A site that keeps up',
          text: 'Faster pages, better mobile and clearer navigation, so players find the game they came for.',
          icon: Smartphone,
        },
        {
          title: 'Links you can defend',
          text: 'White-hat outreach to relevant gaming, sports and news publishers. Never link schemes.',
          icon: Link,
        },
        {
          title: 'Content players respect',
          text: 'Detailed guides and comparisons for experienced players, with clear terms every time.',
          icon: FileText,
        },
        {
          title: 'Numbers that matter',
          text: 'Rankings, sessions, registrations and first deposits, tracked against goals you agreed.',
          icon: Gauge,
        },
      ],
    },
    {
      type: 'cta',
      title: 'Your Next Player Is Comparing Casinos Right Now',
      text: 'They’re checking licences, payouts and bonus terms before they sign up anywhere. Let’s put your answers in front of them.',
      button: 'Show me where I stand',
      image: 'stack',
    },
    {
      type: 'word',
      title: ['Six letters.', '*One system.*'],
      text: 'The CASINO framework gives every campaign a clear order. Each phase feeds the next, and the cycle repeats as new ranking and conversion data comes in.',
      steps: [
        {
          letter: 'C',
          title: 'Competitor intelligence',
          lead: 'Know who you’re competing with.',
          text: 'We analyze competitor rankings, content gaps and backlink profiles in each market you target.',
          points: [
            'SERP landscape and player search trends',
            'Backlink and domain authority benchmarking',
            'On-page and technical audits of top competitors',
          ],
        },
        {
          letter: 'A',
          title: 'Audience targeting',
          lead: 'Reach the right adult players.',
          text: 'We profile casual players, mobile-first players and sports bettors, then map keywords to their intent.',
          points: [
            'Player segments (legal-age audiences only)',
            'Intent-based keyword mapping',
            'Player journey alignment',
          ],
        },
        {
          letter: 'S',
          title: 'Strategic optimization',
          lead: 'Technical SEO with no compromises.',
          text: 'We optimize site architecture, internal linking, mobile UX, speed and indexing signals.',
          points: [
            'Core Web Vitals and mobile responsiveness',
            'Indexation, crawlability and site structure',
            'Schema and gaming-specific technical SEO',
          ],
        },
        {
          letter: 'I',
          title: 'Intent-driven content',
          lead: 'Answers to real player questions.',
          text: 'We create the pages that real searches ask for, from geo landing pages to bonus explainers.',
          points: [
            'Geo-targeted landing pages',
            'Evergreen guides, bonus and promotion content',
            'Trust-building About and FAQ pages',
          ],
        },
        {
          letter: 'N',
          title: 'Network authority',
          lead: 'Earned links that last.',
          text: 'Ethical outreach to relevant publications, niche casino blogs, affiliates and player communities.',
          points: [
            'Digital PR and story-driven outreach',
            'Relevant editorial backlinks',
            'Influencer and affiliate collaborations',
          ],
        },
        {
          letter: 'O',
          title: 'Ongoing testing',
          lead: 'Always improving.',
          text: 'We test, track and refine as algorithms, results pages and player behavior change.',
          points: [
            'Ranking performance and visibility',
            'Conversion rate and A/B testing for content and UX',
            'Adjustments after algorithm updates',
          ],
        },
      ],
    },
    {
      type: 'panels',
      title: ['Rankings are nice.', '*Registrations*', '*are better.*'],
      text: 'We connect keywords, local visibility, content and technical work to registrations and deposits in your licensed markets.',
      panels: [
        {
          title: 'Target keywords worth winning',
          points: [
            'Focus on high-intent keywords like “real money slots”',
            'Prioritize long-tail search terms that convert',
            'Map keywords to intent across the funnel',
            'Keep expanding and refining the keyword set',
            'Align the plan with player acquisition goals',
          ],
        },
        {
          title: 'Rank where you’re licensed',
          points: [
            'Build geo-specific landing pages for target regions',
            'Use local schema and consistent business details',
            'Optimize for “near me” and region-specific searches',
            'Respect state and country gambling regulations',
          ],
        },
        {
          title: 'Publish pages that convert',
          points: [
            'Create bonus pages, game guides and reviews',
            'Match content to player questions and intent',
            'Add clear calls to action and responsible-gambling links',
            'Optimize headers, metadata and internal links',
            'Keep a consistent publishing schedule',
          ],
        },
        {
          title: 'Fix what slows you down',
          points: [
            'Improve page speed and Core Web Vitals',
            'Keep site architecture clean and crawlable',
            'Fix broken links, redirects and errors',
            'Add structured data for games and offers',
            'Optimize for mobile-first indexing',
          ],
        },
      ],
    },
    {
      type: 'rules',
      title: ['We play by', '*the rules*'],
      text: 'Sustainable casino SEO only works inside them. Every campaign we plan respects these six.',
      rules: [
        {
          title: 'Licensed markets only',
          text: 'We target only jurisdictions where your licence permits you to operate and market. Geo pages state the licensing authority and licence details.',
        },
        {
          title: 'Adults only',
          text: 'We never target or appeal to minors. Pages show 18+ (or the local legal age, such as 21+) and age-verification information.',
        },
        {
          title: 'Help within reach',
          text: 'Responsible-gambling tools and links to local support organizations sit on the relevant pages.',
        },
        {
          title: 'Bonus terms in plain sight',
          text: 'Offers are presented clearly and accurately, in line with local advertising codes.',
        },
        {
          title: 'Nothing up our sleeve',
          text: 'We follow search engine spam policies: no cloaking, doorway pages, hidden text or manipulative link schemes.',
        },
        {
          title: 'Certified before we advertise',
          text: 'Paid campaigns meet Google Ads gambling certification and country requirements before anything goes live.',
        },
      ],
    },
    {
      type: 'expect',
      title: ['No guaranteed rankings.', '*Just straight odds.*'],
      text: 'No one controls search engine algorithms, so we don’t promise positions. Here is what a well-run casino SEO program should deliver over time.',
      timeline: [
        { when: 'First', what: 'Audit your site and competitors, then agree the first priorities in a written plan.' },
        { when: 'Months 3–6', what: 'Most sites see measurable movement for long-tail terms.' },
        { when: 'Beyond', what: 'Highly competitive terms and heavily regulated markets usually take longer.' },
      ],
      outcomes: [
        'Better visibility for priority keywords in your licensed markets',
        'More relevant traffic from players researching games and operators',
        'Clearer paths from landing page to registration and first deposit',
        'Stronger trust through licence, payment and responsible-gambling content',
        'Long-term growth that depends less on continuous ad spend',
        'Resilience to updates through policy-compliant tactics',
      ],
    },
    {
      type: 'cta',
      title: 'Want a Real Timeline, Not a Sales Promise?',
      text: 'Tell us your site and your licensed markets. We’ll map what moves first, what takes longer, and why.',
      button: 'Map my timeline',
      image: 'spill',
      tone: 'pop',
    },
    {
      type: 'channels',
      title: ['SEO is the anchor.', '*Not the whole game.*'],
      text: 'Alongside casino SEO we support gaming brands in the channels below, always within each platform’s gambling policies and the rules of your licensed markets.',
      channels: [
        {
          title: 'iGaming SEO',
          text: 'Technical optimization, content mapping and niche keyword targeting for casino, poker and sportsbook sites, across every gaming vertical.',
          points: [
            'Optimize site architecture for smooth player journeys',
            'Target niche keywords across casino, poker and sports betting',
            'Improve crawlability, indexing and mobile UX',
            'Earn editorial links from relevant gaming domains',
            'Grow long-term traffic with evergreen gaming content',
          ],
          link: { label: 'See our iGaming SEO services', href: '/igaming-seo-services/' },
        },
        {
          title: 'Casino PPC',
          text: 'Google Ads and Microsoft Ads for advertisers that hold the required gambling certification, in countries where gambling ads are permitted.',
          points: [
            'Target high-intent casino keywords in permitted countries',
            'Geo-target only licensed markets',
            'Run seasonal and bonus campaigns with clear terms',
            'Retarget site visitors where platform rules allow',
            'A/B test ad creatives for continuous gains',
          ],
        },
        {
          title: 'Social media',
          text: 'Social campaigns on platforms that accept gambling content in your markets, with brand content, community management and creator partnerships.',
          points: [
            'Platform-specific strategies within each network’s gambling rules',
            'Promote offers only where platform rules and local codes allow',
            'Work with adult creators who follow disclosure rules',
            'Create branded visuals and video content',
            'Monitor sentiment and manage community feedback',
          ],
        },
        {
          title: 'Casino apps',
          text: 'App store optimization, compliant paid campaigns and mobile search visibility for iOS and Android, following Apple and Google Play rules for real-money apps.',
          points: [
            'Optimize app titles, descriptions and visuals for ASO',
            'Drive installs with Google App campaigns and Meta ads where permitted',
            'Track user behavior and optimize for lifetime value',
            'Encourage genuine reviews and ratings',
            'Re-engage inactive users with compliant in-app messaging',
          ],
        },
        {
          title: 'Casino content',
          text: 'Blogs, landing pages and guides about games, payments, bonus terms and responsible play, with structured data and internal linking that support your SEO.',
          points: [
            'Create content around high-intent keywords',
            'Explain games, bonus terms and features clearly',
            'Drive organic traffic through useful, evergreen content',
            'Support SEO with structured data and internal linking',
            'Position your brand as a trusted, responsible operator',
          ],
        },
        {
          title: 'YouTube',
          text: 'YouTube content, YouTube SEO and video ads for gaming brands, including game tutorials and creator partnerships, within YouTube’s gambling policies.',
          points: [
            'Launch a branded video series around games and how they work',
            'Optimize videos for YouTube SEO and suggested search',
            'Partner with adult creators who follow disclosure rules',
            'Run YouTube ads only where certified and permitted',
            'Analyze watch behavior to improve future content',
          ],
        },
      ],
    },
    {
      type: 'ledger',
      title: ['Six deliverables.', '*Zero filler.*'],
      text: 'Every casino SEO plan includes these, scoped to your markets and goals.',
      items: [
        {
          title: 'Full casino SEO audit',
          text: 'A technical, on-page and competitive audit covering crawlability, indexation, Core Web Vitals, duplicate content, internal linking and your existing backlink profile.',
        },
        {
          title: 'Tailored keyword strategy',
          text: 'Keywords grouped by market, game vertical and funnel stage, from game-specific terms to geo-specific queries in your licensed markets.',
        },
        {
          title: 'On-page optimization',
          text: 'Titles, meta descriptions, headings, internal links and structured data on landing pages, game listings and bonus pages, plus speed and mobile improvements.',
        },
        {
          title: 'Content planning and creation',
          text: 'Game guides, payment pages, bonus-terms explainers, About and FAQ pages that answer real player questions.',
        },
        {
          title: 'Authority link building',
          text: 'Editorial, white-hat placements on relevant casino, iGaming and sports publishers.',
        },
        {
          title: 'Performance reporting',
          text: 'Monthly reports on rankings, traffic, registrations and goals, with clear next-step recommendations.',
        },
      ],
    },
    {
      type: 'faq',
      title: ['Casino SEO', '*questions*'],
      items: [
        {
          q: 'What is casino SEO?',
          a: 'Casino SEO is the practice of optimizing a licensed online casino, sportsbook or iGaming website so it ranks in organic search for relevant player searches, using keyword research, technical SEO, content and link building.',
        },
        {
          q: 'Why is SEO important for online casinos?',
          a: 'Gambling advertising is restricted on many platforms, so organic search provides a long-term acquisition channel that reaches players already researching games and operators, and it can reduce reliance on paid ads.',
        },
        {
          q: 'How long does casino SEO take to show results?',
          a: 'Many sites see measurable progress on long-tail keywords within three to six months. Competitive terms and heavily regulated markets usually take longer, and results are never guaranteed.',
        },
        {
          q: 'Which keywords matter most for casino SEO?',
          a: 'High-intent terms such as “real money slots”, “live dealer casino” and game- or payment-specific searches, plus geo-modified terms for each licensed market. The right mix depends on your licence, markets and game library.',
        },
        {
          q: 'How does geo-targeted SEO help licensed casino operators?',
          a: 'Geo-targeted pages let operators rank in the specific markets where they are licensed, such as a regulated state or country, with local language, payment methods and regulator information that builds trust and supports compliance.',
        },
        {
          q: 'Is link building safe for casino websites?',
          a: 'Yes, when links are earned editorially from relevant, reputable publishers. Buying links or using link schemes violates search engine spam policies and can lead to ranking losses.',
        },
        {
          q: 'Can a new online casino rank quickly?',
          a: 'A new casino can often rank for specific long-tail terms relatively quickly, but broad competitive keywords such as “real money casinos” require sustained work on content, technical health and authority.',
        },
        {
          q: 'How do you keep casino SEO compliant?',
          a: 'We target only markets where your licence allows promotion, never target minors, show 18+ (or local legal age) and responsible-gambling information, present bonus terms accurately and follow search engine spam policies.',
        },
      ],
    },
  ],
  contact: {
    title: ['Put your site', '*on the table*'],
    text: 'Share your site, licensed markets and targets. We’ll send back a tailored casino SEO proposal.',
    note: 'We work only with licensed operators and affiliates, and only in markets where gambling promotion is permitted.',
  },
};

export default content;
