import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink, CheckCircle, ChevronRight } from 'lucide-react';
import { jobs, getJobBySlug } from '@/lib/jobs';
import { StatusBadge } from '@/components/StatusBadge';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FAQAccordion } from '@/components/FAQAccordion';

// Generate static params for all job slugs
export async function generateStaticParams() {
  return jobs.map(j => ({ slug: j.slug }));
}

// Dynamic metadata per job
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return { title: 'Job Not Found' };
  return {
    title: `${job.title} — Apply Online, Eligibility & Dates`,
    description: `${job.shortDescription} | Total Vacancies: ${job.totalVacancies.toLocaleString('en-IN')} | Last Date: ${new Date(job.lastDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`,
    alternates: { canonical: `https://jobsathiindia.in/jobs/${slug}` },
    openGraph: {
      title: job.title,
      description: job.shortDescription,
      url: `https://jobsathiindia.in/jobs/${slug}`,
      type: 'article',
    },
  };
}

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: job.title,
    description: job.shortDescription,
    author: { '@type': 'Organization', name: 'JobSathi India' },
    publisher: { '@type': 'Organization', name: 'JobSathi India' },
    datePublished: job.publishedDate,
    dateModified: job.publishedDate,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://jobsathiindia.in/jobs/${slug}` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <div className="max-w-4xl mx-auto px-4 py-5">
        <Breadcrumb items={[{ label: 'Latest Jobs', href: '/jobs' }, { label: job.organization }]} />

        {/* Title block */}
        <div className="mt-4 mb-6 bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <h1 className="text-xl md:text-2xl font-extrabold text-gray-900 leading-tight flex-1">{job.title}</h1>
            <StatusBadge status={job.status} />
          </div>
          <p className="text-sm text-gray-600 mb-4">{job.shortDescription}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Total Vacancies', value: job.totalVacancies.toLocaleString('en-IN'), highlight: true },
              { label: 'Last Date',       value: new Date(job.lastDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }), highlight: true, red: true },
              { label: 'Organization',    value: job.organization },
              { label: 'Category',        value: job.category.toUpperCase() },
            ].map(item => (
              <div key={item.label} className="bg-gray-50 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                <p className={`text-sm font-bold ${item.red ? 'text-red-600' : item.highlight ? 'text-blue-700' : 'text-gray-800'}`}>{item.value}</p>
              </div>
            ))}
          </div>

          <div className="demo-notice mt-4">
            ⚠️ <strong>Demo Data:</strong> This is a sample/demo job listing. Dates, vacancies and eligibility shown here are NOT real. Always verify from <a href={job.officialWebsite} target="_blank" rel="noopener noreferrer" className="underline font-semibold">{job.officialWebsite}</a>.
          </div>
        </div>

        {/* TOC quick links */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 text-sm">
          <p className="font-semibold text-blue-900 mb-2">Quick Navigation</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {['Important Dates', 'Application Fee', 'Vacancy Details', 'Eligibility', 'Selection Process', 'Salary', 'How to Apply', 'Important Links', 'FAQ'].map(section => (
              <a key={section} href={`#${section.toLowerCase().replace(/\s+/g, '-')}`} className="text-blue-700 hover:underline flex items-center gap-0.5">
                <ChevronRight size={12} />{section}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-6">

          {/* Important Dates */}
          <section id="important-dates">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">📅 Important Dates</h2>
            <div className="overflow-x-auto">
              <table className="js-table">
                <thead><tr><th>Event</th><th>Date</th></tr></thead>
                <tbody>{job.importantDates.map((d, i) => <tr key={i}><td>{d.event}</td><td className="font-medium text-blue-800">{d.date}</td></tr>)}</tbody>
              </table>
            </div>
          </section>

          {/* Application Fee */}
          <section id="application-fee">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">💳 Application Fee</h2>
            <div className="overflow-x-auto">
              <table className="js-table">
                <thead><tr><th>Category</th><th>Fee</th><th>Payment Mode</th></tr></thead>
                <tbody>{job.applicationFee.map((f, i) => <tr key={i}><td>{f.category}</td><td className="font-semibold text-green-800">{f.amount}</td><td className="text-gray-600 text-xs">{f.mode ?? '—'}</td></tr>)}</tbody>
              </table>
            </div>
          </section>

          {/* Age Limit */}
          <section id="age-limit">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">🎂 Age Limit</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm">
              <p><span className="font-semibold">Minimum Age:</span> {job.ageLimit.min} years</p>
              <p className="mt-1"><span className="font-semibold">Maximum Age:</span> {job.ageLimit.max} years</p>
              {job.ageLimit.relaxation && <p className="mt-2 text-gray-600 text-xs bg-gray-50 rounded p-2">{job.ageLimit.relaxation}</p>}
            </div>
          </section>

          {/* Vacancy Details */}
          <section id="vacancy-details">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">📊 Vacancy Details</h2>
            <div className="overflow-x-auto">
              <table className="js-table">
                <thead><tr><th>Post Name</th><th>Vacancies</th></tr></thead>
                <tbody>
                  {job.vacancyDetails.map((v, i) => <tr key={i}><td>{v.post}</td><td className="font-bold text-blue-800">{v.vacancies.toLocaleString('en-IN')}</td></tr>)}
                  <tr className="bg-blue-50"><td className="font-bold">Total</td><td className="font-bold text-blue-800">{job.totalVacancies.toLocaleString('en-IN')}</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Eligibility */}
          <section id="eligibility">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">✅ Eligibility</h2>
            <ul className="space-y-2">
              {job.eligibility.map((e, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700 bg-white border border-gray-100 rounded-lg p-3">
                  <CheckCircle size={14} className="flex-shrink-0 text-green-600 mt-0.5" /> {e}
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <h3 className="font-semibold text-sm text-gray-800 mb-2">Educational Qualification</h3>
              <ul className="space-y-1">
                {job.educationalQualification.map((q, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span> {q}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Selection Process */}
          <section id="selection-process">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">🎯 Selection Process</h2>
            <div className="flex flex-wrap gap-2">
              {job.selectionProcess.map((step, i) => (
                <div key={i} className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3 py-1.5 text-xs font-medium text-gray-700">
                  <span className="w-5 h-5 rounded-full bg-blue-700 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">{i + 1}</span>
                  {step}
                </div>
              ))}
            </div>
            <div className="mt-3 bg-white border border-gray-100 rounded-xl p-4 text-sm text-gray-700">
              <p className="font-semibold text-gray-900 mb-1">Exam Pattern</p>
              <p className="whitespace-pre-line">{job.examPattern}</p>
            </div>
          </section>

          {/* Salary */}
          <section id="salary">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">💰 Salary / Pay Scale</h2>
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm font-medium text-green-900">{job.salary}</div>
          </section>

          {/* Important Documents */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">📄 Important Documents</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {job.importantDocuments.map((doc, i) => (
                <div key={i} className="flex items-center gap-2 bg-white border border-gray-100 rounded-lg px-3 py-2 text-sm text-gray-700">
                  <span className="text-blue-500">📎</span> {doc}
                </div>
              ))}
            </div>
          </section>

          {/* How to Apply */}
          <section id="how-to-apply">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">📝 How to Apply</h2>
            <ol className="space-y-2">
              {job.howToApply.map((step, i) => (
                <li key={i} className="flex items-start gap-3 bg-white border border-gray-100 rounded-xl p-3 text-sm text-gray-700">
                  <span className="w-6 h-6 rounded-full bg-blue-700 text-white text-xs flex items-center justify-center font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          {/* Important Links */}
          <section id="important-links">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">🔗 Important Links</h2>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-green-800 bg-green-50 border border-green-200 rounded px-3 py-1 inline-block">✅ Official Links — from government websites</p>
              {job.importantLinks.filter(l => l.isOfficial).map((link, i) => (
                <a key={i} href={link.url === '#' ? undefined : link.url} target={link.url !== '#' ? '_blank' : undefined} rel="noopener noreferrer"
                  className={`flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border text-sm transition-colors
                    ${link.url === '#' ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-default' : 'border-green-200 bg-green-50 text-green-900 hover:bg-green-100'}`}>
                  <span className="flex items-center gap-2"><ExternalLink size={13} />{link.label}</span>
                  {link.url === '#' && <span className="text-xs text-gray-400">[DEMO]</span>}
                </a>
              ))}
              {job.importantLinks.filter(l => !l.isOfficial).map((link, i) => (
                <a key={i} href={link.url} className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-blue-100 bg-blue-50 text-blue-800 hover:bg-blue-100 text-sm transition-colors">
                  <ExternalLink size={13} />{link.label}
                </a>
              ))}
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded p-2 mt-1">
                ⚠️ Disclaimer: JobSathi India is an informational portal only. Always verify from the official website before applying.
              </p>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq">
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">❓ Frequently Asked Questions</h2>
            <FAQAccordion faqs={job.faqs} />
          </section>

          {/* Back link */}
          <div className="pt-4 border-t border-gray-200">
            <Link href="/jobs" className="text-sm font-semibold text-blue-700 hover:underline flex items-center gap-1">
              ← Back to All Jobs
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
