import type { Metadata } from 'next';
import Link from 'next/link';
import { getLatestResults } from '@/lib/results';
import { ResultCard } from '@/components/Cards';
import { Breadcrumb } from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Latest Sarkari Results 2025 — Check Your Exam Results',
  description: 'Check the latest government exam results including SSC, UPSC, Railway, Banking and state government exam results.',
  alternates: { canonical: 'https://jobsathiindia.in/results' },
};

export default function ResultsPage() {
  const results = getLatestResults(20);
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Results' }]} />
      <h1 className="text-2xl font-extrabold text-gray-900 mt-3 mb-2">Latest Sarkari Results 2025</h1>
      <p className="text-sm text-gray-500 mb-4">⚠️ Demo Data — Always verify results from official exam authority websites.</p>
      <div className="demo-notice mb-6">All result listings shown here are demo entries for demonstration purposes only.</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map(r => <ResultCard key={r.slug} result={r} />)}
      </div>
    </div>
  );
}
