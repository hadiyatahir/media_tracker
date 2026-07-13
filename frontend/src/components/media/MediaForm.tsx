import { useEffect, useState } from 'react';
import type { MediaFormValues, MediaStatus, MediaType } from '../../types/media';

const emptyValues: MediaFormValues = {
  title: '',
  type: 'BOOK',
  creator: '',
  genre: '',
  status: 'PLANNED',
  rating: '',
  notes: '',
};

export default function MediaForm({
  initialValues,
  isSubmitting,
  onSubmit,
  submitLabel,
}: {
  initialValues?: Partial<MediaFormValues>;
  isSubmitting: boolean;
  onSubmit: (values: MediaFormValues) => void;
  submitLabel: string;
}) {
  const [values, setValues] = useState<MediaFormValues>({ ...emptyValues, ...initialValues });

  useEffect(() => {
    setValues({ ...emptyValues, ...initialValues });
  }, [initialValues]);

  const updateField = <K extends keyof MediaFormValues>(field: K, value: MediaFormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Title</span>
          <input required value={values.title} onChange={(event) => updateField('title', event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Creator</span>
          <input required value={values.creator} onChange={(event) => updateField('creator', event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Genre</span>
          <input required value={values.genre} onChange={(event) => updateField('genre', event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none" />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Type</span>
          <select value={values.type} onChange={(event) => updateField('type', event.target.value as MediaType)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none">
            <option value="BOOK">Book</option>
            <option value="MOVIE">Movie</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Status</span>
          <select value={values.status} onChange={(event) => updateField('status', event.target.value as MediaStatus)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none">
            <option value="PLANNED">Planned</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Rating</span>
          <input type="number" min="1" max="10" value={values.rating} onChange={(event) => updateField('rating', event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none" />
        </label>
      </div>
      <label className="block space-y-2 text-sm text-slate-300">
        <span>Notes</span>
        <textarea rows={4} value={values.notes} onChange={(event) => updateField('notes', event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none" />
      </label>
      <button type="submit" disabled={isSubmitting} className="rounded-full bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400 disabled:opacity-70">
        {isSubmitting ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
}
