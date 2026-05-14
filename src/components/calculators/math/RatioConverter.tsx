import { useState } from 'react';
import { ArrowRightLeft, Info, Percent, Calculator } from 'lucide-react';
import { simplifyFraction } from '../../../lib/mathUtils';

export default function RatioConverter() {
  const [mode, setMode] = useState<'ratio-to-fraction' | 'fraction-to-ratio'>('ratio-to-fraction');
  
  // Ratio inputs
  const [r1, setR1] = useState('3');
  const [r2, setR2] = useState('4');
  
  // Fraction inputs
  const [fN, setFN] = useState('2');
  const [fD, setFD] = useState('5');

  const [result, setResult] = useState<{ type: string; val1: number; val2: number } | null>(null);

  const calculate = () => {
    if (mode === 'ratio-to-fraction') {
        const n1 = parseInt(r1);
        const n2 = parseInt(r2);
        if (isNaN(n1) || isNaN(n2) || n1 + n2 === 0) return;
        
        // Ratio 3:4 usually refers to "parts" in a whole. 
        // Part 1 is 3/(3+4), Part 2 is 4/(3+4)
        // Or if it's direct mapping: 3/4 fraction
        // Let's provide the part/whole fraction as it's more common in math problems
        const [sn, sd] = simplifyFraction(n1, n1 + n2);
        setResult({ type: 'Part/Whole Fraction', val1: sn, val2: sd });
    } else {
        const n = parseInt(fN);
        const d = parseInt(fD);
        if (isNaN(n) || isNaN(d) || d === 0) return;
        
        // Fraction 2/5 -> Ratio is 2 : (5 - 2) = 2:3
        const part2 = d - n;
        const [sr1, sr2] = simplifyFraction(n, part2);
        setResult({ type: 'Part : Remaining Ratio', val1: sr1, val2: sr2 });
    }
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex justify-center mb-10">
          <div className="inline-flex bg-slate-100 p-1.5 rounded-2xl">
              <button 
                onClick={() => { setMode('ratio-to-fraction'); setResult(null); }}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${mode === 'ratio-to-fraction' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                  Ratio → Fraction
              </button>
              <button 
                onClick={() => { setMode('fraction-to-ratio'); setResult(null); }}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${mode === 'fraction-to-ratio' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                  Fraction → Ratio
              </button>
          </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
          {mode === 'ratio-to-fraction' ? (
              <div className="flex items-center gap-4">
                  <input type="number" value={r1} onChange={(e) => setR1(e.target.value)} className="input-field w-24 text-center text-3xl font-black bg-slate-50" />
                  <span className="text-4xl font-black text-slate-300">:</span>
                  <input type="number" value={r2} onChange={(e) => setR2(e.target.value)} className="input-field w-24 text-center text-3xl font-black bg-slate-50" />
              </div>
          ) : (
              <div className="flex flex-col gap-2 items-center">
                  <input type="number" value={fN} onChange={(e) => setFN(e.target.value)} className="input-field w-20 text-center text-2xl font-bold" />
                  <div className="w-20 h-1 bg-slate-800 rounded-full"></div>
                  <input type="number" value={fD} onChange={(e) => setFD(e.target.value)} className="input-field w-20 text-center text-2xl font-bold" />
              </div>
          )}

          <button onClick={calculate} className="btn-primary p-6 rounded-full hover:rotate-180 transition-transform duration-500">
              <ArrowRightLeft size={32} />
          </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-12 rounded-[3.5rem] text-center border-t-8 border-purple-500">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-6">{result.type}</span>
            <div className="flex flex-col items-center justify-center">
                {mode === 'ratio-to-fraction' ? (
                    <div className="flex flex-col items-center gap-3">
                        <span className="text-7xl font-black text-white">{result.val1}</span>
                        <div className="w-24 h-2 bg-white/20 rounded-full"></div>
                        <span className="text-7xl font-black text-white">{result.val2}</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-6 text-white">
                        <span className="text-8xl font-black text-purple-400">{result.val1}</span>
                        <span className="text-6xl font-black text-white/20">:</span>
                        <span className="text-8xl font-black text-purple-400">{result.val2}</span>
                    </div>
                )}
            </div>
            
            <p className="mt-8 text-slate-500 text-xs italic opacity-50">
                {mode === 'ratio-to-fraction' 
                    ? `Part A (${r1}) represents ${result.val1}/${result.val2} of the total sum (${parseInt(r1) + parseInt(r2)}).` 
                    : `A fraction of ${fN}/${fD} implies a parts-to-parts ratio of ${result.val1} to ${result.val2}.`}
            </p>
        </div>
      )}

      <div className="mt-12 flex gap-4 p-8 bg-purple-50 rounded-3xl border border-purple-100 items-start">
          <Percent className="text-purple-500 shrink-0 mt-1" />
          <div className="text-sm text-purple-900/70 leading-relaxed">
              <h4 className="font-bold text-purple-900 mb-1 leading-none uppercase text-xs tracking-widest">Mathematical Relationship</h4>
              Ratios and fractions are different ways of expressing proportionality. A ratio usually compares parts to parts (e.g., 3 cups flour to 1 cup sugar), while a fraction compares a part to the whole sum (e.g., flour is 3/4 of the dry ingredients).
          </div>
      </div>
    </div>
  );
}
