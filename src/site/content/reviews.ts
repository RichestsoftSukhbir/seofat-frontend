export type Review = { quote: string; name: string; role: string };

export const reviews = {
  title: ['What clients *say*'],
  /** True while the cards below are placeholders: every card then shows a "Sample" label. Set to false with real reviews. */
  sample: false,
  /** Only real reviews from real clients, in their own words and with their permission. */
  items: [
    { quote: 'A client’s own words go here. The best reviews start with the problem: what was not working before they came to us, and why they decided to change something.', name: 'Client name', role: 'Job title, Company' },
    { quote: 'A review about the work goes here. What did we fix or write, how did we explain it, and how was it to work with the team from week to week?', name: 'Client name', role: 'Job title, Company' },
    { quote: 'A review about the result goes here. More calls, more bookings or better customers, with a real number if the client is happy to share one.', name: 'Client name', role: 'Job title, Company' },
    { quote: 'A review from a local business goes here. How do customers find them now on Google and Maps, and what do those customers say when they call?', name: 'Client name', role: 'Job title, Company' },
    { quote: 'A review about AI search goes here. Do customers now mention that ChatGPT or Google’s AI answers sent them, and what changed after that?', name: 'Client name', role: 'Job title, Company' },
    { quote: 'A review from a long-term client goes here. Why have they stayed, and what would they tell another business owner who is thinking about it?', name: 'Client name', role: 'Job title, Company' },
  ] satisfies Review[] as Review[],
};
