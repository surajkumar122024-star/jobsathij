// ⚠️ ALL DATA BELOW IS DEMO DATA — for display/structural purposes only.
// Do NOT treat these as real government job notifications.
// Always verify from official government websites before applying.

export type JobStatus = 'new' | 'active' | 'upcoming' | 'closed';
export type JobCategory = 'central' | 'state' | 'railway' | 'banking' | 'ssc' | 'upsc' | 'defence' | 'teaching' | 'engineering' | 'medical';

export interface ImportantDate { event: string; date: string }
export interface ApplicationFee { category: string; amount: string; mode?: string }
export interface VacancyDetail { post: string; vacancies: number }
export interface ImportantLink { label: string; url: string; isOfficial: boolean; type?: string }
export interface FAQ { question: string; answer: string }

export interface Job {
  slug: string;
  title: string;
  organization: string;
  shortDescription: string;
  status: JobStatus;
  category: JobCategory;
  totalVacancies: number;
  lastDate: string;        // ISO YYYY-MM-DD
  publishedDate: string;
  importantDates: ImportantDate[];
  applicationFee: ApplicationFee[];
  ageLimit: { min: number; max: number; relaxation?: string };
  vacancyDetails: VacancyDetail[];
  eligibility: string[];
  educationalQualification: string[];
  selectionProcess: string[];
  examPattern: string;
  salary: string;
  importantDocuments: string[];
  howToApply: string[];
  importantLinks: ImportantLink[];
  faqs: FAQ[];
  officialWebsite: string;
}

export const jobs: Job[] = [
  {
    slug: 'ssc-cgl-2025',
    title: 'SSC CGL 2025 — Combined Graduate Level Recruitment',
    organization: 'Staff Selection Commission (SSC)',
    shortDescription: 'SSC CGL 2025 notification for Group B & C posts in central government departments across India.',
    status: 'new',
    category: 'ssc',
    totalVacancies: 14582,
    lastDate: '2025-10-31',
    publishedDate: '2025-09-01',
    importantDates: [
      { event: 'Notification Released',      date: '01 Sep 2025 [DEMO]' },
      { event: 'Online Application Begins',  date: '05 Sep 2025 [DEMO]' },
      { event: 'Last Date to Apply',         date: '31 Oct 2025 [DEMO]' },
      { event: 'Last Date for Fee Payment',  date: '01 Nov 2025 [DEMO]' },
      { event: 'Tier-I Exam Date',           date: 'Dec 2025 [DEMO]' },
      { event: 'Tier-II Exam Date',          date: 'Feb 2026 [DEMO]' },
    ],
    applicationFee: [
      { category: 'General / OBC / EWS',               amount: '₹100', mode: 'Online (Net Banking / UPI / Card)' },
      { category: 'SC / ST / Ex-Serviceman / Women',   amount: 'Nil (Exempted)', mode: 'N/A' },
    ],
    ageLimit: { min: 18, max: 32, relaxation: 'SC/ST: +5 yrs | OBC: +3 yrs | PwD: +10 yrs [DEMO]' },
    vacancyDetails: [
      { post: 'Assistant Audit Officer',    vacancies: 900  },
      { post: 'Assistant Section Officer',  vacancies: 2000 },
      { post: 'Inspector (Income Tax)',     vacancies: 1000 },
      { post: 'Tax Assistant',              vacancies: 4982 },
      { post: 'Upper Division Clerk',       vacancies: 4000 },
      { post: 'Sub Inspector (CBI)',        vacancies: 300  },
      { post: 'Other Posts',               vacancies: 1400 },
    ],
    eligibility: [
      'Indian Citizen',
      "Bachelor's Degree from a recognized university",
      'Age 18–32 years (post-specific) [DEMO]',
    ],
    educationalQualification: [
      "Bachelor's Degree in any discipline from a Government-recognized university [DEMO]",
      'Specific posts may require additional qualifications — refer official notification',
    ],
    selectionProcess: ['Tier-I (CBT – Objective)', 'Tier-II (CBT – Objective + Descriptive)', 'Document Verification', 'Medical Examination'],
    examPattern: 'Tier-I: 100 Qs · 200 marks · 60 min · Negative marking 0.50/wrong answer.\nTier-II Paper-I: 130 Qs · 390 marks | Paper-II: Descriptive 100 marks [DEMO]',
    salary: '₹25,500 – ₹81,100 (Pay Level 4–8, 7th CPC) [DEMO]',
    importantDocuments: [
      '10th & 12th Marksheets',
      'Graduation Certificate & Marksheets',
      'Category Certificate (if applicable)',
      'PwD Certificate (if applicable)',
      'Passport-size Photographs',
      'Valid Photo ID (Aadhaar / PAN / Voter ID)',
    ],
    howToApply: [
      'Visit ssc.gov.in [DEMO]',
      'Click "Apply" under the SSC CGL 2025 notification',
      'Register with your email and mobile number',
      'Fill the online application form carefully',
      'Upload scanned photo & signature as per specifications',
      'Pay application fee online',
      'Submit and save/print the confirmation',
    ],
    importantLinks: [
      { label: 'Official SSC Website',             url: 'https://ssc.gov.in',  isOfficial: true,  type: 'general' },
      { label: 'Official Notification PDF [DEMO]', url: '#',                   isOfficial: true,  type: 'notification' },
      { label: 'Apply Online [DEMO]',              url: '#',                   isOfficial: true,  type: 'apply' },
      { label: 'SSC CGL Syllabus',                 url: '/syllabus',           isOfficial: false, type: 'syllabus' },
    ],
    faqs: [
      { question: 'What is the eligibility for SSC CGL 2025?',      answer: "Graduate in any discipline from a recognized university. Age 18–32 for most posts. [DEMO]" },
      { question: 'Is there negative marking in SSC CGL Tier-I?',   answer: '0.50 mark deducted per wrong answer in Tier-I. [DEMO]' },
      { question: 'Can final-year students apply for SSC CGL?',      answer: 'Generally not — you must possess the graduation certificate by the last date. [DEMO]' },
      { question: 'What is the salary after SSC CGL selection?',     answer: '₹25,500–₹81,100 basic pay (Pay Level 4–8) plus DA, HRA and allowances. [DEMO]' },
    ],
    officialWebsite: 'https://ssc.gov.in',
  },
  {
    slug: 'ibps-po-2025',
    title: 'IBPS PO 2025 — Probationary Officer Recruitment',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    shortDescription: 'IBPS PO 2025 recruitment for Probationary Officers across participating public sector banks.',
    status: 'active',
    category: 'banking',
    totalVacancies: 4455,
    lastDate: '2025-11-15',
    publishedDate: '2025-09-05',
    importantDates: [
      { event: 'Notification Released',   date: '05 Sep 2025 [DEMO]' },
      { event: 'Last Date to Apply',      date: '15 Nov 2025 [DEMO]' },
      { event: 'Prelims Exam',            date: 'Nov 2025 [DEMO]' },
      { event: 'Mains Exam',              date: 'Jan 2026 [DEMO]' },
      { event: 'Interview',               date: 'Feb–Mar 2026 [DEMO]' },
    ],
    applicationFee: [
      { category: 'General / EWS / OBC', amount: '₹850', mode: 'Online' },
      { category: 'SC / ST / PwD',       amount: '₹175', mode: 'Online' },
    ],
    ageLimit: { min: 20, max: 30, relaxation: 'SC/ST: +5 yrs | OBC: +3 yrs [DEMO]' },
    vacancyDetails: [{ post: 'Probationary Officer (PO)', vacancies: 4455 }],
    eligibility: ['Graduate in any discipline from a recognized university', 'Age 20–30 years [DEMO]'],
    educationalQualification: ['Degree (Graduation) in any discipline [DEMO]'],
    selectionProcess: ['Preliminary Exam', 'Main Exam', 'Common Interview', 'Document Verification'],
    examPattern: 'Prelims: 100 Qs · 100 marks · 60 min. Mains: 200+25 marks · 180+30 min [DEMO]',
    salary: '₹41,960 basic pay + DA + HRA + allowances [DEMO]',
    importantDocuments: ['Graduation Certificate', 'Photo ID', 'Category Certificate', 'Passport Photo & Signature'],
    howToApply: ['Visit ibps.in [DEMO]', 'Click on CRP PO/MT notification', 'Register and fill the online form', 'Pay fee and submit'],
    importantLinks: [
      { label: 'Official IBPS Website',            url: 'https://ibps.in', isOfficial: true,  type: 'general' },
      { label: 'Official Notification [DEMO]',     url: '#',               isOfficial: true,  type: 'notification' },
      { label: 'Apply Online [DEMO]',              url: '#',               isOfficial: true,  type: 'apply' },
    ],
    faqs: [
      { question: 'What is the age limit for IBPS PO 2025?', answer: '20–30 years. Relaxation as per GOI norms. [DEMO]' },
      { question: 'Which banks participate in IBPS PO?',     answer: 'Multiple PSBs incl. Bank of Baroda, Canara Bank, Union Bank etc. [DEMO]' },
    ],
    officialWebsite: 'https://ibps.in',
  },
  {
    slug: 'rrb-ntpc-2025',
    title: 'RRB NTPC 2025 — Non-Technical Popular Categories',
    organization: 'Railway Recruitment Board (RRB)',
    shortDescription: 'RRB NTPC 2025 recruitment for various non-technical posts across Indian Railways.',
    status: 'upcoming',
    category: 'railway',
    totalVacancies: 11558,
    lastDate: '2025-12-31',
    publishedDate: '2025-09-10',
    importantDates: [
      { event: 'Expected Notification',   date: 'Oct 2025 [DEMO]' },
      { event: 'Application Window',      date: 'Oct–Dec 2025 [DEMO]' },
      { event: 'CBT-1 Exam',              date: 'Early 2026 [DEMO]' },
    ],
    applicationFee: [
      { category: 'General / OBC / EWS',                              amount: '₹500 (₹400 refunded on appearing)', mode: 'Online' },
      { category: 'SC / ST / Ex-SM / Women / Minorities / EBC',       amount: '₹250 (₹250 refunded on appearing)', mode: 'Online' },
    ],
    ageLimit: { min: 18, max: 33, relaxation: 'As per Railway Recruitment rules [DEMO]' },
    vacancyDetails: [
      { post: 'Junior Clerk cum Typist',             vacancies: 990  },
      { post: 'Station Master',                      vacancies: 994  },
      { post: 'Goods Guard',                         vacancies: 3144 },
      { post: 'Senior Commercial cum Ticket Clerk',  vacancies: 1736 },
      { post: 'Other Posts',                        vacancies: 4694 },
    ],
    eligibility: ['12th Pass / Graduate as per post [DEMO]', 'Indian National'],
    educationalQualification: ['10+2 for some posts; Graduation for others — see official notification [DEMO]'],
    selectionProcess: ['CBT Stage-1', 'CBT Stage-2', 'Typing Skill Test (select posts)', 'Document Verification', 'Medical Exam'],
    examPattern: 'CBT-1: 100 Qs · 90 min. CBT-2: 120 Qs · 90 min [DEMO]',
    salary: '₹19,900 – ₹35,400 depending on post and pay level [DEMO]',
    importantDocuments: ['10th Certificate', '12th / Graduation Certificate', 'Photo ID', 'Caste Certificate', 'Photos'],
    howToApply: ['Visit rrbapply.gov.in [DEMO]', 'Select your RRB zone', 'Fill form and pay fee', 'Save confirmation'],
    importantLinks: [
      { label: 'Indian Railways Official Site',   url: 'https://indianrailways.gov.in', isOfficial: true,  type: 'general' },
      { label: 'RRB NTPC Notification [DEMO]',    url: '#',                             isOfficial: true,  type: 'notification' },
      { label: 'Apply Online [DEMO]',             url: '#',                             isOfficial: true,  type: 'apply' },
    ],
    faqs: [
      { question: 'What is the qualification for RRB NTPC?',    answer: '12th pass for some posts, Graduation for others. Post-wise details in official notification. [DEMO]' },
      { question: 'Is RRB NTPC 2025 notification released?',    answer: 'Expected October 2025. This is estimated demo data — check official RRB website. [DEMO]' },
    ],
    officialWebsite: 'https://indianrailways.gov.in',
  },
  {
    slug: 'upsc-cse-2025',
    title: 'UPSC CSE 2025 — Civil Services Examination',
    organization: 'Union Public Service Commission (UPSC)',
    shortDescription: 'UPSC Civil Services Examination 2025 for recruitment to IAS, IPS, IFS and other Group A & B Central Services.',
    status: 'active',
    category: 'upsc',
    totalVacancies: 979,
    lastDate: '2025-10-20',
    publishedDate: '2025-08-20',
    importantDates: [
      { event: 'Notification Released',         date: '22 Jan 2025 [DEMO]' },
      { event: 'Last Date to Apply',            date: '11 Feb 2025 [DEMO]' },
      { event: 'Prelims Exam',                  date: '25 May 2025 [DEMO]' },
      { event: 'Mains Exam',                    date: 'Sep 2025 [DEMO]' },
      { event: 'Interview (Personality Test)', date: 'Jan–Apr 2026 [DEMO]' },
    ],
    applicationFee: [
      { category: 'General / OBC / EWS',   amount: '₹100', mode: 'Online / SBI Branches' },
      { category: 'SC / ST / Women / PwD', amount: 'Nil',  mode: 'N/A' },
    ],
    ageLimit: { min: 21, max: 32, relaxation: 'OBC: +3 yrs | SC/ST: +5 yrs | PwD: +10 yrs [DEMO]' },
    vacancyDetails: [
      { post: 'IAS',                          vacancies: 180 },
      { post: 'IPS',                          vacancies: 200 },
      { post: 'IFS',                          vacancies: 40  },
      { post: 'IRS',                          vacancies: 280 },
      { post: 'Other Central Services (A&B)', vacancies: 279 },
    ],
    eligibility: ['Graduate from a recognized University', 'Age 21–32 years [DEMO]', 'Indian Citizen'],
    educationalQualification: ['Degree from a Government-recognized University in any subject [DEMO]'],
    selectionProcess: ['Preliminary Exam (Objective)', 'Main Exam (Descriptive)', 'Personality Test / Interview', 'Final Merit List'],
    examPattern: 'Prelims: GS Paper-I 200 marks + CSAT Paper-II 200 marks (qualifying 33%).\nMains: 9 papers · 1750 marks + Interview 275 marks [DEMO]',
    salary: '₹56,100 starting (IAS/IPS, Pay Level 10) + DA + HRA + allowances [DEMO]',
    importantDocuments: ['Graduation Certificate', 'Date of Birth Proof', 'Photo ID', 'Category Certificate', 'Photographs'],
    howToApply: ['Visit upsc.gov.in [DEMO]', 'Register on One Time Registration (OTR) portal', 'Fill CSE application', 'Upload documents and pay fee', 'Submit and print application'],
    importantLinks: [
      { label: 'Official UPSC Website',        url: 'https://upsc.gov.in', isOfficial: true,  type: 'general' },
      { label: 'Official Notification [DEMO]', url: '#',                   isOfficial: true,  type: 'notification' },
      { label: 'Apply Online [DEMO]',          url: '#',                   isOfficial: true,  type: 'apply' },
      { label: 'UPSC CSE Syllabus',            url: '/syllabus',           isOfficial: false, type: 'syllabus' },
    ],
    faqs: [
      { question: 'How many attempts are allowed in UPSC CSE?', answer: '6 for General, 9 for OBC, unlimited for SC/ST (till age limit). [DEMO — verify current rules]' },
      { question: 'What is the age limit for UPSC CSE 2025?',   answer: '21–32 years for General. Relaxation for reserved categories. [DEMO]' },
    ],
    officialWebsite: 'https://upsc.gov.in',
  },
  {
    slug: 'sbi-clerk-2025',
    title: 'SBI Clerk 2025 — Junior Associates Recruitment',
    organization: 'State Bank of India (SBI)',
    shortDescription: 'SBI Clerk 2025 recruitment for 13,735 Junior Associates (Customer Support & Sales) across India.',
    status: 'new',
    category: 'banking',
    totalVacancies: 13735,
    lastDate: '2025-11-30',
    publishedDate: '2025-09-08',
    importantDates: [
      { event: 'Notification Released', date: '08 Sep 2025 [DEMO]' },
      { event: 'Last Date to Apply',    date: '30 Nov 2025 [DEMO]' },
      { event: 'Prelims Exam',          date: 'Dec 2025 [DEMO]' },
      { event: 'Mains Exam',            date: 'Feb 2026 [DEMO]' },
    ],
    applicationFee: [
      { category: 'General / OBC / EWS', amount: '₹750', mode: 'Online' },
      { category: 'SC / ST / PwD / XS',  amount: 'Nil',  mode: 'N/A' },
    ],
    ageLimit: { min: 20, max: 28, relaxation: 'SC/ST: +5 yrs | OBC: +3 yrs [DEMO]' },
    vacancyDetails: [{ post: 'Junior Associate (Customer Support & Sales)', vacancies: 13735 }],
    eligibility: ['Graduation in any discipline', 'Age 20–28 years', 'Local language proficiency (state-specific) [DEMO]'],
    educationalQualification: ['Graduate from a recognized University [DEMO]'],
    selectionProcess: ['Preliminary Exam', 'Main Exam', 'Local Language Test', 'Document Verification'],
    examPattern: 'Prelims: 100 Qs · 60 min. Mains: 190 Qs · 2 hr 40 min [DEMO]',
    salary: '₹17,900 basic + DA + HRA + allowances [DEMO]',
    importantDocuments: ['Graduation Certificate', 'Photo ID', 'Category Certificate', 'Domicile Certificate'],
    howToApply: ['Visit sbi.co.in/careers [DEMO]', 'Register and fill form', 'Pay fee and submit', 'Print confirmation'],
    importantLinks: [
      { label: 'SBI Careers Website',          url: 'https://sbi.co.in/web/careers', isOfficial: true,  type: 'general' },
      { label: 'Official Notification [DEMO]', url: '#',                             isOfficial: true,  type: 'notification' },
      { label: 'Apply Online [DEMO]',          url: '#',                             isOfficial: true,  type: 'apply' },
    ],
    faqs: [
      { question: 'Is there an interview for SBI Clerk?',   answer: 'No interview. Selection is based on Prelims + Mains only. [DEMO]' },
      { question: 'What is the salary of an SBI Clerk?',   answer: '₹17,900 basic + allowances. CTC ~₹26,000–30,000/month. [DEMO]' },
    ],
    officialWebsite: 'https://sbi.co.in',
  },
];

export function getJobBySlug(slug: string): Job | undefined {
  return jobs.find(j => j.slug === slug);
}
export function getLatestJobs(count = 6): Job[] { return jobs.slice(0, count); }
export function getJobsByCategory(cat: JobCategory): Job[] { return jobs.filter(j => j.category === cat); }
