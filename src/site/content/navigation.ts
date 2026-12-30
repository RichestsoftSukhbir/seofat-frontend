import type { IconName } from '@/site/ui/icon-names';

/** Main menu: used by the header and the phone menu. */
export type NavGroup = {
  label: string;
  /** CTA card in the dropdown. Its headline and line follow the link under the pointer; `line` shows before that. */
  card: {
    color: 'sun' | 'coral' | 'sky' | 'white';
    icon: IconName;
    line: string;
    button: string;
    /** Path of a short silent loop, e.g. '/assets/videos/menu/seo.mp4'. Until then the icon is shown. */
    video?: string;
  };
  /** The card shows the line and the icon of the link under the pointer. */
  links: [label: string, href: string, line: string, icon: IconName][];
};

export const navigation: NavGroup[] = [
  {
    label: 'SEO Services',
    card: { color: 'sun', icon: 'search-01', line: 'Pick a service, or let us tell you which one you need.', button: 'Plan my SEO' },
    links: [
      ['Enterprise SEO Services', '/enterprise-seo/', 'Thousands of pages, one clear order of work.', 'building-03'],
      ['Digital Marketing Services', '/digital-marketing-services/', 'Search, ads and content pulling the same way.', 'megaphone-01'],
      ['Managed SEO Services', '/managed-seo-services/', 'We run it. You read the report.', 'dashboard-speed-01'],
      ['Local SEO Services', '/local-seo-services/', 'Be there when someone nearby is ready to call.', 'location-01'],
      ['Ecommerce SEO', '/ecommerce-seo-services/', 'Shoppers search before they shop.', 'shopping-cart-01'],
      ['SEO Consultation Services', '/seo-consultation-services/', 'A straight answer before you spend more.', 'bubble-chat-question'],
      ['Automation Marketing', '/marketing-automation-agency/', 'Follow-ups that never forget.', 'workflow-circle-01'],
      ['Reseller SEO Services', '/reseller-seo-services/', 'You sell it. We do the work.', 'agreement-01'],
      ['Locksmith SEO Services', '/locksmith-seo-services/', 'Locked out now means searching now.', 'key-01'],
      ['ORM Services', '/orm-services/', 'People look you up. Know what they find.', 'star-award-01'],
      ['Plastic Surgeon SEO', '/plastic-surgeon-seo/', 'Patients research for months. Be there early.', 'scan-face'],
      ['GMB SEO Services', '/gmb-seo-services/', 'Your map listing is your second front door.', 'store-location-01'],
      ['Content Marketing Services', '/content-marketing-services/', 'Pages worth reading get found.', 'content-writing'],
      ['SEO For Small Business', '/small-business-seo-services/', 'Small budget? Then order matters more.', 'store-01'],
      ['Multilanguage SEO', '/multilanguage-seo/', 'Translated is not the same as found.', 'translate'],
      ['Technical SEO Services', '/technical-seo-services/', 'Fix what Google trips over.', 'wrench-01'],
      ['Boutique SEO', '/boutique-seo-agency/', 'Fewer clients. Closer attention.', 'crown'],
      ['SEO For Tradies', '/seo-for-tradies/', 'You do the job. We help the phone ring.', 'hammer'],
      ['Outsource SEO', '/seo-outsourcing-india/', 'An SEO team without the hiring.', 'user-group'],
      ['White Label SEO Services', '/white-label-seo-services/', 'Our work. Your name on it.', 'tag-01'],
      ['White Label Digital Marketing', '/white-label-digital-marketing/', 'Say yes to more clients.', 'mask-theater-01'],
    ],
  },
  {
    label: 'Industries',
    card: { color: 'coral', icon: 'store-04', line: 'Your customers search in their own words. We learn them.', button: 'Plan my market' },
    links: [
      ['Casino', '/seo-for-casino/', 'For licensed operators, when ads are off the table.', 'cards-01'],
      ['Adult SEO', '/adult-seo-services-agency/', 'Ads say no. Search is still open.', 'fire'],
      ['Lawyer', '/lawyer-seo-services/', 'Be found before the other firm picks up.', 'justice-scale-01'],
      ['Hospitality', '/hospitality-seo-agency/', 'More direct bookings, fewer commissions.', 'hotel-bell'],
      ['Crypto', '/crypto-seo-agency/', 'Trust first. Traffic second.', 'bitcoin-01'],
      ['Education', '/education-marketing-services/', 'Students compare. Be on the shortlist.', 'mortarboard-01'],
      ['Healthcare', '/healthcare-seo-services/', 'Careful content for careful decisions.', 'stethoscope'],
      ['Real Estate', '/real-estate-seo/', 'From first search to final viewing.', 'real-estate-01'],
      ['Dental', '/dental-seo-services/', 'Fill the chair from the map.', 'dental-tooth'],
      ['Plumbing', '/plumbing-seo-services/', 'A burst pipe never scrolls to page two.', 'gas-pipe'],
      ['Roofing', '/roofing-seo-services/', 'When it leaks, they search.', 'house-01'],
      ['Carpet Cleaning', '/seo-for-carpet-cleaning/', 'Red wine happens. Be the first result.', 'vacuum-cleaner'],
      ['Automotive', '/automotive-seo-agency/', 'Buyers search long before the test drive.', 'car-01'],
      ['PPC', '/ppc-services/', 'Pay for buyers, not for browsers.', 'cursor-pointer-01'],
      ['Ecommerce Social Media', '/ecommerce-social-media-ads/', 'Stop the scroll. Start the cart.', 'shopping-bag-favorite'],
      ['Ecommerce PPC', '/ecommerce-ppc-agency/', 'Every click should know its cost.', 'coins-01'],
      ['Ecommerce Digital Marketing', '/ecommerce-digital-marketing/', 'One plan for every channel you sell on.', 'package-01'],
      ['Social Media Advertising', '/social-media-ads-agency/', 'Show up before they start searching.', 'thumbs-up'],
    ],
  },
  {
    label: 'AI SEO',
    card: { color: 'sky', icon: 'ai-magic', line: 'People ask AI now. Does it mention you?', button: 'Ask about AI' },
    links: [
      ['AI and SEO', '/ai-seo-agency/', 'Be the brand the answer mentions.', 'ai-search'],
      ['AI Consulting', '/ai-consulting-services/', 'Find out where AI helps, and where it won’t.', 'ai-brain-01'],
      ['AI & GPT', '/ai-solutions/', 'Put AI to work on the boring parts.', 'ai-chat-01'],
    ],
  },
  {
    label: 'Lead Generation',
    card: { color: 'white', icon: 'magnet-01', line: 'Traffic is nice. Inquiries pay the bills.', button: 'Plan my leads' },
    links: [
      ['Lead Generation Services', '/lead-generation-services/', 'Tell us your field. We find the people.', 'magnet-01'],
      ['Healthcare Lead Generation', '/healthcare-lead-generation/', 'Reach patients who are ready to book.', 'hospital-01'],
      ['Education Lead Generation', '/education-lead-generation/', 'Inquiries from students who mean it.', 'school'],
      ['Lawyer Lead Generation', '/lawyer-lead-generation/', 'Cases you want, not just calls.', 'legal-hammer'],
      ['Real Estate Lead Generation', '/real-estate-lead-generation/', 'Buyers and sellers, before the listing.', 'real-estate-02'],
      ['Lead generation Packages', '/lead-generation-packages/', 'Pick a size. Know what’s inside.', 'package-open'],
    ],
  },
];
