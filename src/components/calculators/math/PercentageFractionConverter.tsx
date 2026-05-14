import { useState } from 'react';
import { ArrowRightLeft, Info, Percent } from 'lucide-react';
import { simplifyFraction } from '../../../lib/mathUtils';

export default function PercentageFractionConverter({ initialMode = 'p-to-f' }: { initialMode?: 'p-to-f' | 'f-to-p' }) {
  const [mode, setMode] = useState<'p-to-f' | 'f-to-p'>(initialMode);
  
  // Percent input
  const [percent, setPercent] = useState('75');
  
  // Fraction inputs
  const [fN, setFN] = useState('3');
  const [fD, setFD] = useState('4');

  const [result, setResult] = useState<{ label: string; value: string | [number, number] } | null>(null);

  const calculate = () => {
    if (mode === 'p-to-f') {
        const p = parseFloat(percent);
        if (isNaN(p)) return;
        
        // p% = p/100
        // Handle decimals in percentage (e.g., 37.5% -> 375/1000)
        const pStr = p.toString();
        const decimals = pStr.includes('.') ? pStr.split('.')[1].length : 0;
        const multiplier = Math.pow(10, decimals);
        
        const num = Math.round(p * multiplier);
        const den = 100 * multiplier;
        
        const [sn, sd] = simplifyFraction(num, den);
        setResult({ label: 'Simplified Fraction', value: [sn, sd] });
    } else {
        const n = parseInt(fN);
        const d = parseInt(fD);
        if (isNaN(n) || isNaN(d) || d === 0) return;
        
        const p = (n / d) * 100;
        setResult({ label: 'Percentage', value: p.toFixed(2).replace(/\.?0+$/, '') + '%' });
    }
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex justify-center mb-10">
          <div className="inline-flex bg-slate-100 p-1.5 rounded-2xl">
              <button 
                onClick={() => { setMode('p-to-f'); setResult(null); }}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${mode === 'p-to-f' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                  Percent → Fraction
              </button>
              <button 
                onClick={() => { setMode('f-to-p'); setResult(null); }}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${mode === 'f-to-p' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                  Fraction → Percent
              </button>
          </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-12">
          {mode === 'p-to-f' ? (
              <div className="relative">
                  <input 
                    type="number" 
                    value={percent} 
                    onChange={(e) => setPercent(e.target.value)} 
                    className="input-field w-40 text-center text-4xl font-black p-8 bg-slate-50 pr-12" 
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">%</span>
              </div>
          ) : (
              <div className="flex flex-col gap-2 items-center">
                  <input type="number" value={fN} onChange={(e) => setFN(e.target.value)} className="input-field w-24 text-center text-3xl font-black bg-slate-50" />
                  <div className="w-24 h-1.5 bg-slate-900 rounded-full"></div>
                  <input type="number" value={fD} onChange={(e) => setFD(e.target.value)} className="input-field w-24 text-center text-3xl font-black bg-slate-50" />
              </div>
          )}

          <button onClick={calculate} className="btn-primary p-7 rounded-2xl hover:scale-110 active:scale-95 transition-all shadow-xl shadow-blue-500/20">
              <ArrowRightLeft size={36} />
          </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-12 rounded-[2.5rem] text-center border-b-8 border-pink-500">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4 italic">{result.label}</span>
            <div className="flex justify-center items-center">
                {typeof result.value === 'string' ? (
                    <span className="text-8xl font-black text-white tracking-tighter">{result.value}</span>
                ) : (
                    <div className="flex flex-col items-center gap-4">
                        <span className="text-7xl font-black text-pink-400 leading-none">{result.value[0]}</span>
                        <div className="w-28 h-2 bg-white/20 rounded-full"></div>
                        <span className="text-7xl font-black text-pink-400 leading-none">{result.value[1]}</span>
                    </div>
                )}
            </div>
        </div>
      )}

      <div className="mt-12 p-8 bg-pink-50 rounded-3xl border border-pink-100 flex gap-4 items-start shadow-sm">
          <Percent className="text-pink-500 shrink-0 mt-1" />
          <div className="text-sm text-pink-900 leading-relaxed">
            <h4 className="font-bold text-pink-900 mb-1 uppercase tracking-tighter">Mathematical Bridge</h4>
            "Percent" literally means "per hundred". To convert to a fraction, put the percentage over 100 and simplify. To convert a fraction to a percent, simply divide the numerator by the denominator and multiply by 100.
          </div>
      </div>
    </div>
  );
}
