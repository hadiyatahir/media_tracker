import { Compass, LibraryBig, PlusCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LibraryBig },
  { to: '/discover', label: 'Discover', icon: Compass },
  { to: '/media/new', label: 'Add Media', icon: PlusCircle },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-fuchsia-950/30 backdrop-blur-xl lg:block">
      <div className="space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${isActive ? 'bg-fuchsia-500/15 text-fuchsia-200' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
