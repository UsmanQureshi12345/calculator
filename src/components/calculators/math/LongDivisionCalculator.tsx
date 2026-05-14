import { useState } from 'react';
import { Divide, RefreshCcw, Info } from 'lucide-react';

interface Props {
  initialMode?: 'remainder' | 'decimal';
}

export default function LongDivisionCalculator({ initialMode = 'remainder' }: Props) {
  const [dividend, setDividend] = useState('100');
  const [divisor, setDivisor] = useState('3');
  const [mode, setMode] = useState<'remainder' | 'decimal'>(initialMode);
  const [result, setResult] = useState<{quotient: number | string, remainder?: number} | null>(null);

  const calculate = () => {
    const d1 = parseFloat(dividend);
    const d2 = parseFloat(divisor);
    if (isNaN(d1) || isNaN(d2) || d2 === 0) return;

    if (mode === 'remainder') {
        const q = Math.floor(d1 / d2);
        const r = d1 % d2;
        setResult({ quotient: q, remainder: r });
    } else {
        const q = (d1 / d2).toFixed(4).replace(/\.?0+$/, '');
        setResult({ quotient: q });
    }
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
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Dividend (Inside)</label>
          <input 
            type="number" 
            value={dividend}
            onChange={(e) => setDividend(e.target.value)}
            className="input-field text-lg font-bold"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Divisor (Outside)</label>
          <input 
            type="number" 
            value={divisor}
            onChange={(e) => setDivisor(e.target.value)}
            className="input-field text-lg font-bold"
          />
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <button 
            onClick={() => setMode('remainder')} 
            className={`px-4 py-2 rounded-lg font-bold transition-all ${mode === 'remainder' ? 'bg-[var(--color-primary)] text-white' : 'bg-slate-100 text-slate-500'}`}
        >
            Remainder
        </button>
        <button 
            onClick={() => setMode('decimal')} 
            className={`px-4 py-2 rounded-lg font-bold transition-all ${mode === 'decimal' ? 'bg-[var(--color-primary)] text-white' : 'bg-slate-100 text-slate-500'}`}
        >
            Decimals
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <button onClick={calculate} className="btn-primary flex-grow text-lg h-14">Calculate Division</button>
        <button onClick={reset} className="p-4 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-slate-600"><RefreshCcw size={20} /></button>
      </div>

      {result && (
        <div className="space-y-6">
            <div className="bg-slate-900 p-10 rounded-2xl text-white font-mono flex flex-col items-center">
                <div className="relative text-5xl">
                    <div className="absolute -top-12 left-0 text-emerald-400 text-3xl">{result.quotient}</div>
                    <div className="border-t-4 border-l-4 border-white p-4 pl-8 rounded-tl-3xl">
                        {dividend}
                    </div>
                    <div className="absolute left-[-4rem] top-4 text-white">
                        {divisor}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center">
                    <span className="text-slate-400 text-xs uppercase font-bold block mb-1">Quotient</span>
                    <span className="text-3xl font-black text-[var(--color-primary)]">{result.quotient}</span>
                </div>
                {mode === 'remainder' && (
                    <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 text-center">
                        <span className="text-orange-700 text-xs uppercase font-bold block mb-1">Remainder</span>
                        <span className="text-3xl font-black text-orange-600">{result.remainder}</span>
                    </div>
                )}
            </div>
        </div>
      )}

      <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
          <h4 className="font-bold flex items-center gap-2 mb-2"><Info size={18} className="text-[var(--color-primary)]" /> Parts of Division</h4>
          <ul className="text-sm text-slate-600 space-y-2">
              <li><strong>Dividend:</strong> The value that is divided.</li>
              <li><strong>Divisor:</strong> The value that the dividend is divided by.</li>
              <li><strong>Quotient:</strong> The primary result of the division.</li>
              <li><strong>Remainder:</strong> The amount left over (if using remainder mode).</li>
          </ul>
      </div>
    </div>
  );
}
