/* Programmes shown in components/sections/Programmes.jsx.
   Names, links, summaries, durations and start months come from the programme pages on mastersunion.org
   (read 29 Dec 2026); undergraduate rounds, cohorts and closing dates from the live programme finder.
   Leave a field out when it isn't confirmed: the card then says "To be announced" or drops the line.

     deg, name   'BBA' + 'Finance & Economics'
     start       'YYYY-MM', used for sorting and shown as "Aug 2027"
     span        the duration as people read it;  months: the same as a number, for sorting
     img         the photo on the card, from the programme's own page where it has a clean one, otherwise from
                 another Masters' Union page. use wide photos, about 5:3.
                 focus: which part to keep if the edges are trimmed
     round, cohort, closes ('YYYY-MM-DD')   optional
     closed      true when applications are not open: the card links to the details instead of Apply */
const M = 'https://mastersunion.org';
const A = M + '/__l5e/assets-v1';
const I = 'https://images.mastersunion.link/uploads';
const UG = { round: 2, closes: '2027-02-24', start: '2027-08', span: '4 years', months: 48 };

export const CATEGORIES = [
  { id: 'undergraduate', name: 'Undergraduate',
    who: 'For students in Grade 11 & 12 ready to skip the textbook detour and start building.',
    items: [
      { ...UG, id: 'bba-tbm', img: I + '/22122025/v1/mob_img.webp', deg: 'BBA', name: 'Technology & Business Management', cohort: 5, href: M + '/ug-technology-and-business-management',
        text: 'Graduate with a career, not just a degree — outcomes, ventures and internships built in.' },
      { ...UG, id: 'bba-fin', img: I + '/22072025/v1/impactScroll3.webp', focus: '50% 20%', deg: 'BBA', name: 'Finance & Economics', cohort: 5, href: M + '/ug-finance-and-economics',
        text: 'Finance and economics taught by market practitioners, with live capital and real portfolios.' },
      { ...UG, id: 'bba-mkt', img: I + '/05122025/v1/card4Mob.webp', deg: 'BBA', name: 'Marketing', cohort: 5, href: M + '/ug-psychology-and-marketing',
        text: 'Consumer psychology, brand strategy and applied marketing with live industry projects.' },
      { ...UG, id: 'bt-ds', img: I + '/22122025/v1/Image20251222T154536.556.webp', focus: '50% 0%', deg: 'B.Tech', name: 'Data Science & AI', cohort: 3, href: M + '/ug-data-science-and-artificial-intelligence',
        text: 'Ship chatbots, agents and AI products with paying customers.' },
      { ...UG, id: 'bt-rob', img: A + '/c64c63b6-ae85-4503-b39a-7b2fc7822262/year1-1.jpg', deg: 'B.Tech', name: 'Robotics & AI', cohort: 3, href: M + '/ug-robotics-and-ai',
        text: 'Build, deploy and maintain a real robot, mentored by 200+ robotics operators.' },
      { ...UG, id: 'bt-cs', img: I + '/19022026/v1/Image23.webp', focus: '50% 0%', deg: 'B.Tech', name: 'Computer Science & AI', cohort: 3, href: M + '/ug-computer-science-and-ai',
        text: 'Ship software in your first term. Deploy AI on live data by your last.' },
      { ...UG, id: 'bt-bio', img: A + '/4f7042f5-faf8-4be7-b34a-f6ea8ce7aea3/year-one-lab-frame.jpg', focus: '50% 30%', deg: 'B.Tech', name: 'Biotechnology', href: M + '/ug-bioscience',
        text: 'Biology is now code. Learn to read it, rewrite it and build with it.' }
    ] },
  { id: 'postgraduate', name: 'Postgraduate',
    who: 'For undergraduates and fresh graduates trading the placement queue for real ventures.',
    items: [
      { id: 'mba-tbm', img: I + '/18122025/v1/Image20251218T113047.620.webp', deg: 'MBA', name: 'Tech & Business Management', start: '2027-06', span: '24 months', months: 24, href: M + '/pgd-technology-and-business-management',
        text: 'Learn business management by building, shipping and scaling real products.' },
      { id: 'mba-fin', img: I + '/17042025/v2/Frame1321316697.webp', deg: 'MBA', name: 'Finance* with CFA Pathway', href: 'https://mba-in-finance.mastersunion.org/' },
      { id: 'pgd-tbm', img: I + '/18122025/v1/Image20251218T113214.533.webp', deg: 'PG Diploma', name: 'Tech & Business Management', start: '2027-06', span: '16 months', months: 16, href: M + '/pgd-technology-and-business-management',
        text: 'For professionals with a year or more of experience.' },
      { id: 'pgd-hr', img: I + '/23122025/v1/Image20251223T131205.569.webp', focus: '50% 0%', deg: 'PG Diploma', name: 'HR and Organisation Strategy', start: '2027-06', span: '16 months', months: 16, href: M + '/pgd-human-resources-organisation-strategy',
        text: 'Human resources and organisation strategy taught by senior people leaders.' },
      { id: 'pgd-sport', img: I + '/05122025/v1/card3Img.webp', deg: 'PG Diploma', name: 'Sports Management and Gaming', start: '2027-06', span: '16 months', months: 16, href: M + '/pgd-sports-management-gaming',
        text: 'Built with sports, esports and gaming operators, inside live franchises and leagues.' },
      { id: 'pgd-sus', img: I + '/13082026/v1/darjeeling_img.webp', deg: 'PG Diploma', name: 'Sustainability & Business Management', span: '16 months', months: 16, href: M + '/pgp-sustainability-and-business-management',
        text: 'Sustainability, climate strategy and business management through live industry mandates.' },
      { id: 'pgd-four', img: A + '/0f8c9355-e2c6-4c0a-8bb0-0f9982818dcd/imperial-campus.jpg', deg: 'PG Diploma', name: 'Four Nations', href: 'https://fournationsmba.mastersunion.org/' }
    ] },
  { id: 'executive', name: 'Executive',
    who: 'For working professionals levelling up — without pausing the paycheque.',
    items: [
      { id: 'ex-rise', img: A + '/1990d379-7541-412d-b8f3-2144fdfebe66/leadership-conclave.webp', focus: '50% 40%', deg: 'PG Diploma', name: 'Rise General Management', span: '12 months', months: 12, href: M + '/pgd-rise-general-management',
        text: 'Weekend general management for mid-career professionals, in a cohort of up to 60.' },
      { id: 'ex-cap', img: I + '/15062025/v1/curriculumTradeImg.webp', deg: 'PG Diploma', name: 'Capital Markets & Trading', start: '2027-03', span: '12 months', months: 12, href: M + '/pgd-in-capital-markets-and-trading',
        text: 'Trade live markets with real capital — capital markets, trading strategy and risk.' },
      { id: 'ex-us', img: 'https://cdn.unionstack.in/uploads/08102026/v1/laptopOverall.webp', focus: '100% 0%', deg: 'PG Program', name: 'US Capital Markets & Trading', start: '2026-12', span: '12 months', months: 12, href: M + '/pgp-us-capital-markets-and-trading',
        text: 'Trade US markets with practitioner mentors across equities, options and futures.' },
      { id: 'ex-eba', img: I + '/08122026/v1/learnMob.webp', deg: 'PG Program', name: 'Entrepreneurship & Business Acceleration', span: '6 months', months: 6, href: M + '/pgc-in-entrepreneurship-business-acceleration',
        text: 'A hybrid scale-up programme for SME, MSME and family business owners.' }
    ] },
  { id: 'family-business', name: 'Family Business',
    who: 'For founders, promoters and next-gen leaders scaling the business they already run.',
    items: [
      { id: 'fb-opm', img: A + '/9adbd487-9ed2-4d8a-83f8-f51854e75ae4/opm-orientation-cohort.webp', focus: '50% 70%', deg: 'PG Program', name: 'Owners & Promoters Management', start: '2027-03', span: '12 months', months: 12, href: M + '/pgp-rise-owners-and-promoters-management',
        text: 'Strengthen governance, scale operations and plan succession.' },
      { id: 'ex-eba', img: I + '/08122026/v1/learnMob.webp', deg: 'PG Program', name: 'Entrepreneurship & Business Acceleration', span: '6 months', months: 6, href: M + '/pgc-in-entrepreneurship-business-acceleration',
        text: 'A hybrid scale-up programme for SME, MSME and family business owners.' }
    ] },
  { id: 'immersions', name: 'Immersions',
    who: 'Short, travel-heavy programmes built inside real factories, markets and boardrooms.',
    items: [
      { id: 'im-bharat', img: I + '/20052026/v1/image1.webp', deg: 'Immersion', name: 'PGP Bharat', start: '2027-02', span: '28 weeks', months: 6.5, href: M + '/pgc-bharat-immersion-driven-programme',
        text: 'Two months of travel across India, then weekend hybrid classes.' },
      { id: 'im-summer', img: I + '/01062026/v1/dehradun.webp', deg: 'Immersion', name: 'Bharat Summer Fellowship', span: '6 weeks', months: 1.5, closed: true, href: M + '/bharat-summer-fellowship-immersion-driven-programme',
        text: 'For ages 18 to 21: hands-on challenges, industrial visits and cultural immersions.' }
    ] },
  { id: 'coaching', name: '1:1 Executive Coaching',
    who: 'One-to-one coaching for leaders who need presence, clarity and stage command.',
    items: [
      { id: 'co-presence', img: 'https://executivepresence.mastersunion.org/assets/why-1-on-1-C0swj3VG.jpg', focus: '50% 60%', deg: '1:1 Coaching', name: 'Executive Presence & Public Speaking', span: '6 months', months: 6, href: 'https://executivepresence.mastersunion.org',
        text: 'Private 1:1 presence and public speaking coaching for founders and senior leaders.' }
    ] },
  { id: 'corporate', name: 'Corporate L&D',
    who: 'Custom learning for organisations.',
    items: [
      { id: 'ld-ent', img: A + '/da1df372-4541-4743-a92a-36f1d2a06c29/ent-course-c007.webp', deg: 'Corporate', name: 'Enterprise Education', href: M + '/enterprise-home',
        text: '80+ enterprise courses taught by global faculty, shaped around your organisation.' }
    ] }
];
