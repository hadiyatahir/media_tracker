import { Star } from 'lucide-react';

export default function RatingStars({ rating }: { rating?: number | null }) {
  if (!rating) {
    return <span className="text-sm text-slate-400">Not rated yet</span>;
  }

  return (
    <div className="flex items-center gap-1 text-amber-300">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className={`h-4 w-4 ${index < Math.round(rating / 2) ? 'fill-current' : ''}`} />
      ))}
      <span className="ml-1 text-sm text-slate-300">{rating}/10</span>
    </div>
  );
}
