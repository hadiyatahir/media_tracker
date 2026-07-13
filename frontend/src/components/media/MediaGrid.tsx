import MediaCard from './MediaCard';
import type { MediaItem } from '../../types/media';

export default function MediaGrid({ items, onDelete }: { items: MediaItem[]; onDelete: (media: MediaItem) => void }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <MediaCard key={item.id} media={item} onDelete={onDelete} />
      ))}
    </div>
  );
}
