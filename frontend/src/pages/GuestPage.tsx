import { ArrowRight, Sparkles, Ticket } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function GuestPage() {
  const { continueAsGuest } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const startGuestFlow = async () => {
      setLoading(true);
      setError('');

      try {
        await continueAsGuest();
        navigate('/dashboard');
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Unable to start a guest session.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    startGuestFlow();
  }, [continueAsGuest, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(217,70,239,0.2),_transparent_35%),linear-gradient(135deg,_#020617,_#111827)] px-4 py-12 text-slate-100">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 text-center shadow-2xl shadow-fuchsia-950/40 backdrop-blur-xl">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-fuchsia-500/40 bg-fuchsia-500/10">
          <Ticket className="h-7 w-7 text-fuchsia-300" />
        </div>
        <div className="mb-6 flex items-center justify-center gap-2 text-fuchsia-200">
          <Sparkles className="h-4 w-4" />
          Instant access
        </div>
        <h1 className="text-3xl font-semibold text-white">Continuing as a guest</h1>
        <p className="mt-3 text-slate-300">
          A temporary session is being prepared so you can browse the experience right away.
        </p>

        {error ? <p className="mt-4 rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-200">{error}</p> : null}

        <button
          onClick={() => navigate('/login')}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-fuchsia-400/40 hover:bg-fuchsia-500/10"
        >
          {loading ? 'Preparing session...' : 'Go back'} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
