import { ArrowRight, PlayCircle, Sparkles, ShieldCheck, WandSparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const highlights = [
  { title: 'Curate your watchlist', text: 'Track movies, books, and hidden gems in one calm, cinematic space.' },
  { title: 'Personal milestones', text: 'Celebrate progress with status updates, ratings, and reflective notes.' },
  { title: 'Guest ready', text: 'Jump in instantly or create an account when you are ready.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(217,70,239,0.25),_transparent_35%),linear-gradient(135deg,_#020617,_#111827)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-4 py-2 text-sm text-fuchsia-200">
              <Sparkles className="h-4 w-4" />
              Your next favorite story, beautifully tracked
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Track every story you love with cinematic calm.
              </h1>
              <p className="max-w-2xl text-lg text-slate-300 sm:text-xl">
                Media Tracker turns your reading and viewing life into a polished, immersive dashboard designed for curious minds and modern portfolios.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/signup" className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-5 py-3 font-medium text-white transition hover:bg-fuchsia-400">
                Create free account <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/guest" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-medium text-slate-100 transition hover:border-fuchsia-400/40 hover:bg-fuchsia-500/10">
                <PlayCircle className="h-4 w-4" /> Continue as guest
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Secure auth</div>
              <div className="flex items-center gap-2"><WandSparkles className="h-4 w-4 text-cyan-400" /> Tailored UI</div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-fuchsia-950/40 backdrop-blur-xl">
            <div className="space-y-4">
              {highlights.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-fuchsia-400/40">
                  <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                  <p className="mt-2 text-sm text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
