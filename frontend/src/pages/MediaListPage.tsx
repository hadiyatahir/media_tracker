import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import MediaGrid from '../components/media/MediaGrid';
import SearchBar from '../components/ui/SearchBar';
import FilterPanel from '../components/ui/FilterPanel';
import EmptyState from '../components/ui/EmptyState';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ConfirmationModal from '../components/ui/ConfirmationModal';
import { fetchMedia, deleteMedia } from '../services/media';
import type { MediaItem, MediaStatus, MediaType } from '../types/media';

export default function MediaListPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<MediaType | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<MediaStatus | 'ALL'>('ALL');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadMedia = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchMedia();
        setItems(data);
      } catch (err) {
        setError('Unable to load your media right now.');
      } finally {
        setLoading(false);
      }
    };

    void loadMedia();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesQuery = `${item.title} ${item.creator}`.toLowerCase().includes(query.toLowerCase());
      const matchesType = typeFilter === 'ALL' || item.type === typeFilter;
      const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
      return matchesQuery && matchesType && matchesStatus;
    });
  }, [items, query, typeFilter, statusFilter]);

  const handleDelete = async () => {
    if (!selectedMedia) return;

    const previousItems = items;
    setItems((current) => current.filter((item) => item.id !== selectedMedia.id));
    try {
      await deleteMedia(selectedMedia.id);
      setSelectedMedia(null);
    } catch {
      setItems(previousItems);
      setError('Delete failed. Please try again.');
      setSelectedMedia(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[2rem] border border-fuchsia-400/20 bg-gradient-to-br from-fuchsia-500/15 to-slate-900 p-7 md:flex-row md:items-end">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200">Your collection</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Every story you want to remember.</h1>
          <p className="mt-2 max-w-2xl text-slate-300">Browse your saved books and movies with a calm, cinematic interface.</p>
        </div>
        <Link to="/media/new" className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-fuchsia-400">
          <Plus className="h-4 w-4" /> Add media
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <SearchBar value={query} onChange={setQuery} />
        <FilterPanel type={typeFilter} status={statusFilter} onTypeChange={setTypeFilter} onStatusChange={setStatusFilter} />
      </div>

      {error ? <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-200">{error}</div> : null}

      {loading ? <LoadingSpinner label="Loading your collection…" /> : null}

      {!loading && filteredItems.length === 0 ? (
        <EmptyState title="Nothing matches your filters yet" description="Add a new title or adjust the search to explore your collection." />
      ) : null}

      {!loading && filteredItems.length > 0 ? <MediaGrid items={filteredItems} onDelete={setSelectedMedia} /> : null}

      <ConfirmationModal
        open={Boolean(selectedMedia)}
        title="Delete this entry?"
        description={`Remove ${selectedMedia?.title ?? 'this media'} from your collection?`}
        onConfirm={handleDelete}
        onCancel={() => setSelectedMedia(null)}
      />
    </div>
  );
}
