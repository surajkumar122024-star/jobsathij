import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  const all = [{ label: 'Home', href: '/' }, ...items];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `https://jobsathiindia.in${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-gray-500 flex-wrap">
        {all.map((item, i) => (
          <span key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={11} className="text-gray-400 flex-shrink-0" />}
            {i === 0 && <Home size={11} className="flex-shrink-0" />}
            {item.href && i < all.length - 1
              ? <Link href={item.href} className="hover:text-blue-700 transition-colors">{item.label}</Link>
              : <span className={i === all.length - 1 ? 'text-gray-700 font-medium' : ''}>{item.label}</span>
            }
          </span>
        ))}
      </nav>
    </>
  );
}
