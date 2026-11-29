import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function PlanningTool() {
  const { educationLevel, grade, subject } = useApp();
  const [topic, setTopic] = useState('');
  const [goals, setGoals] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: `Buatkan rencana pembelajaran untuk jenjang ${educationLevel}, kelas ${grade}, mata pelajaran ${subject}, topik ${topic}, dengan tujuan ${goals}. Sesuaikan format dengan jenjang tersebut.` 
        }),
      });
      const data = await response.json();
      setResult(data.text);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Perencanaan Pembelajaran</h2>
      <div className="bg-white p-6 rounded-lg border border-slate-200 mb-6">
        <input className="w-full p-2 mb-4 border rounded" placeholder="Topik/Materi" value={topic} onChange={(e) => setTopic(e.target.value)} />
        <textarea className="w-full p-2 mb-4 border rounded" placeholder="Tujuan Pembelajaran" value={goals} onChange={(e) => setGoals(e.target.value)} rows={4} />
        <button onClick={generate} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
          {loading ? 'Memproses...' : 'Generate Rencana'}
        </button>
      </div>
      {result && <div className="bg-white p-6 rounded-lg border border-slate-200 whitespace-pre-wrap">{result}</div>}
    </div>
  );
}
