import { useState } from 'react';
import { Info, Scissors, RefreshCcw, LayoutGrid, Minus } from 'lucide-react';
import { simplifyFraction } from '../../../lib/mathUtils';

type AdvMode = 'square-root' | 'reciprocal' | 'negative' | 'big-simplify';

export default function AdvancedFractionOperations({ initialMode = 'square-root' }: { initialMode?: AdvMode }) {
  const [mode, setMode] = useState<AdvMode>(initialMode);
  
  const [num, setNum] = useState('16');
  const [den, setDen] = useState('25');
  
  const [result, setResult] = useState<{ n: number | string; d: number | string; comment: string } | null>(null);

  const calculate = () => {
    let n = parseInt(num);
    let d = parseInt(den);

    if (isNaN(n) || isNaN(d) || d === 0) return;

    switch (mode) {
      case 'square-root':
        const sn = Math.sqrt(n);
        const sd = Math.sqrt(d);
        if (Number.isInteger(sn) && Number.isInteger(sd)) {
            const [rsn, rsd] = simplifyFraction(sn, sd);
            setResult({ n: rsn, d: rsd, comment: `Perfect square roots found.` });
        } else {
            setResult({ 
                n: sn.toFixed(4).replace(/\.?0+$/, ''), 
                d: sd.toFixed(4).replace(/\.?0+$/, ''), 
                comment: `Approximated roots shown.` 
            });
        }
        break;
      case 'reciprocal':
        // Reciprocal of n/d is d/n
        if (n === 0) {
            alert('Numerator cannot be zero for reciprocal');
            return;
        }
        setResult({ n: d, d: n, comment: `Flipped fraction (inverted).` });
        break;
      case 'negative':
        // Just flips sign
        setResult({ n: -n, d: d, comment: `Unary negation applied.` });
        break;
      case 'big-simplify':
        const [bn, bd] = simplifyFraction(n, d);
        setResult({ n: bn, d: bd, comment: `Reduced to simplest terms.` });
        break;
    }
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-wrap justify-center gap-2 mb-10 overflow-x-auto p-2">
          {[
              { id: 'square-root', label: 'Square Root', icon: LayoutGrid },
              { id: 'reciprocal', label: 'Reciprocal', icon: RefreshCcw },
              { id: 'negative', label: 'Make Negative', icon: Minus },
              { id: 'big-simplify', label: 'Big Simplifier', icon: Scissors }
          ].map((m) => (
              <button 
                key={m.id}
                onClick={() => { setMode(m.id as AdvMode); setResult(null); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs transition-all whitespace-now8 shadow-sm ${mode === m.id ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-400 hover:text-slate-600 border border-slate-100'}`}
              >
                  <m.icon size={14} />
                  {m.label}
              </button>
          ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-12">
          <div className="flex flex-col gap-2 items-center">
              <input 
                type="number" 
                value={num} 
                onChange={(e) => setNum(e.target.value)} 
                className="input-field w-32 text-center text-4xl font-black bg-slate-50 border-2 border-slate-100" 
              />
              <div className="w-40 h-2 bg-slate-900 rounded-full"></div>
              <input 
                type="number" 
                value={den} 
                onChange={(e) => setDen(e.target.value)} 
                className="input-field w-32 text-center text-4xl font-black bg-slate-50 border-2 border-slate-100" 
              />
          </div>

          <button 
            onClick={calculate} 
            className="btn-primary w-24 h-24 rounded-[2rem] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20"
          >
              <LayoutGrid size={40} />
          </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-12 rounded-[4rem] text-center border-t-8 border-cyan-500 shadow-2xl">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">{mode.replace('-', ' ')} Result</span>
            <div className="flex flex-col items-center gap-4">
                <span className="text-8xl font-black text-cyan-400 leading-none">{result.n}</span>
                <div className="w-32 h-2 bg-white/10 rounded-full"></div>
                <span className="text-8xl font-black text-cyan-400 leading-none">{result.d}</span>
            </div>
            <p className="mt-8 text-slate-500 text-sm italic font-medium">{result.comment}</p>
        </div>
      )}

      <div className="mt-12 p-8 bg-cyan-50 rounded-3xl border border-cyan-100 flex gap-4 items-start">
        <Info className="text-cyan-500 shrink-0 mt-1" />
        <div className="text-sm text-cyan-900/70 leading-relaxed italic">
            <strong>{mode.charAt(0).toUpperCase() + mode.slice(1).replace('-', ' ')} Logic:</strong> {
                mode === 'square-root' ? "Taking the square root of a fraction is equivalent to taking the square root of the numerator and denominator separately." :
                mode === 'reciprocal' ? "The reciprocal is simply the fraction inverted. Multiply a fraction by its reciprocal and you always get 1." :
                mode === 'negative' ? "A negative fraction has a negative sign applied to either the numerator or the entire value." :
                "Simplifying reduces the fraction to its most basic form using the Greatest Common Divisor."
            }
        </div>
      </div>
    </div>
  );
}
