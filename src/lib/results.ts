// ⚠️ DEMO DATA — Always verify from official exam authority websites.

export type ResultStatus = 'declared' | 'expected' | 'not-declared';

export interface Result {
  slug: string;
  title: string;
  organization: string;
  shortDescription: string;
  status: ResultStatus;
  examDate: string;
  resultDate: string;
  publishedDate: string;
  category: string;
  examInfo: string;
  howToCheckResult: string[];
  importantDates: { event: string; date: string }[];
  importantLinks: { label: string; url: string; isOfficial: boolean }[];
  faqs: { question: string; answer: string }[];
  officialWebsite: string;
}

export const results: Result[] = [
  {
    slug: 'ssc-cgl-tier1-result-2024',
    title: 'SSC CGL Tier-I Result 2024',
    organization: 'Staff Selection Commission (SSC)',
    shortDescription: 'SSC CGL Tier-I 2024 result declared. Download scorecard and check category-wise cut-off marks.',
    status: 'declared',
    examDate: 'Sep 2024 [DEMO]',
    resultDate: 'Dec 2024 [DEMO]',
    publishedDate: '2024-12-15',
    category: 'SSC',
    examInfo: 'SSC CGL Tier-I is a CBT with 100 objective questions covering GI&R, General Awareness, Quant, and English. [DEMO]',
    importantDates: [
      { event: 'Tier-I Exam',          date: 'Sep 9–25, 2024 [DEMO]' },
      { event: 'Answer Key Released',  date: 'Oct 2024 [DEMO]' },
      { event: 'Result Declared',      date: 'Dec 15, 2024 [DEMO]' },
      { event: 'Tier-II Exam Date',    date: 'Jan 2025 [DEMO]' },
    ],
    howToCheckResult: [
      'Go to ssc.gov.in [DEMO]',
      'Click "Result" in the top menu',
      'Find "SSC CGL 2024 Tier-I Result" and click',
      'Download the PDF merit list',
      'Search your Roll Number in the PDF',
      'Login to your account to download scorecard',
    ],
    importantLinks: [
      { label: 'Official SSC Website',           url: 'https://ssc.gov.in', isOfficial: true },
      { label: 'SSC CGL Tier-I Result PDF [DEMO]', url: '#',               isOfficial: true },
      { label: 'Score Card Download [DEMO]',     url: '#',                  isOfficial: true },
    ],
    faqs: [
      { question: 'How do I check my SSC CGL Tier-I result?', answer: 'Visit ssc.gov.in → Result section → Download PDF → Search Roll Number. [DEMO]' },
      { question: 'What is the cut-off for SSC CGL 2024?',    answer: 'Cut-offs vary by post and category — check official result PDF. [DEMO]' },
    ],
    officialWebsite: 'https://ssc.gov.in',
  },
  {
    slug: 'ibps-po-prelims-result-2024',
    title: 'IBPS PO Prelims Result 2024',
    organization: 'IBPS',
    shortDescription: 'IBPS PO Preliminary Examination 2024 result declared. Check scorecard and Mains dates.',
    status: 'declared',
    examDate: 'Oct 2024 [DEMO]',
    resultDate: 'Nov 2024 [DEMO]',
    publishedDate: '2024-11-20',
    category: 'Banking',
    examInfo: 'IBPS PO Prelims is a 100-mark online test covering English, Quant, and Reasoning. [DEMO]',
    importantDates: [
      { event: 'Prelims Exam',    date: 'Oct 19–20, 2024 [DEMO]' },
      { event: 'Prelims Result',  date: 'Nov 20, 2024 [DEMO]' },
      { event: 'Mains Exam',      date: 'Nov 30, 2024 [DEMO]' },
    ],
    howToCheckResult: [
      'Visit ibps.in [DEMO]',
      'Click "View Your Result" under IBPS PO CRP XIV',
      'Enter Registration Number and Password / DOB',
      'Submit and view result',
      'Download scorecard',
    ],
    importantLinks: [
      { label: 'Official IBPS Website',         url: 'https://ibps.in', isOfficial: true },
      { label: 'IBPS PO Prelims Result [DEMO]', url: '#',               isOfficial: true },
    ],
    faqs: [
      { question: 'How to check IBPS PO Prelims result?', answer: 'Login to ibps.in with registration details and view scorecard. [DEMO]' },
    ],
    officialWebsite: 'https://ibps.in',
  },
  {
    slug: 'upsc-cse-prelims-result-2025',
    title: 'UPSC CSE Prelims Result 2025',
    organization: 'UPSC',
    shortDescription: 'UPSC Civil Services Preliminary Examination 2025 result. Check merit list and cut-off.',
    status: 'expected',
    examDate: 'May 2025 [DEMO]',
    resultDate: 'Jul 2025 [DEMO]',
    publishedDate: '2025-06-01',
    category: 'UPSC',
    examInfo: 'UPSC CSE Prelims: GS Paper-I (200 marks) + CSAT Paper-II (200 marks, qualifying 33%). [DEMO]',
    importantDates: [
      { event: 'Prelims Exam Held',  date: '25 May 2025 [DEMO]' },
      { event: 'Answer Key',         date: 'Jun 2025 [DEMO]' },
      { event: 'Result Expected',    date: 'Jul 2025 [DEMO]' },
      { event: 'Mains Exam',         date: 'Sep 2025 [DEMO]' },
    ],
    howToCheckResult: [
      'Visit upsc.gov.in [DEMO]',
      'Click "Written Results" section',
      'Select "Civil Services Preliminary Examination 2025"',
      'Download merit list PDF',
      'Search your Roll Number',
    ],
    importantLinks: [
      { label: 'Official UPSC Website',           url: 'https://upsc.gov.in', isOfficial: true },
      { label: 'UPSC CSE Prelims Result [DEMO]',  url: '#',                   isOfficial: true },
    ],
    faqs: [
      { question: 'How many candidates qualify UPSC Prelims?', answer: '~12–13× the vacancy count; roughly 10,000–13,000 qualify for Mains. [DEMO]' },
    ],
    officialWebsite: 'https://upsc.gov.in',
  },
  {
    slug: 'rrb-group-d-result-2024',
    title: 'RRB Group D Result 2024',
    organization: 'Railway Recruitment Board (RRB)',
    shortDescription: 'RRB Group D Level-1 2024 CBT result. Check region-wise links from official RRB portals.',
    status: 'expected',
    examDate: 'Jun–Aug 2024 [DEMO]',
    resultDate: 'Oct 2024 [DEMO]',
    publishedDate: '2024-09-25',
    category: 'Railway',
    examInfo: 'RRB Group D CBT: 100 Qs from Maths, GI&R, General Science, General Awareness. [DEMO]',
    importantDates: [
      { event: 'CBT Exam Conducted',  date: 'Jun–Aug 2024 [DEMO]' },
      { event: 'Answer Key Released', date: 'Sep 2024 [DEMO]' },
      { event: 'Result Expected',     date: 'Oct 2024 [DEMO]' },
    ],
    howToCheckResult: [
      'Visit your regional RRB website [DEMO]',
      'Click "Result" for RRB Group D 2024',
      'Login with User ID and Password',
      'View and download scorecard',
    ],
    importantLinks: [
      { label: 'Indian Railways Official Site', url: 'https://indianrailways.gov.in', isOfficial: true },
      { label: 'RRB Group D Result [DEMO]',     url: '#',                             isOfficial: true },
    ],
    faqs: [
      { question: 'When will RRB Group D result be declared?', answer: 'Expected October 2024. This is estimated demo data — verify from official RRB website. [DEMO]' },
    ],
    officialWebsite: 'https://indianrailways.gov.in',
  },
];

export function getResultBySlug(slug: string): Result | undefined { return results.find(r => r.slug === slug); }
export function getLatestResults(count = 4): Result[] { return results.slice(0, count); }
