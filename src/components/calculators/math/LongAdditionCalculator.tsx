import { useState } from 'react';
import { Plus, RefreshCcw, ArrowDown } from 'lucide-react';

export default function LongAdditionCalculator() {
  const [num1, setNum1] = useState('456');
  const [num2, setNum2] = useState('789');
  const [showSteps, setShowSteps] = useState(false);

  const calculate = () => setShowSteps(true);
  const reset = () => {
    setNum1('');
    setNum2('');
    setShowSteps(false);
  };

  const getVerticalLayout = () => {
    const s1 = num1.toString();
    const s2 = num2.toString();
    const maxLen = Math.max(s1.length, s2.length);
    const result = (BigInt(num1 || '0') + BigInt(num2 || '0')).toString();
    const resultLen = result.length;
    const finalMax = Math.max(maxLen, resultLen);

    // Calculate carries
    const carries: number[] = [];
    let carry = 0;
    const r1 = s1.split('').reverse();
    const r2 = s2.split('').reverse();
    for (let i = 0; i < finalMax; i++) {
        const d1 = parseInt(r1[i] || '0');
        const d2 = parseInt(r2[i] || '0');
        const sum = d1 + d2 + carry;
        carry = sum >= 10 ? 1 : 0;
        carries.push(carry);
    }
    carries.pop(); // Last carry is the start of the result if exists
    carries.reverse();

    return {
      line1: s1.padStart(finalMax, ' '),
      line2: s2.padStart(finalMax, ' '),
      carries: carries.join('').padStart(finalMax - 1, ' '),
      result: result.padStart(finalMax, ' ')
    };
  };

  const layout = showSteps ? getVerticalLayout() : null;

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number 1</label>
          <input 
            type="number" 
            value={num1}
            onChange={(e) => {setNum1(e.target.value); setShowSteps(false);}}
            placeholder="e.g. 456" 
            className="input-field text-lg font-bold"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number 2</label>
          <input 
            type="number" 
            value={num2}
            onChange={(e) => {setNum2(e.target.value); setShowSteps(false);}}
            placeholder="e.g. 789" 
            className="input-field text-lg font-bold"
          />
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <button onClick={calculate} className="btn-primary flex-grow text-lg h-14">Calculate Long Addition</button>
        <button onClick={reset} className="p-4 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-slate-600"><RefreshCcw size={20} /></button>
      </div>

      {layout && (
        <div className="bg-slate-900 p-10 rounded-2xl text-white font-mono text-3xl leading-none flex flex-col items-center">
          <div className="space-y-2 text-right">
            <div className="text-orange-400 text-xl tracking-[0.6em] mb-2 h-6">
               {layout.carries.split('').map((c, i) => c === '1' ? <span key={i} className="inline-block w-[1ch]">1</span> : <span key={i} className="inline-block w-[1ch]"> </span>)}
            </div>
            <div className="tracking-[0.6em]">{layout.line1}</div>
            <div className="tracking-[0.6em] relative">
               <span className="absolute -left-12 top-0"><Plus /></span>
               {layout.line2}
            </div>
            <div className="border-t-4 border-white mt-4 pt-4 tracking-[0.6em] font-black text-emerald-400">
               {layout.result}
            </div>
          </div>
          <div className="mt-8 text-sm font-sans text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <ArrowDown size={14} /> Result Generated with Carry Logic
          </div>
        </div>
      )}
    </div>
  );
}
