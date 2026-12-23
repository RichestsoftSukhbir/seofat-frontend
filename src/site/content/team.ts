export type TeamBadge = {
  role: string;
  /** On the back of the badge. */
  text: string;
  /** Person cut out of the background, black and white, 680 x 694, head about half as wide as the picture. */
  image: string;
  /** The real person, as soon as there is one, together with their own portrait. Never put a name on a generated face. */
  name?: string;
};

/** GENERATED FACES, only for the design. Nobody here is real: replace them with portraits of the real team before the site goes live. */
const photo = (file: string) => `/assets/images/team/${file}.avif`;

export const team = {
  title: ['Five skills,', 'one *fat* team'],
  lead: 'Good SEO is never one person’s job. These are the skills that work on your website together. For US businesses that means American English, the searches Americans really type, and pages that feel local from New York to Phoenix.',
  hint: 'Pull a badge, throw it, or tap it to turn it around.',
  hintTouch: 'Swipe to meet the next one. Tap a badge to turn it around.',
  button: 'Work with our team',
  /** Logo from amazeconference.com. Year and sponsor level are not confirmed yet, so neither is mentioned. */
  sponsor: { label: 'Proud sponsor', name: 'Amaze Conference', text: 'The SEO and AI visibility conference', logo: '/assets/images/team/amaze-logo.avif', href: 'https://amazeconference.com/' },
  badges: [
    { role: 'SEO strategist', text: 'Finds out where your next customers search and what stands in the way. You get a clear plan: what comes first, what can wait and why.', image: photo('seo-strategist') },
    { role: 'Content writer', text: 'Turns the questions your customers ask into pages they want to read, in the words they use themselves, not in marketing language.', image: photo('content-writer') },
    { role: 'Web developer', text: 'Makes your site fast, tidy and easy for Google to read. Fixes what is broken without breaking what already works.', image: photo('web-developer') },
    { role: 'Link builder', text: 'Gets your name onto websites your customers and Google already trust, one honest conversation at a time.', image: photo('link-builder') },
    { role: 'Ads specialist', text: 'Brings in inquiries while your rankings grow, and stops paying for the clicks that never turn into customers.', image: photo('ads-specialist') },
  ] satisfies TeamBadge[] as TeamBadge[],
};
