import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-slate-300 shadow-inner shadow-black/20">
      <Search className="h-4 w-4 text-slate-400" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title or creator"
        className="w-full bg-transparent text-sm outline-none"
      />
    </label>
  );
}
