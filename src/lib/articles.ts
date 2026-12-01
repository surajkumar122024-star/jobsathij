// ⚠️ DEMO DATA — Educational articles for informational purposes only.

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedDate: string;
  readTime: string;
  tags: string[];
}

export const articles: Article[] = [
  {
    slug: 'how-to-prepare-for-ssc-cgl',
    title: 'How to Prepare for SSC CGL 2025: Complete Study Plan',
    excerpt: 'A step-by-step study guide covering all subjects, strategy, and recommended books for SSC CGL success.',
    category: 'SSC', publishedDate: '2025-09-01', readTime: '8 min read',
    tags: ['SSC', 'CGL', 'Study Plan', 'Preparation'],
  },
  {
    slug: 'upsc-cse-vs-state-psc',
    title: 'UPSC CSE vs State PSC: Which Should You Choose?',
    excerpt: 'A comprehensive comparison of UPSC Civil Services and State PSC exams — eligibility, syllabus, and career prospects.',
    category: 'UPSC', publishedDate: '2025-08-25', readTime: '10 min read',
    tags: ['UPSC', 'PSC', 'Career', 'Guide'],
  },
  {
    slug: 'bank-po-vs-bank-clerk',
    title: 'Bank PO vs Bank Clerk: Salary, Growth and Differences',
    excerpt: 'Understand the difference between Bank PO and Clerk roles — salary, responsibilities, and promotion prospects.',
    category: 'Banking', publishedDate: '2025-08-20', readTime: '7 min read',
    tags: ['Banking', 'PO', 'Clerk', 'Career'],
  },
  {
    slug: 'government-job-documents-checklist',
    title: 'Documents Required for Government Job Applications — Complete Checklist',
    excerpt: 'Never miss a document again. Complete checklist of certificates needed for central and state government job applications.',
    category: 'Guide', publishedDate: '2025-08-15', readTime: '5 min read',
    tags: ['Documents', 'Application', 'Checklist'],
  },
  {
    slug: 'rrb-ntpc-preparation-tips',
    title: 'RRB NTPC 2025: Best Preparation Tips and Strategy',
    excerpt: 'Topic-wise preparation tips, important topics, and recommended books for RRB NTPC CBT-1 and CBT-2.',
    category: 'Railway', publishedDate: '2025-08-10', readTime: '9 min read',
    tags: ['Railway', 'RRB', 'NTPC', 'Tips'],
  },
  {
    slug: 'agnipath-scheme-complete-guide',
    title: 'Agnipath Scheme 2025: Complete Guide to Agniveer Recruitment',
    excerpt: 'Everything about the Agnipath Scheme for Army, Navy, Air Force — eligibility, benefits, and application process.',
    category: 'Defence', publishedDate: '2025-08-05', readTime: '11 min read',
    tags: ['Agnipath', 'Agniveer', 'Army', 'Defence'],
  },
];

export function getLatestArticles(count = 6): Article[] { return articles.slice(0, count); }
