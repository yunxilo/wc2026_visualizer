import { cleanScoreValue } from '../lib/tournament';

export default function ScoreInput({ value, onChange, label, className = '' }) {
  return (
    <input
      aria-label={label}
      className={`h-9 w-12 rounded-lg border border-white/10 bg-slate-950/80 text-center text-sm font-bold text-white outline-none transition focus:border-[#16ff84] focus:ring-2 focus:ring-[#16ff84]/20 ${className}`}
      inputMode="numeric"
      min="0"
      type="number"
      value={value}
      onChange={(event) => onChange(cleanScoreValue(event.target.value))}
    />
  );
}
