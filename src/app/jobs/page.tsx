import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getLatestJobs } from '@/lib/jobs';
import { JobCard } from '@/components/JobCard';
import { SectionHeading, SectionCard } from '@/components/SectionHeading';
import { Breadcrumb } from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Latest Government Jobs 2025 — All Sarkari Jobs',
  description: 'Browse the latest central and state government job notifications including SSC, UPSC, Railway, Banking, Defence, Teaching and more.',
  alternates: { canonical: 'https://jobsathiindia.in/jobs' },
};

export default function JobsPage() {
  const jobs = getLatestJobs(20);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Latest Jobs' }]} />

      <div className="mt-3 mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">Latest Government Jobs 2025</h1>
        <p className="text-sm text-gray-500 mt-1">Showing {jobs.length} job notifications • <span className="text-amber-600">⚠️ Demo Data — verify from official sources</span></p>
      </div>

      <div className="demo-notice mb-6">
        ⚠️ <strong>Demo Data:</strong> All listings below are demo entries for demonstration. Always verify job details from the official government or exam authority website.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {jobs.map(job => (
          <JobCard key={job.slug} job={job} />
        ))}
      </div>
    </div>
  );
}
