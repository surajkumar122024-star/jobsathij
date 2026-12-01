import Link from 'next/link';
import { type Result } from '@/lib/results';
import { type AdmitCard } from '@/lib/admit-cards';
import { StatusBadge } from './StatusBadge';
import { Calendar, ClipboardCheck, Download } from 'lucide-react';

export function ResultCard({ result, compact = false }: { result: Result; compact?: boolean }) {
  if (compact) {
    return (
      <Link href={`/results/${result.slug}`} className="block group hover:bg-green-50 rounded-lg p-2 -mx-2 transition-colors">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-gray-800 group-hover:text-green-700 line-clamp-2 leading-snug flex-1">{result.title}</p>
          <StatusBadge status={result.status} />
        </div>
        <div className="text-xs text-gray-500 mt-1">{result.organization} · Result: {result.resultDate}</div>
      </Link>
    );
  }

  return (
    <Link href={`/results/${result.slug}`}
      className="block bg-white border border-gray-200 rounded-xl p-4 hover:border-green-500 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-green-700 line-clamp-2 flex-1 leading-snug">{result.title}</h3>
        <StatusBadge status={result.status} />
      </div>
      <p className="text-xs text-gray-500 mb-2">{result.organization}</p>
      <div className="flex flex-wrap gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1"><ClipboardCheck size={11} />Exam: {result.examDate}</span>
        <span className="flex items-center gap-1 font-semibold text-green-700"><Calendar size={11} />Result: {result.resultDate}</span>
      </div>
      <div className="mt-2"><span className="js-tag">{result.category.toUpperCase()}</span></div>
    </Link>
  );
}

export function AdmitCardCard({ admitCard, compact = false }: { admitCard: AdmitCard; compact?: boolean }) {
  if (compact) {
    return (
      <Link href={`/admit-card/${admitCard.slug}`} className="block group hover:bg-orange-50 rounded-lg p-2 -mx-2 transition-colors">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-gray-800 group-hover:text-orange-700 line-clamp-2 leading-snug flex-1">{admitCard.title}</p>
          <StatusBadge status={admitCard.status} />
        </div>
        <div className="text-xs text-gray-500 mt-1">{admitCard.organization} · Exam: {admitCard.examDate}</div>
      </Link>
    );
  }

  return (
    <Link href={`/admit-card/${admitCard.slug}`}
      className="block bg-white border border-gray-200 rounded-xl p-4 hover:border-orange-400 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-orange-700 line-clamp-2 flex-1 leading-snug">{admitCard.title}</h3>
        <StatusBadge status={admitCard.status} />
      </div>
      <p className="text-xs text-gray-500 mb-2">{admitCard.organization}</p>
      <div className="flex flex-wrap gap-3 text-xs text-gray-500">
        <span className="flex items-center gap-1"><Download size={11} />Release: {admitCard.releaseDate}</span>
        <span className="flex items-center gap-1 font-semibold text-orange-700"><Calendar size={11} />Exam: {admitCard.examDate}</span>
      </div>
    </Link>
  );
}
