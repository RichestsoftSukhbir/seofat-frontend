/** Always three. */
export type RulesContent = { title: string[]; list: Rule[] };

export type Rule = {
  /** What we leave out. It is crossed out on screen. */
  not: string;
  title: string;
  text: string;
  image: string;
};

const photo = (file: string) => `/assets/images/rules/${file}.avif`;

/** From small to large: the cards grow in this order. */
export const rules = {
  title: ['Three rules', 'behind *our SEO*'],
  list: [
    {
      not: 'Quick tricks',
      title: 'A solid base',
      text: 'New content on a slow or broken website is wasted money. We start with technical SEO: crawling, speed and structure. Then every page you publish has a fair chance to rank.',
      image: photo('green-tower'),
    },
    {
      not: 'Thick reports',
      title: 'Plain answers',
      text: 'You see what we changed, what it did for your traffic and inquiries, and what comes next. It is written in words you can pass on to your team, not in forty pages of charts.',
      image: photo('paper-stack'),
    },
    {
      not: 'Empty clicks',
      title: 'Real customers',
      text: 'Ten visitors who call are worth more than a thousand who leave. We go after the searches that show someone is ready to buy, on Google, on the map and in AI answers.',
      image: photo('shop-door'),
    },
  ] satisfies Rule[] as Rule[],
};
