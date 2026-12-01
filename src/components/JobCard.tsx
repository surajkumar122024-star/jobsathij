import Link from 'next/link';
import { type Job } from '@/lib/jobs';
import { StatusBadge } from './StatusBadge';
import { Calendar, Users, Building2 } from 'lucide-react';

export function JobCard({ job, compact = false }: { job: Job; compact?: boolean }) {
  const lastDateStr = new Date(job.lastDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  if (compact) {
    return (
      <Link href={`/jobs/${job.slug}`} className="block group hover:bg-blue-50 rounded-lg p-2 -mx-2 transition-colors">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-gray-800 group-hover:text-blue-700 line-clamp-2 leading-snug flex-1">{job.title}</p>
          <StatusBadge status={job.status} />
        </div>
        <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-gray-500">
          <span className="flex items-center gap-1"><Users size={10} />{job.totalVacancies.toLocaleString('en-IN')} posts</span>
          <span className="flex items-center gap-1 text-red-600 font-medium"><Calendar size={10} />Last: {lastDateStr}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/jobs/${job.slug}`}
      className="block bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-500 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 line-clamp-2 leading-snug flex-1">{job.title}</h3>
        <StatusBadge status={job.status} />
      </div>
      <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
        <Building2 size={11} /><span className="truncate">{job.organization}</span>
      </div>
      <p className="text-xs text-gray-500 line-clamp-2 mb-3">{job.shortDescription}</p>
      <div className="flex flex-wrap items-center gap-3 text-xs border-t border-gray-100 pt-2">
        <span className="flex items-center gap-1 text-gray-600">
          <Users size={11} /><span className="font-semibold text-blue-700">{job.totalVacancies.toLocaleString('en-IN')}</span> Vacancies
        </span>
        <span className="flex items-center gap-1 text-gray-600">
          <Calendar size={11} />Last: <span className="font-semibold text-red-600">{lastDateStr}</span>
        </span>
      </div>
      <div className="mt-2">
        <span className="js-tag">{job.category.toUpperCase()}</span>
      </div>
    </Link>
  );
}
