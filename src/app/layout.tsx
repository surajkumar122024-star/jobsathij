import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
   metadataBase: new URL('https://jobsathiindia.in'),
  verification: {
    google: 'GGvF0UPj84iXp1cP1DJ_wHErlNISZjBJvqL34DwgOOY',
  },
  title: {
    template: '%s | JobSathi India',
    default: 'Latest Government Jobs, Results, Admit Card & Career Updates | JobSathi India',
  },
  description:
    'JobSathi India — your reliable guide to the latest Sarkari job notifications, exam results, admit cards, answer keys, scholarships and government career updates across India.',
  keywords: [
    'sarkari job', 'government job', 'sarkari result', 'admit card', 'answer key',
    'SSC CGL', 'UPSC', 'IBPS PO', 'RRB NTPC', 'SBI clerk', 'railway jobs', 'banking jobs',
  ],
  authors: [{ name: 'JobSathi India' }],
  creator: 'JobSathi India',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://jobsathiindia.in',
    siteName: 'JobSathi India',
    title: 'Latest Government Jobs, Results & Admit Card | JobSathi India',
    description: 'Latest Sarkari jobs, exam results, admit cards and career updates for Indian government job aspirants.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'JobSathi India' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Latest Sarkari Jobs & Results | JobSathi India',
    description: 'Government job notifications, results, admit cards and more.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Organization + Website structured data
  const orgSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://jobsathiindia.in/#organization',
        name: 'JobSathi India',
        url: 'https://jobsathiindia.in',
        description: 'Independent government job information portal for Indian aspirants.',
      },
      {
        '@type': 'WebSite',
        '@id': 'https://jobsathiindia.in/#website',
        url: 'https://jobsathiindia.in',
        name: 'JobSathi India',
        publisher: { '@id': 'https://jobsathiindia.in/#organization' },
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://jobsathiindia.in/jobs?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <html lang="en-IN" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#f5f7fa] text-gray-900 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
