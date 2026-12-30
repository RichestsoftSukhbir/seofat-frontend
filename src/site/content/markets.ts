export type Market = {
  name: string;
  title: string;
  text: string;
  /** Three short facts: when it is a lead, what we check, where we look. In the order of `labels`. */
  facts: [string, string, string];
  button: string;
  href: string;
  /** `wide`: 3:2 with the subject on the right. Otherwise upright, 2:3. `color`: the wall in the picture. */
  image: string;
  wide?: boolean;
  color: string;
};

const photo = (file: string) => `/assets/images/scenes/${file}.avif`;

/** Homepage: what we know about leads in every field. Each field has its own color and one person (or bear) who stands for it. */
export const markets = {
  title: ['Lead generation', 'for *your field.*'],
  lead: 'A patient, a student and a house hunter never push the same button. We are a lead generation agency that works by industry, so every campaign starts with who your buyer is and what makes a lead worth your time.',
  labels: ['It’s a lead if', 'We check', 'We look in'],
  all: { label: 'All lead generation services', href: '/lead-generation-services/' },
  list: [
    {
      name: 'Healthcare',
      title: 'Patients who want an appointment.',
      text: 'Health is personal, so we keep it careful. We reach people who look for a treatment you offer, close enough to come in, and ask only for what your front desk needs to call back.',
      facts: ['Someone asks for a time, a price or a specialist', 'Contact details, treatment and area', 'Local search, treatment pages and paid search'],
      button: 'See healthcare leads',
      href: '/healthcare-lead-generation/',
      image: photo('card-doctor'),
      wide: true,
      color: '#013a47',
    },
    {
      name: 'Law firms',
      title: 'Clients with a case you take.',
      text: 'A busy phone is no help if the cases are not yours. We target by practice area and location, keep every claim truthful, and sort out the wrong fits before they reach your intake team.',
      facts: ['Someone describes a case and asks for advice', 'Practice area, location and contact details', 'Search, practice area pages and paid campaigns'],
      button: 'See legal leads',
      href: '/lawyer-lead-generation/',
      image: photo('blind-justice'),
      color: '#3b1030',
    },
    {
      name: 'Real estate',
      title: 'Buyers and sellers who mean it.',
      text: 'Everybody likes looking at houses. Few are ready to move. We go after the searches that show a plan, such as a valuation, an area or a price, and pass on people you can call today.',
      facts: ['Someone wants a viewing or a valuation', 'Buying or selling, budget, area and timing', 'Local search, area pages and campaigns'],
      button: 'See real estate leads',
      href: '/real-estate-lead-generation/',
      image: photo('house-lady'),
      wide: true,
      color: '#6e1e11',
    },
    {
      name: 'Education',
      title: 'Students who are ready to apply.',
      text: 'Students compare for months and decide in a week. We build around your programs and intake dates, answer what they and their parents ask, and send your admissions team inquiries that match.',
      facts: ['Someone asks about a program or an open day', 'Program, intake date and contact details', 'Course pages, search and social ads'],
      button: 'See education leads',
      href: '/education-lead-generation/',
      image: photo('bear-student'),
      color: '#2b2e13',
    },
    {
      name: 'B2B',
      title: 'Decision-makers, not just emails.',
      text: 'In B2B, one good conversation beats a thousand addresses. We define the companies and roles you sell to, give them a reason to answer, and hand over people who can say yes.',
      facts: ['The right role asks for a call, a demo or a quote', 'Industry, company size, role and need', 'Search, LinkedIn and landing pages'],
      button: 'See lead packages',
      href: '/lead-generation-packages/',
      image: photo('kangaroo-suit'),
      color: '#001e28',
    },
  ] satisfies Market[] as Market[],
};
