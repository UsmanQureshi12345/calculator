import { useState, useEffect } from 'react';
import { Sigma, RefreshCcw, Plus } from 'lucide-react';

export default function SumCalculator() {
  const [input, setInput] = useState('1, 2, 3, 4, 5');
  const [stats, setStats] = useState<{sum: number, count: number, avg: number} | null>(null);

  useEffect(() => {
    const nums = input.split(/[,\s]+/)
      .map(n => parseFloat(n.trim()))
      .filter(n => !isNaN(n));
    
    if (nums.length === 0) {
        setStats(null);
        return;
    }

    const sum = nums.reduce((a, b) => a + b, 0);
    setStats({
        sum,
        count: nums.length,
        avg: sum / nums.length
    });
  }, [input]);

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="mb-8">
        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Numbers (comma or space separated)</label>
        <textarea 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="input-field h-32 py-4 resize-none font-mono text-lg"
          placeholder="e.g. 10, 20, 30, 40"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[var(--color-primary)] rounded-2xl p-8 text-center text-white">
              <span className="text-blue-200 text-xs uppercase font-bold block mb-2">Total Sum</span>
              <div className="text-4xl font-black">{stats?.sum.toLocaleString() || '0'}</div>
          </div>
          <div className="bg-slate-900 rounded-2xl p-8 text-center text-white">
              <span className="text-slate-400 text-xs uppercase font-bold block mb-2">Count</span>
              <div className="text-4xl font-black text-emerald-400">{stats?.count || '0'}</div>
          </div>
          <div className="bg-white border-2 border-slate-100 rounded-2xl p-8 text-center">
              <span className="text-slate-400 text-xs uppercase font-bold block mb-2">Average</span>
              <div className="text-4xl font-black text-slate-800">{stats?.avg.toFixed(2) || '0'}</div>
          </div>
      </div>

      <div className="mt-12 p-6 bg-slate-50 rounded-2xl border flex items-center justify-between">
          <div className="flex items-center gap-4 text-slate-500">
              <Sigma size={24} className="text-[var(--color-accent)]" />
              <span className="font-bold uppercase text-xs tracking-widest">Σ Formula Applied</span>
          </div>
          <button onClick={() => setInput('')} className="text-slate-400 hover:text-red-500 transition-colors flex items-center gap-2 font-bold text-sm">
              <RefreshCcw size={16} /> Reset
          </button>
      </div>
    </div>
  );
}
