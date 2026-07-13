import type { MediaStatus, MediaType } from '../../types/media';

export default function FilterPanel({
  type,
  status,
  onTypeChange,
  onStatusChange,
}: {
  type: MediaType | 'ALL';
  status: MediaStatus | 'ALL';
  onTypeChange: (value: MediaType | 'ALL') => void;
  onStatusChange: (value: MediaStatus | 'ALL') => void;
}) {
  return (
    <div className="flex flex-wrap gap-3 rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
      <select value={type} onChange={(event) => onTypeChange(event.target.value as MediaType | 'ALL')} className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-200 outline-none">
        <option value="ALL">All types</option>
        <option value="BOOK">Books</option>
        <option value="MOVIE">Movies</option>
      </select>
      <select value={status} onChange={(event) => onStatusChange(event.target.value as MediaStatus | 'ALL')} className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-200 outline-none">
        <option value="ALL">All statuses</option>
        <option value="PLANNED">Planned</option>
        <option value="IN_PROGRESS">In progress</option>
        <option value="COMPLETED">Completed</option>
      </select>
    </div>
  );
}
