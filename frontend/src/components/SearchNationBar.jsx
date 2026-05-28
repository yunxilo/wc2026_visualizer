import { Search } from 'lucide-react';

export default function SearchNationBar({ value, onChange }) {
  return (
    <label className="flex min-h-12 items-center gap-3 rounded-2xl border border-[#263244] bg-[#030712]/70 px-4 text-[#94A3B8] shadow-inner shadow-black/30">
      <Search size={18} />
      <input
        className="min-w-0 flex-1 bg-transparent text-sm font-bold text-[#F8FAFC] outline-none placeholder:text-[#64748B]"
        placeholder="Search your nation"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
