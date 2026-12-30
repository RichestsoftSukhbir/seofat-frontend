import type { Review } from '@/site/ui/ReviewFan';

/**
 * One review of each landing page, word for word. Never change a client's words, and never put a face beside a name that is not this client.
 * `confirmed`: true once we know that a real client said this and allows us to show it. Until then the live website leaves it out.
 */
export const reviews = {
  title: ['What clients *say*'],
  items: [
    { quote: '“We tried many agencies before, but the quality of leads from SEOFAT is unmatched. Their dashboard makes it so easy to track everything in real time.”', name: 'James Miller', role: 'Marketing Manager, EdTech Startup', image: '/assets/images/reviews/work-laptop.avif', confirmed: false },
    { quote: '“SEOFAT transformed our pipeline. The exclusive leads were high-quality and ready to engage—our listing appointments rose 45% in two months.”', name: 'Laura Benson, Broker', role: 'Austin, TX', image: '/assets/images/reviews/new-home.avif', confirmed: false },
    { quote: '"SEOFAT has completely transformed the way we acquire clients. The leads are verified, relevant, and have significantly increased our consultation bookings."', name: 'John Matthews – Personal Injury Attorney', role: 'New York', image: '/assets/images/reviews/law-shelf.avif', confirmed: false },
    { quote: '“We saw a 62% increase in organic sales after SEOFAT restructured our site and content.”', name: 'Maya T.', role: 'Head of Growth, Adult Lingerie Store', image: '/assets/images/reviews/lace-shop.avif', confirmed: false },
    { quote: '“SEOFAT helped us connect with the right US-based patients and providers. Our appointments increased by 60% in just two months!”', name: 'Dr. Emily Johnson', role: 'Family Clinic, Texas', image: '/assets/images/reviews/clinic-care.avif', confirmed: false },
    { quote: '“Instead of generic data, SEOFAT gave us decision-maker contacts that mattered. Their packages are scalable, and the ROI-driven approach helped us close deals without wasting our budget.”', name: 'B2B Services – Michael Evans', role: 'SaaS Company CEO', image: '/assets/images/reviews/deal-shake.avif', confirmed: false },
    { quote: '“SEOFAT transformed our traffic in 3 months — discreet, professional, and results-driven.”', name: 'Alex R., Founder', role: 'Premium Cam Platform', image: '/assets/images/reviews/cam-lens.avif', confirmed: false },
  ] satisfies (Review & { confirmed: boolean })[],
};

/** Reviews that are not confirmed yet can only be seen where the previews are switched on, never on the live website. Only for the server. */
export const shownReviews = (): Review[] => reviews.items.filter(({ confirmed }) => confirmed || process.env.ENABLE_PREVIEW === 'true');
