import { Sparkles } from 'lucide-react';

export default function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-[1.75rem] border border-dashed border-white/10 bg-slate-900/60 p-10 text-center text-slate-300">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-fuchsia-400/20 bg-fuchsia-500/10">
        <Sparkles className="h-5 w-5 text-fuchsia-300" />
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm">{description}</p>
    </div>
  );
}
