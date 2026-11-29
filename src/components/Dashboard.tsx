import { useApp } from '../context/AppContext';
import { BookOpen, PenTool, BookMarked, BrainCircuit, Mic, BarChart3, RotateCcw, Lightbulb } from 'lucide-react';

export default function Dashboard() {
  const { educationLevel, setEducationLevel, grade, setGrade, subject, setSubject } = useApp();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-2">Selamat Datang di AI Teaching Assistant</h1>
      <p className="text-slate-600 mb-8">Asisten AI untuk membantu merencanakan pembelajaran, membuat bahan ajar, menyusun asesmen, dan mengevaluasi hasil belajar.</p>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
        <h2 className="text-lg font-semibold mb-4">Pengaturan Konteks Pembelajaran</h2>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Jenjang</label>
            <select 
              value={educationLevel} 
              onChange={(e) => setEducationLevel(e.target.value as any)}
              className="w-full p-2 border border-slate-300 rounded-md"
            >
              <option>PAUD/TK</option>
              <option>SD</option>
              <option>SMP</option>
              <option>SMA</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Kelas</label>
            <input 
              type="text" 
              value={grade} 
              onChange={(e) => setGrade(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mata Pelajaran</label>
            <input 
              type="text" 
              value={subject} 
              onChange={(e) => setSubject(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md"
            />
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-4">Akses Cepat</h2>
      <div className="grid grid-cols-4 gap-4">
        {[
          { name: 'Buat Perangkat Ajar', icon: BookOpen },
          { name: 'Buat Bahan Ajar', icon: PenTool },
          { name: 'Buat LKPD', icon: BookMarked },
          { name: 'Buat Soal', icon: BrainCircuit },
          { name: 'Buat Media', icon: Mic },
          { name: 'Analisis Hasil', icon: BarChart3 },
          { name: 'Buat Remedial', icon: RotateCcw },
          { name: 'Cari Ide', icon: Lightbulb },
        ].map((tool) => (
          <button key={tool.name} className="p-4 bg-white rounded-lg border border-slate-200 hover:border-blue-300 flex flex-col items-center gap-2 text-slate-700 hover:text-blue-700">
            <tool.icon size={24} />
            <span className="text-sm font-medium">{tool.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
