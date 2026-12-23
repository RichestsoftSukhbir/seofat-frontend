export type Question = { question: string; answer: string };

export type FaqContent = { title: string[]; questions: Question[]; more?: { text: string; button: string } };

export const faq = {
  title: ['Frequently asked *questions*'],
  /** Neon sign from unsplash.com (free licence), photo-1599508704512-2f19efd1e35f. Recoloured from red to our lime. */
  image: '/assets/images/faq/neon-question.avif',
  questions: [
    {
      question: 'What does an SEO agency do?',
      answer:
        'An SEO agency helps the right people find your business in search. For us that means fixing technical problems, planning and writing pages, looking after your Google Business Profile and earning mentions from other websites. We also check what AI tools say about you.',
    },
    {
      question: 'How long does SEO take to work?',
      answer:
        'Many websites see the first movement within three to six months. A new website or a very competitive market can take longer. Technical fixes often show up first, while new content and mentions need more time to build trust. We tell you early what is realistic for you.',
    },
    {
      question: 'How much does SEO cost?',
      answer:
        'It depends on the size of your website, how strong your competitors are and how much needs fixing. That is why we look at your website first. After that you get a proposal that shows what we would do, in what order and what it costs.',
    },
    {
      question: 'What is AI SEO, and do I need it?',
      answer:
        'AI SEO helps tools like ChatGPT, Gemini and Google’s AI Overviews understand your business and mention it. It builds on good SEO: clear facts, useful pages and mentions people trust. If your customers ask AI before they buy, it is worth starting now.',
    },
    {
      question: 'Can you guarantee the first place on Google?',
      answer:
        'No, and nobody honestly can. Google decides the order, and it changes all the time. What we can promise is the work: a clear plan, fixes in the right order and open reports, so you always see what moved and why.',
    },
    {
      question: 'Should I choose SEO or Google Ads?',
      answer:
        'Ads can bring visitors this week, but they stop when the budget stops. SEO takes longer and keeps working after a page is published. Many businesses use both: ads for quick inquiries, and SEO to depend less on paid clicks over time.',
    },
    {
      question: 'Do you work with businesses like mine?',
      answer:
        'We work with small businesses, B2B companies and enterprises. Our industries include law firms, healthcare, real estate, hospitality, crypto, online stores, licensed casinos and local trades. If yours is not on the list, ask us, and we will tell you honestly if we are a good fit.',
    },
  ] satisfies Question[] as Question[],
  more: { text: 'Your question is not here?', button: 'Ask us' },
};
