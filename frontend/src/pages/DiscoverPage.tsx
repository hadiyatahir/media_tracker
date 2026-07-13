import { Compass, Sparkles } from 'lucide-react';

export default function DiscoverPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
        <div className="flex items-center gap-3 text-fuchsia-200">
          <Compass className="h-5 w-5" />
          <p className="text-sm font-medium uppercase tracking-[0.3em]">Discover</p>
        </div>
        <h2 className="mt-4 text-3xl font-semibold text-white">A fresh space for your next obsession.</h2>
        <p className="mt-3 max-w-2xl text-slate-300">
          This page is intentionally styled as a polished placeholder, ready for your future recommendations and discovery modules.
        </p>
      </div>
      <div className="rounded-[2rem] border border-fuchsia-400/20 bg-gradient-to-br from-fuchsia-500/10 to-slate-900 p-8 text-slate-300">
        <div className="flex items-center gap-3">
          <Sparkles className="h-5 w-5 text-fuchsia-300" />
          <span className="font-medium text-white">Designed for momentum</span>
        </div>
        <p className="mt-3">The interface is built to feel premium, responsive, and portfolio-ready without committing to feature logic yet.</p>
      </div>
    </div>
  );
}
