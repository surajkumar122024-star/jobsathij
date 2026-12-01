// ─── Navigation categories ────────────────────────────────────────────────
export interface NavCategory {
  name: string;
  href: string;
}

export const navCategories: NavCategory[] = [
  { name: 'Latest Jobs',    href: '/jobs' },
  { name: 'Results',        href: '/results' },
  { name: 'Admit Card',     href: '/admit-card' },
  { name: 'Answer Key',     href: '/answer-key' },
  { name: 'Syllabus',       href: '/syllabus' },
  { name: 'Admission',      href: '/admission' },
  { name: 'Scholarships',   href: '/scholarship' },
  { name: 'Railway Jobs',   href: '/railway-jobs' },
  { name: 'Banking Jobs',   href: '/banking-jobs' },
  { name: 'SSC',            href: '/ssc' },
  { name: 'UPSC',           href: '/upsc' },
];

// ─── Homepage category cards ───────────────────────────────────────────────
export interface Category {
  slug: string;
  name: string;
  href: string;
  icon: string;
  description: string;
  color: string;
  textColor: string;
}

export const categories: Category[] = [
  { slug: 'latest-jobs',   name: 'Latest Jobs',          href: '/jobs',         icon: '💼', description: 'Fresh Sarkari job notifications',      color: '#ebf5ff', textColor: '#1a56db' },
  { slug: 'results',       name: 'Results',              href: '/results',      icon: '📋', description: 'Check latest exam results',            color: '#f0fdf4', textColor: '#15803d' },
  { slug: 'admit-card',    name: 'Admit Card',           href: '/admit-card',   icon: '🪪', description: 'Download hall tickets',                color: '#fff7ed', textColor: '#c2410c' },
  { slug: 'answer-key',    name: 'Answer Key',           href: '/answer-key',   icon: '🗝️', description: 'Official & provisional answer keys',   color: '#faf5ff', textColor: '#7e22ce' },
  { slug: 'syllabus',      name: 'Syllabus',             href: '/syllabus',     icon: '📚', description: 'Exam syllabus and pattern',            color: '#eff6ff', textColor: '#1d4ed8' },
  { slug: 'admission',     name: 'Admission',            href: '/admission',    icon: '🎓', description: 'College & university admissions',       color: '#fdf4ff', textColor: '#9333ea' },
  { slug: 'scholarship',   name: 'Scholarships',         href: '/scholarship',  icon: '🏆', description: 'Government scholarship schemes',       color: '#fefce8', textColor: '#a16207' },
  { slug: 'railway',       name: 'Railway Jobs',         href: '/railway-jobs', icon: '🚂', description: 'Indian Railways recruitment',          color: '#fef2f2', textColor: '#b91c1c' },
  { slug: 'banking',       name: 'Banking Jobs',         href: '/banking-jobs', icon: '🏦', description: 'Bank PO, Clerk & specialist roles',    color: '#f0fdfa', textColor: '#0f766e' },
  { slug: 'ssc',           name: 'SSC',                  href: '/ssc',          icon: '📝', description: 'Staff Selection Commission exams',     color: '#ecfeff', textColor: '#0e7490' },
  { slug: 'upsc',          name: 'UPSC',                 href: '/upsc',         icon: '🏛️', description: 'Civil Services & IAS/IPS recruitment', color: '#f8fafc', textColor: '#334155' },
  { slug: 'state',         name: 'State Govt Jobs',      href: '/jobs',         icon: '🏢', description: 'State government job notifications',   color: '#f7fee7', textColor: '#3f6212' },
];
