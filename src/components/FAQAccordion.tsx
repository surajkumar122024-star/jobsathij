'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQ { question: string; answer: string }

export function FAQAccordion({ faqs, withSchema = true }: { faqs: FAQ[]; withSchema?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question', name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      {withSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      )}
      <div className="space-y-2">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-start justify-between px-4 py-3 text-left bg-white hover:bg-gray-50 transition-colors gap-3"
              aria-expanded={open === i}
            >
              <span className="text-sm font-semibold text-gray-900">{faq.question}</span>
              {open === i
                ? <ChevronUp size={16} className="flex-shrink-0 mt-0.5 text-blue-600" />
                : <ChevronDown size={16} className="flex-shrink-0 mt-0.5 text-gray-400" />}
            </button>
            {open === i && (
              <div className="px-4 pb-4 pt-1 bg-blue-50/50 text-sm text-gray-700 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
