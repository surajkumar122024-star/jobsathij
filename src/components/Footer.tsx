import Link from 'next/link';

const footerLinks = {
  'Quick Links': [
    { name: 'Latest Jobs',   href: '/jobs' },
    { name: 'Results',       href: '/results' },
    { name: 'Admit Card',    href: '/admit-card' },
    { name: 'Answer Key',    href: '/answer-key' },
    { name: 'Syllabus',      href: '/syllabus' },
    { name: 'Scholarships',  href: '/scholarship' },
  ],
  'Exam Categories': [
    { name: 'UPSC',          href: '/upsc' },
    { name: 'SSC',           href: '/ssc' },
    { name: 'Railway Jobs',  href: '/railway-jobs' },
    { name: 'Banking Jobs',  href: '/banking-jobs' },
    { name: 'Admission',     href: '/admission' },
  ],
  'Company': [
    { name: 'About Us',         href: '/about' },
    { name: 'Contact Us',       href: '/contact' },
    { name: 'Privacy Policy',   href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Disclaimer',       href: '/disclaimer' },
    { name: 'Editorial Policy', href: '/editorial-policy' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-8">
        {/* Brand + description */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="JobSathi India">
              <span style={{ backgroundColor: '#e02424' }} className="text-white font-black text-lg px-2 py-0.5 rounded">JS</span>
              <span className="text-white font-bold text-lg">JobSathi <span className="text-blue-400">India</span></span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your trusted source for latest government job notifications, exam results, admit cards and career guidance.
            </p>
            <div className="mt-4 text-xs text-amber-400 bg-amber-900/30 border border-amber-700/40 rounded p-2 leading-relaxed">
              ⚠️ All data shown is for informational purposes. Always verify from official websites.
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">{heading}</h3>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} JobSathi India. All rights reserved. | Not affiliated with any government body.</p>
          <p className="text-center md:text-right">
            Disclaimer: This is an independent informational website. All content is for general awareness only.
          </p>
        </div>
      </div>
    </footer>
  );
}
