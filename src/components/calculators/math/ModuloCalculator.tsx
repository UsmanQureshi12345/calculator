import { useState } from 'react';
import { RefreshCcw, Info } from 'lucide-react';

export default function ModuloCalculator() {
  const [dividend, setDividend] = useState('17');
  const [divisor, setDivisor] = useState('5');
  const [result, setResult] = useState<{mod: number, quotient: number} | null>(null);

  const calculate = () => {
    const a = parseInt(dividend);
    const n = parseInt(divisor);
    if (isNaN(a) || isNaN(n) || n === 0) return;
    
    setResult({
      mod: ((a % n) + n) % n,
      quotient: Math.floor(a / n)
    });
  };

  const reset = () => {
    setDividend('');
    setDivisor('');
    setResult(null);
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Dividend (a)</label>
          <input 
            type="number" 
            value={dividend}
            onChange={(e) => setDividend(e.target.value)}
            className="input-field text-lg font-bold"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Divisor (n)</label>
          <input 
            type="number" 
            value={divisor}
            onChange={(e) => setDivisor(e.target.value)}
            className="input-field text-lg font-bold"
          />
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <button onClick={calculate} className="btn-primary flex-grow text-lg h-14">Calculate Modulo</button>
        <button onClick={reset} className="p-4 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-slate-600"><RefreshCcw size={20} /></button>
      </div>

      {result !== null && (
        <div className="result-box bg-[var(--color-primary)] text-white border-none p-10 flex flex-col items-center">
            <span className="text-xs uppercase font-bold text-slate-400 mb-2">{dividend} mod {divisor} =</span>
            <div className="text-7xl font-black text-[var(--color-accent)] mb-6">{result.mod}</div>
            
            <div className="grid grid-cols-2 gap-8 w-full border-t border-white/10 pt-8">
                <div className="text-center">
                    <span className="text-slate-400 text-xs uppercase block mb-1">Quotient</span>
                    <span className="text-2xl font-bold">{result.quotient}</span>
                </div>
                <div className="text-center">
                    <span className="text-slate-400 text-xs uppercase block mb-1">Remainder</span>
                    <span className="text-2xl font-bold">{result.mod}</span>
                </div>
            </div>

            <div className="mt-8 p-4 bg-white/5 rounded-xl text-center w-full">
                <p className="text-slate-300 font-mono text-sm leading-relaxed">
                   {dividend} = ({result.quotient} × {divisor}) + {result.mod}
                </p>
            </div>
        </div>
      )}

      <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-200">
        <h4 className="font-bold flex items-center gap-2 mb-4"><Info size={18} className="text-[var(--color-primary)]" /> Modulo Operators in Languages</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="p-3 bg-white rounded-lg border text-sm"><span className="font-bold text-[var(--color-accent)]">JavaScript:</span> %</div>
            <div className="p-3 bg-white rounded-lg border text-sm"><span className="font-bold text-[var(--color-accent)]">Python:</span> %</div>
            <div className="p-3 bg-white rounded-lg border text-sm"><span className="font-bold text-[var(--color-accent)]">Java:</span> %</div>
            <div className="p-3 bg-white rounded-lg border text-sm"><span className="font-bold text-[var(--color-accent)]">C++:</span> %</div>
            <div className="p-3 bg-white rounded-lg border text-sm"><span className="font-bold text-[var(--color-accent)]">Excel:</span> MOD()</div>
            <div className="p-3 bg-white rounded-lg border text-sm"><span className="font-bold text-[var(--color-accent)]">SQL:</span> % or MOD</div>
        </div>
      </div>
    </div>
  );
}
