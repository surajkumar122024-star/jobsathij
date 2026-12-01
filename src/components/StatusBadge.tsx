// ─── StatusBadge ─────────────────────────────────────────────────────────────
const cfg: Record<string, { label: string; bg: string; text: string; border: string }> = {
  new:           { label: 'New',         bg: '#ebf5ff', text: '#1a56db', border: '#bfdbfe' },
  active:        { label: 'Active',      bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  upcoming:      { label: 'Upcoming',    bg: '#fefce8', text: '#a16207', border: '#fde68a' },
  closed:        { label: 'Closed',      bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
  declared:      { label: 'Declared',    bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  expected:      { label: 'Expected',    bg: '#fff7ed', text: '#c2410c', border: '#fed7aa' },
  'not-declared':{ label: 'Not Declared',bg: '#f9fafb', text: '#6b7280', border: '#e5e7eb' },
  available:     { label: 'Available',   bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  'not-released':{ label: 'Not Released',bg: '#f9fafb', text: '#6b7280', border: '#e5e7eb' },
  provisional:   { label: 'Provisional', bg: '#fefce8', text: '#a16207', border: '#fde68a' },
  released:      { label: 'Released',    bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  final:         { label: 'Final',       bg: '#ebf5ff', text: '#1a56db', border: '#bfdbfe' },
};

export function StatusBadge({ status }: { status: string }) {
  const c = cfg[status] ?? { label: status, bg: '#f9fafb', text: '#374151', border: '#e5e7eb' };
  return (
    <span style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap flex-shrink-0">
      {c.label}
    </span>
  );
}
