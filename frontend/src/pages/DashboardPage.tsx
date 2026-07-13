import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Film, Sparkles, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import MediaGrid from '../components/media/MediaGrid';
import EmptyState from '../components/ui/EmptyState';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { fetchMedia } from '../services/media';
import type { MediaItem } from '../types/media';

export default function DashboardPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadMedia = async () => {
      try {
        const data = await fetchMedia();
        setItems(data);
      } catch {
        setError('Failed to load your collection snapshot.');
      } finally {
        setLoading(false);
      }
    };

    void loadMedia();
  }, []);

  const stats = useMemo(() => {
    const completed = items.filter((item) => item.status === 'COMPLETED').length;
    const inProgress = items.filter((item) => item.status === 'IN_PROGRESS').length;
    const planned = items.filter((item) => item.status === 'PLANNED').length;
    return [
      { title: 'Completed', value: completed.toString(), icon: Film },
      { title: 'In progress', value: inProgress.toString(), icon: BookOpen },
      { title: 'Planned', value: planned.toString(), icon: TrendingUp },
    ];
  }, [items]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-fuchsia-400/20 bg-gradient-to-br from-fuchsia-500/15 to-slate-900 p-8">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/10 px-3 py-2 text-sm text-fuchsia-200">
          <Sparkles className="h-4 w-4" />
          Your private media universe
        </div>
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">Welcome back to your beautifully organized watchlist.</h1>
        <p className="max-w-2xl text-slate-300">Your collection is ready for more thoughtful notes, richer ratings, and brighter momentum.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map(({ title, value, icon: Icon }) => (
          <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{title}</p>
              <div className="rounded-xl border border-fuchsia-400/20 bg-fuchsia-500/10 p-2">
                <Icon className="h-4 w-4 text-fuchsia-300" />
              </div>
            </div>
            <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
          </div>
        ))}
      </div>

      {error ? <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-200">{error}</div> : null}

      {loading ? <LoadingSpinner label="Syncing your collection…" /> : null}

      {!loading && items.length === 0 ? (
        <EmptyState title="Your collection feels fresh" description="Start by adding your first book or movie and make this space your own." />
      ) : null}

      {!loading && items.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Latest entries</h2>
            <Link to="/media" className="text-sm text-fuchsia-300 transition hover:text-fuchsia-200">View all</Link>
          </div>
          <MediaGrid items={items.slice(0, 3)} onDelete={() => undefined} />
        </div>
      ) : null}
    </div>
  );
}
