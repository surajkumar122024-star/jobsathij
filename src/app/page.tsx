import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, ArrowRight, BookOpen, Train, Landmark, FileText } from 'lucide-react';
import { getLatestJobs } from '@/lib/jobs';
import { getLatestResults } from '@/lib/results';
import { getLatestAdmitCards } from '@/lib/admit-cards';
import { getLatestArticles } from '@/lib/articles';
import { categories } from '@/lib/categories';
import { JobCard } from '@/components/JobCard';
import { ResultCard, AdmitCardCard } from '@/components/Cards';
import { SectionHeading, SectionCard } from '@/components/SectionHeading';
import { FAQAccordion } from '@/components/FAQAccordion';

export const metadata: Metadata = {
  title: 'Latest Government Jobs, Results, Admit Card & Career Updates | JobSathi India',
  description:
    'Find the latest Sarkari job notifications, exam results, admit cards, answer keys and government career updates. SSC, UPSC, Railway, Banking and more — all in one place.',
  alternates: { canonical: 'https://jobsathiindia.in' },
};

const homeFAQs = [
  { question: 'What is JobSathi India?', answer: 'JobSathi India is an independent information portal that aggregates government job notifications, exam results, admit cards and career updates to help aspirants stay informed. We are not affiliated with any government body.' },
  { question: 'Is the information on JobSathi India official?', answer: 'No. JobSathi India is an informational website. All data is sourced from official government notifications and is presented for awareness only. Always verify from the official exam authority websites before applying.' },
  { question: 'How do I check the latest Sarkari jobs?', answer: 'Visit the "Latest Jobs" section or use the navigation menu to browse jobs by category (SSC, UPSC, Railway, Banking, etc.).' },
  { question: 'How do I download my admit card?', answer: 'Go to the "Admit Card" section, find your exam, and follow the official download link to the exam authority\'s website. Never download admit cards from unofficial sources.' },
  { question: 'Does JobSathi India charge any fee?', answer: 'No. JobSathi India is completely free for all users. We never charge for job notifications or result information.' },
];

export default function HomePage() {
  const latestJobs   = getLatestJobs(6);
  const latestResults = getLatestResults(4);
  const latestAdmitCards = getLatestAdmitCards(4);
  const latestArticles = getLatestArticles(6);

  const railwayJobs = latestJobs.filter(j => j.category === 'railway');
  const bankingJobs = latestJobs.filter(j => j.category === 'banking');

  return (
    <>
      {/* ── Hero ── */}
      <section style={{ background: 'linear-gradient(135deg, #1a56db 0%, #1e429f 60%, #1e3a8a 100%)' }} className="text-white py-10 md:py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs font-medium mb-4 backdrop-blur-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Updated Daily — Demo Data for Display Purposes
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight mb-3">
            Latest Government Jobs,<br className="hidden sm:block" /> Results &amp; Admit Cards
          </h1>
          <p className="text-blue-100 text-sm md:text-base mb-8 max-w-xl mx-auto">
            JobSathi India — Your trusted guide for Sarkari jobs, exam results, admit cards and career updates.
          </p>

          {/* Search box */}
          <form action="/jobs" method="get" className="flex max-w-xl mx-auto" role="search">
            <div className="flex flex-1 bg-white rounded-l-full overflow-hidden shadow-xl">
              <Search size={18} className="ml-4 self-center text-gray-400 flex-shrink-0" />
              <input
                name="q" type="search"
                placeholder="Search jobs, results, exams…"
                className="flex-1 py-3 px-3 text-gray-800 text-sm focus:outline-none bg-transparent placeholder-gray-400"
                aria-label="Search government jobs"
              />
            </div>
            <button type="submit"
              style={{ backgroundColor: '#e02424' }}
              className="px-5 py-3 text-white font-semibold text-sm rounded-r-full hover:opacity-90 transition-opacity whitespace-nowrap">
              Search
            </button>
          </form>

          {/* Quick category chips */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {['SSC', 'UPSC', 'Railway', 'Banking', 'Police', 'Teaching'].map(cat => (
              <Link key={cat} href={`/jobs?cat=${cat.toLowerCase()}`}
                className="bg-white/15 hover:bg-white/25 text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/20 transition-colors">
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Demo notice ── */}
      <div className="max-w-7xl mx-auto px-4 pt-4">
        <div className="demo-notice">
          ⚠️ <strong>Demo Data Notice:</strong> All job notifications, results, dates and vacancies shown on this website are for demonstration and structural purposes only. They are NOT real government notifications. Always verify information from the official government or exam authority website before applying or making any decisions.
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">

        {/* ── Popular Categories ── */}
        <section aria-labelledby="categories-heading">
          <h2 id="categories-heading" className="text-base md:text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-5 rounded-full inline-block bg-red-600" aria-hidden="true" />
            Popular Categories
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 md:gap-3">
            {categories.map(cat => (
              <Link key={cat.slug} href={cat.href}
                style={{ backgroundColor: cat.color, color: cat.textColor }}
                className="flex flex-col items-center gap-1.5 rounded-xl p-3 text-center hover:opacity-85 transition-opacity border border-black/5">
                <span className="text-2xl" role="img" aria-label={cat.name}>{cat.icon}</span>
                <span className="text-xs font-semibold leading-tight">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Two-column: Latest Jobs + Results ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Latest Jobs (2/3 width on desktop) */}
          <section className="lg:col-span-2" aria-labelledby="jobs-heading">
            <SectionCard>
              <div className="p-4">
                <div id="jobs-heading">
                  <SectionHeading title="Latest Sarkari Jobs" viewAllHref="/jobs" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  {latestJobs.map(job => (
                    <JobCard key={job.slug} job={job} />
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <Link href="/jobs"
                    style={{ color: '#1a56db', borderColor: '#1a56db' }}
                    className="inline-flex items-center gap-2 border rounded-full px-5 py-2 text-sm font-semibold hover:bg-blue-50 transition-colors">
                    View All Jobs <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </SectionCard>
          </section>

          {/* Results sidebar (1/3 width) */}
          <section className="space-y-4" aria-labelledby="results-heading">
            <SectionCard>
              <div className="p-4">
                <div id="results-heading">
                  <SectionHeading title="Latest Results" viewAllHref="/results" />
                </div>
                <div className="space-y-1 mt-2 divide-y divide-gray-100">
                  {latestResults.map(result => (
                    <div key={result.slug} className="py-1.5 first:pt-0">
                      <ResultCard result={result} compact />
                    </div>
                  ))}
                </div>
              </div>
            </SectionCard>

            <SectionCard>
              <div className="p-4">
                <SectionHeading title="Admit Cards" viewAllHref="/admit-card" />
                <div className="space-y-1 mt-2 divide-y divide-gray-100">
                  {latestAdmitCards.map(ac => (
                    <div key={ac.slug} className="py-1.5 first:pt-0">
                      <AdmitCardCard admitCard={ac} compact />
                    </div>
                  ))}
                </div>
              </div>
            </SectionCard>
          </section>
        </div>

        {/* ── Railway Jobs ── */}
        <section aria-labelledby="railway-heading">
          <SectionCard>
            <div className="p-4">
              <div id="railway-heading">
                <SectionHeading title="🚂 Railway Jobs" viewAllHref="/railway-jobs" />
              </div>
              {railwayJobs.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                  {railwayJobs.map(job => <JobCard key={job.slug} job={job} />)}
                </div>
              ) : (
                <div className="mt-3 space-y-1 divide-y divide-gray-100">
                  {latestJobs.slice(0, 3).map(job => (
                    <div key={job.slug} className="py-1.5 first:pt-0"><JobCard job={job} compact /></div>
                  ))}
                </div>
              )}
              <div className="mt-3">
                <Link href="/railway-jobs" className="text-sm font-semibold flex items-center gap-1 hover:underline" style={{ color: '#1a56db' }}>
                  All Railway Jobs <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </SectionCard>
        </section>

        {/* ── Banking Jobs ── */}
        <section aria-labelledby="banking-heading">
          <SectionCard>
            <div className="p-4">
              <div id="banking-heading">
                <SectionHeading title="🏦 Banking Jobs" viewAllHref="/banking-jobs" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                {bankingJobs.length > 0
                  ? bankingJobs.map(job => <JobCard key={job.slug} job={job} />)
                  : latestJobs.slice(0, 3).map(job => <JobCard key={job.slug} job={job} />)
                }
              </div>
              <div className="mt-3">
                <Link href="/banking-jobs" className="text-sm font-semibold flex items-center gap-1 hover:underline" style={{ color: '#1a56db' }}>
                  All Banking Jobs <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </SectionCard>
        </section>

        {/* ── Educational Resources ── */}
        <section aria-labelledby="edu-heading">
          <div id="edu-heading">
            <SectionHeading title="📖 Educational Resources & Articles" viewAllHref="/blog" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {latestArticles.map(article => (
              <Link key={article.slug} href={`/blog/${article.slug}`}
                className="bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-md transition-all duration-200 group">
                <div className="flex items-center gap-2 mb-2">
                  <span className="js-tag">{article.category}</span>
                  <span className="text-xs text-gray-400">{article.readTime}</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 leading-snug mb-2">{article.title}</h3>
                <p className="text-xs text-gray-500 line-clamp-2">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Quick links to top exam sections ── */}
        <section aria-labelledby="exam-sections-heading">
          <h2 id="exam-sections-heading" className="text-base md:text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-5 rounded-full inline-block bg-red-600" aria-hidden="true" />
            Top Exam Sections
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { name: 'SSC Jobs', href: '/ssc', icon: <FileText size={20} />, desc: 'CGL, CHSL, MTS, GD & more', color: '#ebf5ff', textColor: '#1a56db' },
              { name: 'UPSC',     href: '/upsc', icon: <Landmark size={20} />, desc: 'IAS, IPS, IFS & Group A/B', color: '#f5f3ff', textColor: '#6d28d9' },
              { name: 'Railway',  href: '/railway-jobs', icon: <Train size={20} />, desc: 'RRB NTPC, Group D & ALP', color: '#fef2f2', textColor: '#b91c1c' },
              { name: 'Syllabus', href: '/syllabus', icon: <BookOpen size={20} />, desc: 'Exam patterns & syllabus', color: '#f0fdf4', textColor: '#15803d' },
            ].map(item => (
              <Link key={item.href} href={item.href}
                style={{ backgroundColor: item.color, color: item.textColor }}
                className="rounded-xl p-4 hover:opacity-85 transition-opacity border border-black/5">
                <div className="mb-2">{item.icon}</div>
                <div className="font-bold text-sm">{item.name}</div>
                <div className="text-xs opacity-75 mt-0.5">{item.desc}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section aria-labelledby="faq-heading">
          <div id="faq-heading">
            <SectionHeading title="Frequently Asked Questions" />
          </div>
          <div className="max-w-3xl">
            <FAQAccordion faqs={homeFAQs} />
          </div>
        </section>

      </div>
    </>
  );
}
