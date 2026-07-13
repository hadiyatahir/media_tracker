import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import Footer from '../components/layout/Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(217,70,239,0.2),_transparent_35%),linear-gradient(135deg,_#020617,_#111827)] text-slate-100">
      <Navbar />
      <main className="mx-auto flex max-w-7xl flex-1 gap-6 px-6 py-8 lg:px-8">
        <Sidebar />
        <div className="flex-1 rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-fuchsia-950/30 backdrop-blur-xl">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
