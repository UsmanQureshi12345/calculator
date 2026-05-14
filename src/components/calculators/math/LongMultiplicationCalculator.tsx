import { useState } from 'react';
import { X, RefreshCcw, ArrowDown } from 'lucide-react';

export default function LongMultiplicationCalculator() {
  const [num1, setNum1] = useState('123');
  const [num2, setNum2] = useState('45');
  const [showSteps, setShowSteps] = useState(false);

  const calculate = () => setShowSteps(true);
  const reset = () => {
    setNum1('');
    setNum2('');
    setShowSteps(false);
  };

  const getVerticalLayout = () => {
    const s1 = (num1 || '0').toString();
    const s2 = (num2 || '0').toString();
    const n1 = BigInt(num1 || '0');
    const n2 = BigInt(num2 || '0');
    const result = (n1 * n2).toString();
    
    // Partial products for multiplication
    const partials: string[] = [];
    const n2Str = s2.split('').reverse();
    for (let i = 0; i < n2Str.length; i++) {
        const digit = BigInt(n2Str[i]);
        const partial = (n1 * digit * BigInt(Math.pow(10, i))).toString();
        // For display we show the sub-multiplication result shifted
        const displayPartial = (n1 * digit).toString() + '0'.repeat(i);
        partials.push(displayPartial);
    }

    const maxLen = Math.max(s1.length, s2.length + 1, result.length, ...partials.map(p => p.length));

    return {
      line1: s1.padStart(maxLen, ' '),
      line2: s2.padStart(maxLen, ' '),
      partials: partials.map(p => p.padStart(maxLen, ' ')),
      result: result.padStart(maxLen, ' ')
    };
  };

  const layout = showSteps ? getVerticalLayout() : null;

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Multiplicand (Top)</label>
          <input 
            type="number" 
            value={num1}
            onChange={(e) => {setNum1(e.target.value); setShowSteps(false);}}
            className="input-field text-lg font-bold"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Multiplier (Bottom)</label>
          <input 
            type="number" 
            value={num2}
            onChange={(e) => {setNum2(e.target.value); setShowSteps(false);}}
            className="input-field text-lg font-bold"
          />
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <button onClick={calculate} className="btn-primary flex-grow text-lg h-14">Calculate Long Multiplication</button>
        <button onClick={reset} className="p-4 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-slate-600"><RefreshCcw size={20} /></button>
      </div>

      {layout && (
        <div className="bg-slate-900 p-10 rounded-2xl text-white font-mono text-3xl leading-none flex flex-col items-center">
          <div className="space-y-4 text-right">
            <div className="tracking-[0.6em]">{layout.line1}</div>
            <div className="tracking-[0.6em] relative">
               <span className="absolute -left-12 top-0"><X /></span>
               {layout.line2}
            </div>
            
            <div className="border-t-2 border-white/30 pt-4 space-y-4">
                {layout.partials.map((p, i) => (
                    <div key={i} className="tracking-[0.6em] text-slate-400 text-2xl">{p}</div>
                ))}
            </div>

            <div className="border-t-4 border-white mt-4 pt-4 tracking-[0.6em] font-black text-blue-400">
               {layout.result}
            </div>
          </div>
          <div className="mt-8 text-sm font-sans text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <ArrowDown size={14} /> Result with Partial Products
          </div>
        </div>
      )}
    </div>
  );
}
