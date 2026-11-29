import { LayoutDashboard, BookOpen, PenTool, BookMarked, BrainCircuit, Mic, BarChart3, RotateCcw, Lightbulb, FileText, History, HelpCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Perencanaan', icon: BookOpen, path: '/perencanaan' },
  { name: 'Bahan Ajar', icon: PenTool, path: '/bahan-ajar' },
  { name: 'LKPD & Aktivitas', icon: BookMarked, path: '/lkpd' },
  { name: 'Soal & Asesmen', icon: BrainCircuit, path: '/asesmen' },
  { name: 'Media Pembelajaran', icon: Mic, path: '/media' },
  { name: 'Analisis Hasil', icon: BarChart3, path: '/analisis' },
  { name: 'Remedial/Pengayaan', icon: RotateCcw, path: '/remedial' },
  { name: 'Ide Pembelajaran', icon: Lightbulb, path: '/ide' },
  { name: 'Administrasi', icon: FileText, path: '/administrasi' },
  { name: 'Riwayat', icon: History, path: '/riwayat' },
  { name: 'Panduan', icon: HelpCircle, path: '/panduan' },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-slate-50 h-screen p-4 border-r border-slate-200">
      <div className="font-bold text-blue-700 text-xl mb-8">AI Teaching Assistant</div>
      <nav>
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg mb-1 ${
                isActive ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            <item.icon size={20} />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
