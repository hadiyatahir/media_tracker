export default function LoadingSpinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-slate-300">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-fuchsia-400/30 border-t-fuchsia-400" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
