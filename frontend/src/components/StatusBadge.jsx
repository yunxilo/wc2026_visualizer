const STATUS_STYLES = {
  live: 'border-[#22C55E]/30 bg-[#22C55E]/10 text-[#86EFAC]',
  mock: 'border-[#16ff84]/40 bg-[#16ff84]/10 text-white',
  api: 'border-[#16ff84]/40 bg-[#16ff84]/10 text-white',
  neutral: 'border-white/15 bg-white/[0.05] text-[#94A3B8]',
};

export default function StatusBadge({ children, tone = 'neutral' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide ${STATUS_STYLES[tone] || STATUS_STYLES.neutral}`}
    >
      {children}
    </span>
  );
}
