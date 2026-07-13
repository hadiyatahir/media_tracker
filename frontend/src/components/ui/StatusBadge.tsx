import type { MediaStatus } from '../../types/media';

const styles: Record<MediaStatus, string> = {
  PLANNED: 'border-amber-400/20 bg-amber-500/10 text-amber-200',
  IN_PROGRESS: 'border-cyan-400/20 bg-cyan-500/10 text-cyan-200',
  COMPLETED: 'border-emerald-400/20 bg-emerald-500/10 text-emerald-200',
};

export default function StatusBadge({ status }: { status: MediaStatus }) {
  return (
    <span className={`rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] ${styles[status]}`}>
      {status.replace('_', ' ')}
    </span>
  );
}
