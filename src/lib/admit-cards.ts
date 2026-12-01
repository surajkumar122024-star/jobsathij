// ⚠️ DEMO DATA — Download admit cards from official websites only.

export type AdmitCardStatus = 'available' | 'not-released' | 'upcoming';

export interface AdmitCard {
  slug: string;
  title: string;
  organization: string;
  shortDescription: string;
  status: AdmitCardStatus;
  releaseDate: string;
  examDate: string;
  publishedDate: string;
  category: string;
  examDetails: string;
  requiredInfo: string[];
  howToDownload: string[];
  importantLinks: { label: string; url: string; isOfficial: boolean }[];
  faqs: { question: string; answer: string }[];
  officialWebsite: string;
}

export const admitCards: AdmitCard[] = [
  {
    slug: 'ssc-cgl-tier2-admit-card-2025',
    title: 'SSC CGL Tier-II Admit Card 2025',
    organization: 'Staff Selection Commission (SSC)',
    shortDescription: 'SSC CGL Tier-II 2025 admit card expected in January 2026. Download from the official SSC portal.',
    status: 'upcoming',
    releaseDate: 'Jan 2026 [DEMO]',
    examDate: 'Feb 2026 [DEMO]',
    publishedDate: '2025-12-01',
    category: 'SSC',
    examDetails: 'Admit card issued ~2 weeks before Tier-II exam. Contains exam city, date, shift, and reporting time. [DEMO]',
    requiredInfo: ['Registration Number / Roll Number', 'Date of Birth', 'Password (set during registration)'],
    howToDownload: [
      'Visit ssc.gov.in [DEMO]',
      'Click "Admit Card" section',
      'Select SSC CGL 2025 Tier-II Admit Card',
      'Enter Registration Number and Date of Birth',
      'Download and print admit card',
      'Carry a government-issued photo ID on exam day',
    ],
    importantLinks: [
      { label: 'Official SSC Website',       url: 'https://ssc.gov.in', isOfficial: true },
      { label: 'Download Admit Card [DEMO]', url: '#',                  isOfficial: true },
    ],
    faqs: [
      { question: 'When will SSC CGL Tier-II admit card be released?', answer: 'Expected ~2 weeks before the exam. [DEMO — check ssc.gov.in]' },
      { question: 'What documents to carry with admit card?',           answer: 'Printed admit card + any one original photo ID (Aadhaar, Voter ID, PAN, Passport). [DEMO]' },
    ],
    officialWebsite: 'https://ssc.gov.in',
  },
  {
    slug: 'ibps-po-mains-admit-card-2025',
    title: 'IBPS PO Mains Admit Card 2025',
    organization: 'IBPS',
    shortDescription: 'IBPS PO Mains 2025 call letter available for download. Check exam date and centre.',
    status: 'available',
    releaseDate: 'Nov 2025 [DEMO]',
    examDate: '30 Nov 2025 [DEMO]',
    publishedDate: '2025-11-10',
    category: 'Banking',
    examDetails: 'IBPS PO Mains online test, 190 Qs. Admit card issued 1–2 weeks before exam. [DEMO]',
    requiredInfo: ['Registration Number', 'Password or Date of Birth'],
    howToDownload: [
      'Visit ibps.in [DEMO]',
      'Click "Call Letter" under IBPS PO CRP XIV',
      'Enter Registration Number and Date of Birth',
      'Download and print call letter',
    ],
    importantLinks: [
      { label: 'Official IBPS Website',       url: 'https://ibps.in', isOfficial: true },
      { label: 'Download Call Letter [DEMO]', url: '#',               isOfficial: true },
    ],
    faqs: [{ question: 'IBPS PO Mains exam date 2025?', answer: 'Expected Nov 30, 2025. [DEMO — verify ibps.in]' }],
    officialWebsite: 'https://ibps.in',
  },
  {
    slug: 'rrb-ntpc-admit-card-2026',
    title: 'RRB NTPC CBT-1 Admit Card 2026',
    organization: 'Railway Recruitment Board (RRB)',
    shortDescription: 'RRB NTPC 2026 CBT-1 admit card will be available on respective regional RRB websites.',
    status: 'not-released',
    releaseDate: 'Mar 2026 [DEMO]',
    examDate: 'Apr 2026 [DEMO]',
    publishedDate: '2025-12-15',
    category: 'Railway',
    examDetails: 'RRB NTPC CBT-1 admit card released ~4 days before exam. Contains city, date and shift. [DEMO]',
    requiredInfo: ['Registration Number', 'Date of Birth', 'Mobile Number (for OTP)'],
    howToDownload: [
      'Visit your regional RRB website [DEMO]',
      'Click "Admit Card" for RRB NTPC 2025',
      'Enter your details and submit',
      'Download and print admit card',
    ],
    importantLinks: [
      { label: 'RRB Official Portal',          url: 'https://indianrailways.gov.in', isOfficial: true },
      { label: 'RRB NTPC Admit Card [DEMO]',   url: '#',                             isOfficial: true },
    ],
    faqs: [{ question: 'When will RRB NTPC admit card be released?', answer: 'Usually 4 days before exam. [DEMO]' }],
    officialWebsite: 'https://indianrailways.gov.in',
  },
  {
    slug: 'upsc-cse-mains-admit-card-2025',
    title: 'UPSC CSE Mains Admit Card 2025',
    organization: 'UPSC',
    shortDescription: 'UPSC Civil Services Mains 2025 e-Summons available for qualified candidates.',
    status: 'upcoming',
    releaseDate: 'Aug 2025 [DEMO]',
    examDate: 'Sep 2025 [DEMO]',
    publishedDate: '2025-08-01',
    category: 'UPSC',
    examDetails: 'UPSC CSE Mains e-Summons released ~3 weeks before the exam. Must be carried on all exam days. [DEMO]',
    requiredInfo: ['Registration ID', 'Date of Birth', 'Roll Number (from Prelims result)'],
    howToDownload: [
      'Visit upsconline.nic.in [DEMO]',
      'Click "Download e-Summons"',
      'Enter Registration ID and Date of Birth',
      'Download and print e-Summons',
      'Carry on each day of Mains exam (5 days)',
    ],
    importantLinks: [
      { label: 'Official UPSC Website',     url: 'https://upsc.gov.in',       isOfficial: true },
      { label: 'Download e-Summons [DEMO]', url: '#',                          isOfficial: true },
    ],
    faqs: [{ question: 'How many days does UPSC Mains span?', answer: '5 days, 9 papers. Carry admit card every day. [DEMO]' }],
    officialWebsite: 'https://upsc.gov.in',
  },
];

export function getAdmitCardBySlug(slug: string): AdmitCard | undefined { return admitCards.find(a => a.slug === slug); }
export function getLatestAdmitCards(count = 4): AdmitCard[] { return admitCards.slice(0, count); }
