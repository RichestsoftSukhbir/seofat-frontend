export type JourneyContent = { title: string[]; lead: string; steps: Step[] };

export type Step = {
  title: string;
  /** What the customer is doing at this moment. Stands beside the bar. */
  customer: string;
  text: string;
  /** What we do in this step. */
  work: string[];
  /** Wide photo (16:9). On large screens the text lies on its left part. */
  image: string;
  /** Part of the photo that stays visible, as a CSS object-position: [phone, desktop]. */
  focus: [string, string];
};

const photo = (file: string) => `/assets/images/journey/${file}.avif`;

/** The four steps come from the funnel on the live seofat.com homepage. */
export const journey = {
  title: ['From search', 'to *sale.*'],
  lead: 'A ranking is not the goal. A customer is. This is how our SEO strategy takes people from their first search to a sale, and back again.',
  steps: [
    {
      title: 'Get seen.',
      customer: 'Searching',
      text: 'Nobody picks a business they never find. We start with keyword research and technical SEO, then build the pages and content that can bring your business up in Google, on maps and in AI answers.',
      work: ['SEO', 'Content', 'Brand stories'],
      image: photo('get-seen'),
      focus: ['52% 0%', '55% 50%'],
    },
    {
      title: 'Get chosen.',
      customer: 'Comparing',
      text: 'People open a few tabs and keep one. Clear service pages, helpful email and well-aimed ads bring them back to yours, and show why you are the safer choice while they compare.',
      work: ['PPC ads', 'Social media', 'Email'],
      image: photo('get-chosen'),
      focus: ['58% 50%', '58% 50%'],
    },
    {
      title: 'Get the sale.',
      customer: 'Buying',
      text: 'Traffic alone pays nothing. We look at where visitors stop, then improve landing pages, forms and calls to action, and test the changes, so more of your visits can turn into calls, bookings and orders.',
      work: ['Landing pages', 'A/B testing', 'Conversion work'],
      image: photo('get-sale'),
      focus: ['79% 50%', '75% 40%'],
    },
    {
      title: 'Keep them.',
      customer: 'Coming back',
      text: 'Your best lead already knows you. We set up follow-ups, review requests and useful emails, so customers remember you, come back and recommend you to the next one.',
      work: ['Lead management', 'Follow-up emails', 'Customer retention'],
      image: photo('keep-them'),
      focus: ['63% 0%', '65% 30%'],
    },
  ] satisfies Step[] as Step[],
};
