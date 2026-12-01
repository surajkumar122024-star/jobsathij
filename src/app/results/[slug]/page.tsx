import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { results, getResultBySlug } from '@/lib/results';
import { StatusBadge } from '@/components/StatusBadge';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FAQAccordion } from '@/components/FAQAccordion';

export async function generateStaticParams() { return results.map(r => ({ slug: r.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const result = getResultBySlug(slug);
  if (!result) return { title: 'Result Not Found' };
  return {
    title: `${result.title} — Check Result & Cut-Off`,
    description: `${result.shortDescription} | Exam: ${result.examDate} | Result: ${result.resultDate}`,
    alternates: { canonical: `https://jobsathiindia.in/results/${slug}` },
  };
}

export default async function ResultDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = getResultBySlug(slug);
  if (!result) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-5">
      <Breadcrumb items={[{ label: 'Results', href: '/results' }, { label: result.organization }]} />

      <div className="mt-4 mb-6 bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <h1 className="text-xl md:text-2xl font-extrabold text-gray-900 flex-1">{result.title}</h1>
          <StatusBadge status={result.status} />
        </div>
        <p className="text-sm text-gray-600 mb-4">{result.shortDescription}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: 'Organization', value: result.organization },
            { label: 'Exam Date',    value: result.examDate },
            { label: 'Result Date',  value: result.resultDate, green: true },
          ].map(item => (
            <div key={item.label} className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">{item.label}</p>
              <p className={`text-sm font-bold ${item.green ? 'text-green-700' : 'text-gray-800'}`}>{item.value}</p>
            </div>
          ))}
        </div>
        <div className="demo-notice mt-4">⚠️ <strong>Demo Data</strong> — verify result from <a href={result.officialWebsite} target="_blank" rel="noopener noreferrer" className="underline">{result.officialWebsite}</a></div>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">📅 Important Dates</h2>
          <div className="overflow-x-auto">
            <table className="js-table">
              <thead><tr><th>Event</th><th>Date</th></tr></thead>
              <tbody>{result.importantDates.map((d, i) => <tr key={i}><td>{d.event}</td><td className="font-medium text-blue-800">{d.date}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">ℹ️ Exam Information</h2>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-700">{result.examInfo}</div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">📋 How to Check Result</h2>
          <ol className="space-y-2">
            {result.howToCheckResult.map((step, i) => (
              <li key={i} className="flex items-start gap-3 bg-white border border-gray-100 rounded-xl p-3 text-sm text-gray-700">
                <span className="w-6 h-6 rounded-full bg-green-700 text-white text-xs flex items-center justify-center font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">🔗 Important Links</h2>
          <div className="space-y-2">
            {result.importantLinks.map((link, i) => (
              <a key={i} href={link.url === '#' ? undefined : link.url} target={link.url !== '#' ? '_blank' : undefined} rel="noopener noreferrer"
                className={`flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border text-sm transition-colors
                  ${link.url === '#' ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-default' : link.isOfficial ? 'border-green-200 bg-green-50 text-green-900 hover:bg-green-100' : 'border-blue-100 bg-blue-50 text-blue-800 hover:bg-blue-100'}`}>
                <span className="flex items-center gap-2">
                  {link.isOfficial && <span className="text-green-700 font-bold text-xs">✅</span>}
                  <ExternalLink size={13} />{link.label}
                </span>
                {link.url === '#' && <span className="text-xs text-gray-400">[DEMO]</span>}
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">❓ FAQ</h2>
          <FAQAccordion faqs={result.faqs} />
        </section>

        <div className="pt-4 border-t border-gray-200">
          <Link href="/results" className="text-sm font-semibold text-blue-700 hover:underline">← Back to All Results</Link>
        </div>
      </div>
    </div>
  );
}
