import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link to="/dashboard" className="flex items-center gap-3 text-lg font-semibold tracking-wide text-white">
          <div className="rounded-2xl border border-fuchsia-500/40 bg-fuchsia-500/10 p-2">
            <Sparkles className="h-5 w-5 text-fuchsia-300" />
          </div>
          Media Tracker
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'text-fuchsia-300' : 'hover:text-white')}>Dashboard</NavLink>
          <NavLink to="/discover" className={({ isActive }) => (isActive ? 'text-fuchsia-300' : 'hover:text-white')}>Discover</NavLink>
          <NavLink to="/media/new" className={({ isActive }) => (isActive ? 'text-fuchsia-300' : 'hover:text-white')}>Add Media</NavLink>
        </nav>
        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-fuchsia-400/40 hover:bg-fuchsia-500/10"
        >
          <LogOut className="h-4 w-4" />
          {user?.type === 'guest' ? 'Exit guest' : 'Logout'}
        </button>
      </div>
    </header>
  );
}
