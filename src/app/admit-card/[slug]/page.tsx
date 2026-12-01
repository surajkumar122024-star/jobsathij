import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { admitCards, getAdmitCardBySlug } from '@/lib/admit-cards';
import { StatusBadge } from '@/components/StatusBadge';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FAQAccordion } from '@/components/FAQAccordion';

export async function generateStaticParams() { return admitCards.map(a => ({ slug: a.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ac = getAdmitCardBySlug(slug);
  if (!ac) return { title: 'Admit Card Not Found' };
  return {
    title: `${ac.title} — Download Hall Ticket`,
    description: `${ac.shortDescription} | Exam Date: ${ac.examDate} | Release: ${ac.releaseDate}`,
    alternates: { canonical: `https://jobsathiindia.in/admit-card/${slug}` },
  };
}

export default async function AdmitCardDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ac = getAdmitCardBySlug(slug);
  if (!ac) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-5">
      <Breadcrumb items={[{ label: 'Admit Card', href: '/admit-card' }, { label: ac.organization }]} />

      <div className="mt-4 mb-6 bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <h1 className="text-xl md:text-2xl font-extrabold text-gray-900 flex-1">{ac.title}</h1>
          <StatusBadge status={ac.status} />
        </div>
        <p className="text-sm text-gray-600 mb-4">{ac.shortDescription}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: 'Organization',   value: ac.organization },
            { label: 'Admit Card Date',value: ac.releaseDate },
            { label: 'Exam Date',      value: ac.examDate, orange: true },
          ].map(item => (
            <div key={item.label} className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-xs text-gray-500 mb-1">{item.label}</p>
              <p className={`text-sm font-bold ${item.orange ? 'text-orange-700' : 'text-gray-800'}`}>{item.value}</p>
            </div>
          ))}
        </div>
        <div className="demo-notice mt-4">⚠️ <strong>Demo Data</strong> — download admit card only from <a href={ac.officialWebsite} target="_blank" rel="noopener noreferrer" className="underline">{ac.officialWebsite}</a></div>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">ℹ️ Exam Details</h2>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm text-gray-700">{ac.examDetails}</div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">📋 Information Required to Download</h2>
          <ul className="space-y-2">
            {ac.requiredInfo.map((info, i) => (
              <li key={i} className="flex items-center gap-2 bg-white border border-gray-100 rounded-lg px-3 py-2 text-sm text-gray-700">
                <span className="text-blue-500">•</span> {info}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">📥 How to Download Admit Card</h2>
          <ol className="space-y-2">
            {ac.howToDownload.map((step, i) => (
              <li key={i} className="flex items-start gap-3 bg-white border border-gray-100 rounded-xl p-3 text-sm text-gray-700">
                <span className="w-6 h-6 rounded-full bg-orange-600 text-white text-xs flex items-center justify-center font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">🔗 Important Links</h2>
          <div className="space-y-2">
            {ac.importantLinks.map((link, i) => (
              <a key={i} href={link.url === '#' ? undefined : link.url} target={link.url !== '#' ? '_blank' : undefined} rel="noopener noreferrer"
                className={`flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border text-sm transition-colors
                  ${link.url === '#' ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-default' : 'border-orange-200 bg-orange-50 text-orange-900 hover:bg-orange-100'}`}>
                <span className="flex items-center gap-2"><ExternalLink size={13} />{link.label}</span>
                {link.url === '#' && <span className="text-xs text-gray-400">[DEMO]</span>}
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-red-600">❓ FAQ</h2>
          <FAQAccordion faqs={ac.faqs} />
        </section>

        <div className="pt-4 border-t border-gray-200">
          <Link href="/admit-card" className="text-sm font-semibold text-blue-700 hover:underline">← Back to Admit Cards</Link>
        </div>
      </div>
    </div>
  );
}
