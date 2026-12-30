import { shownReviews } from '@/site/content/reviews';
import type { LeadsContent } from '../types';

const services = (file: string) => `/assets/images/services/${file}.avif`;
const industries = (file: string) => `/assets/images/industries/${file}.avif`;
const journey = (file: string) => `/assets/images/journey/${file}.avif`;
const scenes = (file: string) => `/assets/images/scenes/${file}.avif`;

/** The reviews that talk about leads; those of the adult pages do not belong here. */
const voices = shownReviews().filter(({ role }) => !/adult|cam /i.test(role));

/**
 * seofat.com/lead-generation-services/: the main page of the lead generation pages. A ringing phone, fished out of a sea of strangers.
 * These words are our own, so they can be changed. The promises (exclusive, checked, dashboard, first leads in 24 to 48 hours) are those of the packages page.
 */
export default {
  sections: [
    {
      type: 'hero',
      before: ['Lead generation services'],
      title: ['that make your', 'phone ring'],
      more: [],
      image: scenes('phone-angler'),
      color: '#02248a',
      middle: 1,
      low: true,
      action: { label: 'Get my lead plan', href: '/contact-us/' },
    },
    {
      type: 'statement',
      title: '',
      color: '#02248a',
      texts: [
        'Traffic does not pay salaries. Conversations do. SEOFAT is a lead generation agency that finds people who already need what you sell, checks that they fit, and passes them to you while they are still interested.',
        'We work by industry, because a patient, a student and a managing director never say yes for the same reason.',
      ],
      points: ['Leads that are only yours', 'Checked before you get them', 'Sent straight to your CRM', 'A live dashboard for every campaign'],
      action: { label: 'See the packages', href: '/lead-generation-packages/' },
    },
    {
      type: 'counters',
      title: 'One team *behind every lead*',
      items: [
        { value: '1000+', label: 'Projects delivered' },
        { value: '10+', label: 'Years of experience' },
        { value: '8', label: 'Services that work together' },
        { value: '1', label: 'Team that runs them all' },
      ],
    },
    {
      type: 'around',
      image: scenes('lime-lamp'),
      title: 'What our lead generation *services include*',
      text: 'A lead needs more than an ad. It needs the right promise, a page that is easy to answer, someone who checks it and a quick call back. We look after everything up to the call.',
      items: [
        { title: 'A plan for your field', text: 'We start with your best customers: who they are, what they typed before they found you and what almost stopped them. The plan is built on that, not on a template.' },
        { title: 'A clear definition of a lead', text: 'Before anything goes live, we write down together what counts as a lead: place, need, budget, role and timing. Whoever does not fit is not counted.' },
        { title: 'Campaigns and pages', text: 'We write, design and build the ads, landing pages and forms, and keep testing them. Short forms, plain words and a phone number people can see.' },
        { title: 'Checks before delivery', text: 'Fake names, double entries and people outside your area are sorted out first. Your team should call customers, not wrong numbers.' },
        { title: 'Delivery to your CRM', text: 'New leads land in your CRM or inbox as they arrive, with their source and what they asked for, so the first call starts in the middle of the conversation.' },
        { title: 'Reports you can read', text: 'You see how many leads came in, where they came from and what each one cost. Then we tell you in plain words what we will change next.' },
      ],
      action: { label: 'Talk to our team', href: '/contact-us/' },
    },
    {
      type: 'industries',
      title: ['Every field', 'has its *own yes.*'],
      lead: 'This is what we do differently: we build lead generation around one industry at a time. The words people search, the questions on the form, the rules for the ads and the moment to call all change with the field.',
      cube: [
        { name: 'Healthcare leads', text: 'Patients choose with care, and so should your marketing. We bring clinics, dentists and hospitals people who ask for an appointment, by treatment and by area, and keep forms down to what your front desk needs to call back.', href: '/healthcare-lead-generation/', searches: ['dentist open saturday', 'skin doctor near me', 'knee specialist cost'], image: industries('health-care') },
        { name: 'Law firm leads', text: 'The right case matters more than a full inbox. We target by practice area and location, write claims you can stand behind and sort out what your firm does not take, before it costs your intake team an afternoon.', href: '/lawyer-lead-generation/', searches: ['injury lawyer near me', 'free legal consultation', 'lawyer for a contract'], image: industries('law-books') },
        { name: 'Real estate leads', text: 'Many people look at houses and few are ready to move. We look for the searches that show a plan, such as a valuation, a street or a price range, and ask about timing before we hand anyone over to your agents.', href: '/real-estate-lead-generation/', searches: ['what is my house worth', 'sell my house fast', 'homes under 400k'], image: industries('real-estate') },
        { name: 'Education leads', text: 'Students compare for months and decide in a week. We plan around your programs and intake dates, answer the questions they and their parents ask, and send your admissions team inquiries for courses you really offer.', href: '/education-lead-generation/', searches: ['nursing degree online', 'mba without gmat', 'college open day'], image: industries('book-apple') },
        { name: 'B2B leads', text: 'In B2B, several people have to say yes. We define the companies and roles you sell to, reach them through search, LinkedIn and useful content, and hand over contacts who asked for a call, a demo or a quote.', href: '/lead-generation-packages/', searches: ['payroll software demo', 'it support for offices', 'crm for small teams'], image: industries('phone-call') },
        { name: 'Casino and iGaming', text: 'Ad rules are strict here, so search does most of the work. We help licensed operators and their partners reach adults in the markets they are allowed to serve, with clear license details and responsible gambling wording.', href: '/seo-for-casino/', searches: ['licensed online casino', 'casino payout time', 'is this casino legit'], image: industries('poker-table') },
      ],
      moreTitle: 'Your field is not on the cube?',
      moreText: 'The method stays the same: learn who buys, agree on what a lead is, then build. These pages show how we work with other industries.',
      more: [
        ['Dental', '/dental-seo-services/'],
        ['Automotive', '/automotive-seo-agency/'],
        ['Roofing', '/roofing-seo-services/'],
        ['Plumbing', '/plumbing-seo-services/'],
        ['Hospitality', '/hospitality-seo-agency/'],
        ['Crypto', '/crypto-seo-agency/'],
      ],
    },
    {
      type: 'statement',
      title: 'What is lead generation?',
      color: '#151923',
      texts: [
        'Lead generation is the work of turning strangers into people your sales team can call. A lead is someone who fits your business, has shown interest and has left a way to reach them.',
        'It starts with being found, goes on with a reason to answer and ends with a name, a need and a phone number. Everything before that is attention. Everything after it is sales.',
      ],
    },
    {
      type: 'cards',
      title: 'Four kinds of leads, *four ways to answer*',
      text: 'Not everybody who raises a hand wants to buy today. When you know which kind of lead is in front of you, you know whether to send an email or pick up the phone.',
      items: [
        { title: 'Marketing qualified', text: 'They downloaded your guide, joined a webinar or came back to the same page twice. They are interested, but not ready for a sales call. Send something useful and stay in touch.', image: journey('get-seen') },
        { title: 'Sales qualified', text: 'They asked for a price, a date or a call, and they fit what you do. This is the lead that should never wait until tomorrow. Call while the page is still open.', image: journey('get-sale') },
        { title: 'Product qualified', text: 'They tried the free version, the sample or the demo, and they use it. They know what you sell, so skip the introduction and show them what the next step adds.', image: journey('get-chosen') },
        { title: 'Service qualified', text: 'They are your customers already, and they asked your support team about more. It is the easiest sale in the building, as long as somebody passes the question on.', image: journey('keep-them') },
      ],
    },
    {
      type: 'sides',
      title: '*Inbound* and *outbound* lead generation',
      items: [
        { title: 'Inbound', text: 'Your customers come to you. They search, read, compare and fill in your form, because your page answered their question. Inbound takes time to build, but a page that ranks can keep bringing leads long after it was written. It works best when people already know that they need something.', image: services('local-seo') },
        { title: 'Outbound', text: 'You start the conversation. We choose the companies, roles or audiences you want, then reach them with ads, LinkedIn and email that respects consent and opt-out rules. Outbound is quicker to start and easy to aim, which helps when your offer is new or your buyers are few.', image: services('lead-generation') },
      ],
      end: 'Most businesses need both: outbound for this month, inbound for next year. We decide the mix with you, by field, by budget and by how many calls your team can really make.',
      action: { label: 'Find my mix', href: '/contact-us/' },
    },
    {
      type: 'scene',
      image: scenes('phone-tray'),
      color: '#023d2a',
      dark: true,
      title: 'Your next customer is calling',
      texts: ['Tell us what you sell and who you want to hear from. We will show you where these people are looking, and what it would take to reach them.'],
      action: { label: 'Get my lead plan', href: '/contact-us/' },
    },
    {
      type: 'services',
      title: ['Eight ways', 'to a *good lead.*'],
      lead: 'No channel is the right one for everybody. We pick the few that suit your field, let them help each other, and stop paying for the ones that only bring clicks.',
      list: [
        { name: 'SEO', line: 'The best lead looks for you. We fix what holds your website back and build pages for searches that show a need, so inquiries can keep coming when no ad is running.', href: '/technical-seo-services/', image: services('technical-seo') },
        { name: 'PPC ads', line: 'Ads can start this week. We bid on searches that sound like a customer, send them to a page made for that search and cut the clicks that bring you nothing.', href: '/ppc-services/', image: services('ppc-ads') },
        { name: 'Local search', line: 'People nearby want someone now. We look after your Google Business Profile, local pages and reviews, so the call can come straight from the map.', href: '/local-seo-services/', image: services('local-seo') },
        { name: 'AI search', line: 'Buyers ask ChatGPT and Gemini who to call. We make your facts, pages and mentions clear, so AI tools have good reasons to name your business.', href: '/ai-seo-agency/', image: services('ai-seo') },
        { name: 'Content', line: 'A good answer earns a phone number. We write guides, comparisons and service pages about the questions people have just before they decide.', href: '/content-marketing-services/', image: services('content-marketing') },
        { name: 'Landing pages', line: 'One page, one promise, one button. We design and test pages with short forms and visible phone numbers, so more of your visitors turn into leads.', href: '/contact-us/', image: services('lead-generation') },
        { name: 'Lead nurturing', line: 'Not now is not no. Emails, reminders and lead scores keep you in touch, and tell your team when somebody is ready to talk.', href: '/marketing-automation-agency/', image: services('marketing-automation') },
        { name: 'Reputation', line: 'People look you up before they call. We help you earn and answer reviews, so what they find makes the call easier and not harder.', href: '/orm-services/', image: services('online-reputation') },
      ],
    },
    {
      type: 'board',
      first: {
        title: 'Every lead on *one screen*',
        text: 'No waiting for the report at the end of the month. In your dashboard you see each lead when it comes in, the campaign that brought it, whether we have checked it and what happened next.',
      },
      second: {
        title: 'Know what a *good lead costs*',
        text: 'Ten cheap leads can cost more than one good one. The dashboard compares channels by quality and by price, so the budget moves to what brings customers, and you can see why we moved it.',
      },
      columns: ['Lead', 'Source', 'Status', 'Quality'],
      stages: ['Came in', 'Checked', 'Sent to sales'],
      rows: [
        ['Dental clinic', 'Local search'],
        ['Law firm', 'Paid search'],
        ['Home valuation', 'Landing page'],
        ['MBA program', 'Social ads'],
        ['Software demo', 'LinkedIn'],
        ['Private clinic', 'Paid search'],
      ],
      views: [
        { name: 'Channels', by: 'sources' },
        { name: 'Quality', by: 'source-quality' },
        { name: 'Cost per lead', by: 'source-cost' },
      ],
      action: { label: 'Ask for a walkthrough', href: '/contact-us/' },
    },
    {
      type: 'score',
      title: 'Lead scoring: *who to call first*',
      text: 'If everybody is urgent, nobody is. Lead scoring gives points for what people tell you and what they do, so your team starts the day with the person who is closest to a yes.',
      items: [
        { title: 'Who they are', text: 'Place, role, company size or the service they need. Points for a fit, none for a wrong area.' },
        { title: 'What they do', text: 'Reading the price page says more than reading the blog. Asking for a call says the most.' },
        { title: 'What it looked like before', text: 'We compare with leads that became customers, and give more weight to the signs they share.' },
        { title: 'All of it together', text: 'A mix usually works best. We keep tuning it with what your sales team tells us.' },
      ],
      card: 'One lead, five signals',
      signals: [
        ['Lives in your area', 15],
        ['Came from a service search', 20],
        ['Read the price page', 15],
        ['Left a phone number', 20],
        ['Asked for a call this week', 30],
      ],
      names: ['Not yet', 'Stay in touch', 'Call now'],
    },
    {
      type: 'split',
      image: scenes('phone-plant'),
      color: '#3e0109',
      title: 'Lead nurturing keeps them *warm*',
      text: 'Some people ask today and buy in spring. If nobody writes to them in between, they buy from whoever does. We build the follow-up, so you are still there when the time is right.',
      items: [
        { title: 'A first answer right away', text: 'A short message that confirms the request and says who will call and when. It takes a minute to set up and stops people from asking the next company.' },
        { title: 'Useful emails, not reminders', text: 'Answers to what people usually ask next: prices, dates, what to bring, how it works. Each email gives something before it asks for something.' },
        { title: 'Different paths for different people', text: 'Someone who compared prices gets other messages than someone who read a guide. The field, the need and the last click decide what comes next.' },
        { title: 'A sign for your sales team', text: 'When a quiet lead comes back and reads the price page again, your team gets a note. That is the moment to call, not a week later.' },
      ],
      action: { label: 'See marketing automation', href: '/marketing-automation-agency/' },
    },
    {
      type: 'journey',
      title: ['From stranger', 'to *signature.*'],
      lead: 'Our lead generation process has seven steps. You always know which one we are in, what we need from you and what comes next.',
      steps: [
        { title: 'Learn your field', customer: 'Not looking yet', text: 'We talk to you and your sales team, look at your last good customers and at what your competitors promise. Then we agree on who we are looking for, where they are and what counts as a lead.', work: ['Buyer profile', 'Competitors', 'Lead definition'], image: journey('get-seen'), focus: ['52% 0%', '55% 50%'] },
        { title: 'Get found', customer: 'Searching', text: 'We choose the channels that suit your field and go live with the first campaigns. Depending on your market and package, first leads usually arrive within 24 to 48 hours of launch. SEO takes longer and lasts longer.', work: ['SEO', 'Ads', 'Outreach'], image: journey('get-chosen'), focus: ['58% 50%', '58% 50%'] },
        { title: 'Win the click', customer: 'Asking', text: 'Every campaign gets a page that keeps the promise of the ad. One offer, a short form, a phone number and an answer to the biggest doubt. Then we test what makes more people write to you.', work: ['Landing pages', 'Forms', 'Call tracking'], image: journey('get-sale'), focus: ['79% 50%', '75% 40%'] },
        { title: 'Check and score', customer: 'Waiting for you', text: 'We check the details, take out fakes and double entries, and see if the lead fits what we agreed on. What is left gets a score, so your team knows where to begin.', work: ['Verification', 'Lead scoring', 'Segments'], image: '/assets/images/rules/paper-stack.avif', focus: ['50% 50%', '70% 50%'] },
        { title: 'Hand it over', customer: 'Ready to talk', text: 'The lead goes to your CRM or inbox as soon as it is checked, with its source and its question. It is yours alone. We do not sell the same person to three companies.', work: ['CRM', 'Alerts', 'Exclusive leads'], image: scenes('cloche-laptop'), focus: ['92% 40%', '80% 30%'] },
        { title: 'Follow up', customer: 'Thinking it over', text: 'Whoever is not ready today gets useful emails and reminders. Your team sees when somebody comes back, and picks up the talk where it stopped.', work: ['Emails', 'Reminders', 'Retargeting'], image: '/assets/images/rules/shop-door.avif', focus: ['50% 60%', '50% 62%'] },
        { title: 'Learn from the sale', customer: 'Buying', text: 'You tell us which leads became customers. We look at what they had in common, move the budget there and start the next round a little smarter than the last.', work: ['Reports', 'A/B testing', 'Budget'], image: journey('keep-them'), focus: ['63% 0%', '65% 30%'] },
      ],
    },
    {
      type: 'split',
      image: scenes('kangaroo-suit'),
      color: '#001e28',
      flip: true,
      title: 'B2B and B2C leads need *different patience*',
      text: 'A company takes months and four signatures. A family with a leaking roof takes ten minutes. Same goal, very different campaigns.',
      items: [
        {
          title: 'B2B lead generation',
          parts: [
            ['Who decides', 'A small group with different worries. The user wants it to be easy, the manager wants results and finance wants a number.'],
            ['How we reach them', 'Search, LinkedIn, comparison pages and content that helps your contact convince the others.'],
            ['What a lead is', 'The right role in the right company, asking for a call, a demo or a quote.'],
          ],
        },
        {
          title: 'B2C lead generation',
          parts: [
            ['Who decides', 'One person or one family, often on a phone, often today.'],
            ['How we reach them', 'Local search, maps, ads and short landing pages with the phone number at the top.'],
            ['What a lead is', 'Someone nearby who asks for an appointment, a visit or a price.'],
          ],
        },
      ],
      action: { label: 'Compare the packages', href: '/lead-generation-packages/' },
    },
    {
      type: 'opening',
      shape: 'circle',
      image: scenes('heart-magnet'),
      color: '#98c3e6',
      base: '#001e28',
      accent: '#151923',
      light: true,
      title: 'What changes when leads come in steadily',
      text: 'Referrals are lovely, but you cannot plan with them. This is what a steady flow of the right people does for a business.',
      items: [
        { title: 'You can plan', text: 'You know roughly what comes in, so you know when to hire and what to order.' },
        { title: 'Sales can sell', text: 'Your team spends the day talking to people who asked, not looking for them.' },
        { title: 'You get to choose', text: 'With enough inquiries, you can take the work that suits you.' },
        { title: 'The budget makes sense', text: 'Every lead has a source and a price, so you see what is worth more money.' },
        { title: 'Quiet months hurt less', text: 'Follow-ups bring back people from spring when autumn is slow.' },
      ],
      action: { label: 'Start with a talk', href: '/contact-us/' },
    },
    {
      type: 'compare',
      title: 'Us, your own team or *a typical agency*',
      text: 'All three can work. This is how they usually differ, so you can choose what suits you.',
      ways: ['SEOFAT', 'In-house team', 'Typical agency'],
      rows: [
        ['Start', 'A team that already works together. Campaigns start when the plan is agreed.', 'You hire, train and buy the tools first.', 'Often quick, often with the same plan for everybody.'],
        ['Your field', 'Built around one industry, its searches and its rules.', 'Knows your business best. New channels take time to learn.', 'Depends on who gets your account.'],
        ['The leads', 'Checked before delivery and never shared.', 'Yours alone. Checking takes your team’s time.', 'Ask if they are checked, and if anybody else gets them.'],
        ['What you see', 'A live dashboard with source, status and quality.', 'Whatever your own tools can show.', 'Usually a monthly report.'],
        ['Cost', 'A quote for your field, places and number of leads.', 'Salaries, tools and ad budget, in busy and quiet months.', 'A retainer, sometimes with a long contract.'],
      ],
    },
    {
      type: 'rules',
      title: ['Three things', 'you *won’t get*'],
      list: [
        { not: 'Bought lists', title: 'People who asked', text: 'A list of addresses is not a list of customers. Our leads come from people who searched, clicked, answered or called, and who know why you are getting in touch.', image: '/assets/images/rules/green-tower.avif' },
        { not: 'Shared leads', title: 'Yours alone', text: 'When three companies call the same person, the cheapest one wins. A lead from your campaign goes to you and to nobody else, so you can talk about the work and not only the price.', image: '/assets/images/rules/shop-door.avif' },
        { not: 'Big numbers', title: 'Good conversations', text: 'Five hundred names look great in a report and terrible in a calendar. We count the leads that fit what we agreed on, and we tell you when a campaign does not bring them.', image: '/assets/images/rules/paper-stack.avif' },
      ],
    },
    {
      type: 'plans',
      object: '/assets/images/fly/lime-box.avif',
      title: 'Lead generation *packages*',
      text: 'Three sizes, one way of working. The price depends on your field, your places and the number of leads you can handle, so you get a quote for your business instead of a number that fits nobody.',
      plans: [
        { name: 'Basic', for: 'For young companies that want their first steady leads.', points: ['Verified leads', 'CRM integration', 'Campaign tracking', 'Live dashboard', 'Email support'], action: { label: 'Ask for a quote', href: '/contact-us/' } },
        { name: 'Moderate', for: 'For growing teams that need more leads and closer aim.', points: ['Everything in Basic', 'Finer targeting', 'Checks in several steps', 'Detailed reports', 'Budget optimization', 'Dedicated consultant'], action: { label: 'Ask for a quote', href: '/contact-us/' } },
        { name: 'Elite', for: 'For larger companies with several places or offers.', points: ['Everything in Moderate', 'Campaigns on several channels', 'CRM automation', 'Compliance checks', 'Dedicated account manager', 'Weekly reports'], action: { label: 'Ask for a quote', href: '/contact-us/' } },
      ],
    },
    ...(voices.length >= 5 ? [{ type: 'voices' as const, title: 'What clients say about *their leads*', items: voices }] : []),
    {
      type: 'faq',
      title: 'Lead generation *questions*',
      questions: [
        { question: 'What does a lead generation agency do?', answer: 'It finds people who may need your product or service, gets them to leave their details and passes them to your sales team. At SEOFAT that includes the plan, the campaigns, the landing pages, the checks, the delivery to your CRM and a dashboard where you can follow it all.' },
        { question: 'How fast will I get the first leads?', answer: 'With paid campaigns, the first prospects typically arrive within 24 to 48 hours of launch, depending on your package and market. SEO and content need several months, but they can keep working without paying for every click. That is why we often start with both.' },
        { question: 'How much do lead generation services cost?', answer: 'It depends on your industry, your locations, how many leads you want and how strict the definition of a lead is. We look at these first and then send you a quote. You can compare what is inside Basic, Moderate and Elite on our packages page.' },
        { question: 'Are the leads exclusive?', answer: 'Yes. Leads from your campaigns are delivered to you only. We do not resell them or share them with other companies.' },
        { question: 'What makes a lead qualified?', answer: 'You and we write that down before the start. Usually it is a mix of place, need, budget, role and timing, plus contact details that work. A lead that does not meet the definition is not counted as qualified.' },
        { question: 'Which industries do you work with?', answer: 'Our own lead generation pages cover healthcare, law firms, real estate and education. We also work for B2B and SaaS companies, and use search for licensed casino and iGaming brands. If your field is not here, ask us. We will say so if we are not the right team.' },
        { question: 'What is the difference between inbound and outbound lead generation?', answer: 'Inbound means that people find you, through search, maps, content or AI answers. Outbound means that you reach out to them, with ads, LinkedIn or email. Inbound builds up over time, outbound starts faster. Many businesses do best with a mix.' },
        { question: 'Do I need a CRM to work with you?', answer: 'No, but it helps. We can send leads to your inbox, and connect them to a CRM when you have one, so nobody gets forgotten and you can see which leads became customers.' },
      ],
    },
    { type: 'contact', title: 'Who should call you?', texts: ['Tell us your field, your area and the customer you would like ten more of. We will come back with a first idea of where to find them.'], button: 'Get my lead plan' },
  ],
} satisfies LeadsContent;
