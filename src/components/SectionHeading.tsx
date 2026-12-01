import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function SectionHeading({
  title, viewAllHref, viewAllLabel = 'View All',
}: { title: string; viewAllHref?: string; viewAllLabel?: string }) {
  return (
    <div className="flex items-center justify-between mb-3 pb-2 border-b-2" style={{ borderColor: '#e02424' }}>
      <h2 className="text-base md:text-lg font-bold text-gray-900 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full inline-block" style={{ backgroundColor: '#e02424' }} aria-hidden="true" />
        {title}
      </h2>
      {viewAllHref && (
        <Link href={viewAllHref}
          className="text-xs font-semibold flex items-center gap-0.5 transition-colors hover:underline"
          style={{ color: '#1a56db' }}>
          {viewAllLabel} <ChevronRight size={13} />
        </Link>
      )}
    </div>
  );
}

export function SectionCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
