'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronDown } from 'lucide-react';
import { navCategories } from '@/lib/categories';

const primaryNav = [
  { name: 'Latest Jobs', href: '/jobs' },
  { name: 'Results',     href: '/results' },
  { name: 'Admit Card',  href: '/admit-card' },
  { name: 'Answer Key',  href: '/answer-key' },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [moreOpen, setMoreOpen]   = useState(false);
  const [query, setQuery]         = useState('');

  // close mobile menu on nav
  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) window.location.href = `/jobs?q=${encodeURIComponent(query.trim())}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm" role="banner">
      {/* ── Top blue bar ── */}
      <div style={{ backgroundColor: '#1a56db' }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 flex items-center justify-between h-14 md:h-16 gap-2">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0" aria-label="JobSathi India Home">
            <span style={{ backgroundColor: '#e02424' }} className="text-white font-black text-xl px-2.5 py-1 rounded leading-none select-none">
              JS
            </span>
            <div className="leading-none">
              <span className="text-white font-bold text-lg tracking-tight block leading-tight">JobSathi</span>
              <span className="text-blue-200 text-[11px] font-medium leading-none">India</span>
            </div>
          </Link>

          {/* Desktop search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-4 relative" role="search">
            <input
              type="search" value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search Sarkari jobs, results, admit cards…"
              aria-label="Search"
              className="w-full py-2 pl-4 pr-12 text-sm rounded-full border-2 border-blue-400 focus:border-white focus:outline-none bg-blue-800/40 text-white placeholder-blue-200"
            />
            <button type="submit" aria-label="Search" className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 text-blue-700 hover:bg-blue-50 transition-colors">
              <Search size={14} />
            </button>
          </form>

          {/* Mobile icons */}
          <div className="flex items-center gap-1 md:hidden">
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors" aria-label="Search" aria-expanded={searchOpen}>
              <Search size={20} />
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors" aria-label="Menu" aria-expanded={menuOpen} aria-controls="mobile-nav">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {searchOpen && (
          <div className="md:hidden px-3 pb-3">
            <form onSubmit={handleSearch} className="relative" role="search">
              <input
                type="search" value={query} onChange={e => setQuery(e.target.value)} autoFocus
                placeholder="Search jobs, results…" aria-label="Search"
                className="w-full py-2.5 pl-4 pr-11 text-sm rounded-full bg-white text-gray-800 placeholder-gray-400 focus:outline-none"
              />
              <button type="submit" aria-label="Search" className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-700 text-white rounded-full p-1.5">
                <Search size={14} />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* ── Desktop nav bar ── */}
      <nav style={{ backgroundColor: '#1e429f' }} className="hidden md:block" aria-label="Primary">
        <div className="max-w-7xl mx-auto px-4 flex items-center h-10 gap-0.5">
          {primaryNav.map(item => (
            <Link key={item.href} href={item.href}
              className={`text-sm px-3 py-1.5 rounded transition-colors whitespace-nowrap font-medium
                ${isActive(item.href) ? 'bg-red-600 text-white' : 'text-blue-100 hover:bg-white/10 hover:text-white'}`}
            >
              {item.name}
            </Link>
          ))}

          {/* More dropdown */}
          <div className="relative" onMouseLeave={() => setMoreOpen(false)}>
            <button onMouseEnter={() => setMoreOpen(true)} onClick={() => setMoreOpen(!moreOpen)}
              className="text-sm px-3 py-1.5 rounded text-blue-100 hover:bg-white/10 hover:text-white flex items-center gap-1 font-medium"
              aria-haspopup="true" aria-expanded={moreOpen}
            >
              More <ChevronDown size={13} className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>
            {moreOpen && (
              <div className="absolute top-full left-0 mt-0 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-1 z-50">
                {navCategories.filter(c => !primaryNav.some(p => p.href === c.href)).map(item => (
                  <Link key={item.href} href={item.href} onClick={() => setMoreOpen(false)}
                    className={`block px-4 py-2 text-sm transition-colors
                      ${isActive(item.href) ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* ── Mobile slide-down menu ── */}
      {menuOpen && (
        <nav id="mobile-nav" className="md:hidden bg-white border-b border-gray-200 shadow-lg" aria-label="Mobile navigation">
          <div className="px-3 py-3 space-y-0.5 max-h-[75vh] overflow-y-auto">
            {navCategories.map(item => (
              <Link key={item.href} href={item.href}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${isActive(item.href) ? 'bg-blue-700 text-white' : 'text-gray-800 hover:bg-gray-100'}`}
              >
                {item.name}
              </Link>
            ))}
            <div className="border-t border-gray-100 pt-2 mt-2 space-y-0.5">
              {[
                { name: 'About JobSathi', href: '/about' },
                { name: 'Contact Us',    href: '/contact' },
                { name: 'Privacy Policy',href: '/privacy' },
                { name: 'Disclaimer',    href: '/disclaimer' },
              ].map(item => (
                <Link key={item.href} href={item.href} className="block px-3 py-2 text-xs text-gray-500 hover:bg-gray-50 rounded-lg">
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
