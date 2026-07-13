import { PencilLine, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import RatingStars from '../ui/RatingStars';
import StatusBadge from '../ui/StatusBadge';
import type { MediaItem } from '../../types/media';

export default function MediaCard({ media, onDelete }: { media: MediaItem; onDelete: (media: MediaItem) => void }) {
  return (
    <article className="group rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-fuchsia-400/40">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200">{media.type}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{media.title}</h3>
          <p className="mt-1 text-sm text-slate-400">by {media.creator}</p>
        </div>
        <StatusBadge status={media.status} />
      </div>

      <div className="mt-5 space-y-3 text-sm text-slate-300">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
          <span>Genre</span>
          <span className="font-medium text-white">{media.genre}</span>
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
          <span>Rating</span>
          <RatingStars rating={media.rating ?? undefined} />
        </div>
      </div>

      {media.notes ? <p className="mt-5 line-clamp-3 text-sm text-slate-400">{media.notes}</p> : null}

      <div className="mt-6 flex items-center justify-end gap-2">
        <Link to={`/media/${media.id}/edit`} className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-fuchsia-400/40 hover:text-fuchsia-200">
          <PencilLine className="h-4 w-4" />
        </Link>
        <button onClick={() => onDelete(media)} className="rounded-full border border-rose-500/20 bg-rose-500/10 p-2 text-rose-200 transition hover:bg-rose-500/20">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
