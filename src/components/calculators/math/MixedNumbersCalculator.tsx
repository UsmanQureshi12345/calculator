import { useState } from 'react';
import { RefreshCcw, Info, Plus, Minus, X, Divide as DivideIcon, Equal, ArrowRight } from 'lucide-react';
import { simplifyFraction } from '../../../lib/mathUtils';

type MixedOperation = 'add' | 'subtract' | 'multiply' | 'divide';

export default function MixedNumbersCalculator() {
  const [w1, setW1] = useState('1');
  const [n1, setN1] = useState('1');
  const [d1, setD1] = useState('2');
  
  const [w2, setW2] = useState('2');
  const [n2, setN2] = useState('3');
  const [d2, setD2] = useState('4');
  
  const [op, setOp] = useState<MixedOperation>('add');
  const [result, setResult] = useState<{ whole: number; num: number; den: number; improper: [number, number] } | null>(null);

  const calculate = () => {
    const whole1 = parseInt(w1) || 0;
    const num1 = parseInt(n1) || 0;
    const den1 = parseInt(d1) || 1;
    
    const whole2 = parseInt(w2) || 0;
    const num2 = parseInt(n2) || 0;
    const den2 = parseInt(d2) || 1;

    if (den1 === 0 || den2 === 0) {
      alert('Denominator cannot be zero');
      return;
    }

    // Convert to improper fractions: (whole * den) + num / den
    const impN1 = (whole1 * den1) + num1;
    const impD1 = den1;
    
    const impN2 = (whole2 * den2) + num2;
    const impD2 = den2;

    let resN = 0;
    let resD = 1;

    switch (op) {
      case 'add':
        resN = impN1 * impD2 + impN2 * impD1;
        resD = impD1 * impD2;
        break;
      case 'subtract':
        resN = impN1 * impD2 - impN2 * impD1;
        resD = impD1 * impD2;
        break;
      case 'multiply':
        resN = impN1 * impN2;
        resD = impD1 * impD2;
        break;
      case 'divide':
        resN = impN1 * impD2;
        resD = impD1 * impN2;
        break;
    }

    if (resD === 0) {
        alert('Calculation error');
        return;
    }

    // Simplify improper result
    const [simpleN, simpleD] = simplifyFraction(resN, resD);
    
    // Convert back to mixed number
    const resWhole = Math.trunc(simpleN / simpleD);
    const finalNum = Math.abs(simpleN % simpleD);
    const finalDen = Math.abs(simpleD);

    setResult({
      whole: resWhole,
      num: finalNum,
      den: finalDen,
      improper: [simpleN, simpleD]
    });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 mb-12">
        {/* Mixed Number 1 */}
        <div className="flex items-center gap-2">
            <input 
              type="number" 
              value={w1} 
              onChange={(e) => setW1(e.target.value)}
              className="input-field w-16 text-center text-2xl font-bold h-24"
              placeholder="W"
            />
            <div className="flex flex-col gap-2">
              <input 
                type="number" 
                value={n1} 
                onChange={(e) => setN1(e.target.value)}
                className="input-field w-16 text-center text-xl font-bold"
              />
              <div className="h-1 bg-slate-800 rounded-full"></div>
              <input 
                type="number" 
                value={d1} 
                onChange={(e) => setD1(e.target.value)}
                className="input-field w-16 text-center text-xl font-bold"
              />
            </div>
        </div>

        {/* Ops */}
        <div className="flex flex-row lg:flex-col gap-2">
            <button onClick={() => setOp('add')} className={`p-3 rounded-xl transition-all ${op === 'add' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}><Plus size={20}/></button>
            <button onClick={() => setOp('subtract')} className={`p-3 rounded-xl transition-all ${op === 'subtract' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}><Minus size={20}/></button>
            <button onClick={() => setOp('multiply')} className={`p-3 rounded-xl transition-all ${op === 'multiply' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}><X size={20}/></button>
            <button onClick={() => setOp('divide')} className={`p-3 rounded-xl transition-all ${op === 'divide' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-100 text-slate-400'}`}><DivideIcon size={20}/></button>
        </div>

        {/* Mixed Number 2 */}
        <div className="flex items-center gap-2">
            <input 
              type="number" 
              value={w2} 
              onChange={(e) => setW2(e.target.value)}
              className="input-field w-16 text-center text-2xl font-bold h-24"
              placeholder="W"
            />
            <div className="flex flex-col gap-2">
              <input 
                type="number" 
                value={n2} 
                onChange={(e) => setN2(e.target.value)}
                className="input-field w-16 text-center text-xl font-bold"
              />
              <div className="h-1 bg-slate-800 rounded-full"></div>
              <input 
                type="number" 
                value={d2} 
                onChange={(e) => setD2(e.target.value)}
                className="input-field w-16 text-center text-xl font-bold"
              />
            </div>
        </div>

        <button onClick={calculate} className="btn-primary p-6 rounded-2xl hover:scale-105 transition-transform">
            <Equal size={32} />
        </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-12 rounded-[2rem] border-b-4 border-emerald-500">
           <div className="flex flex-col md:flex-row justify-center items-center gap-12">
               {/* Mixed Result */}
               <div className="text-center">
                    <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4 block">Mixed Number</span>
                    <div className="flex items-center gap-4 text-white">
                        {result.whole !== 0 && <span className="text-7xl font-black text-emerald-400">{result.whole}</span>}
                        {result.num !== 0 ? (
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-4xl font-bold">{result.num}</span>
                                <div className="w-12 h-1 bg-white/20 rounded-full"></div>
                                <span className="text-4xl font-bold">{result.den}</span>
                            </div>
                        ) : result.whole === 0 ? (
                            <span className="text-7xl font-black text-emerald-400">0</span>
                        ) : null}
                    </div>
               </div>

               <div className="hidden md:block w-px h-24 bg-white/10"></div>

               {/* Improper Result */}
               <div className="text-center">
                    <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4 block">Improper Fraction</span>
                    <div className="flex flex-col items-center gap-2 text-slate-300">
                        <span className="text-3xl font-bold">{result.improper[0]}</span>
                        <div className="w-10 h-0.5 bg-slate-700 rounded-full"></div>
                        <span className="text-3xl font-bold">{result.improper[1]}</span>
                    </div>
               </div>
           </div>
        </div>
      )}

      <div className="mt-12 bg-slate-50 p-6 rounded-2xl border border-slate-200 flex gap-4">
        <Info className="text-blue-500 shrink-0" />
        <div className="text-sm text-slate-600 leading-relaxed">
            Mixed numbers consist of a whole number and a fraction. They are often easier to visualize in real life (e.g., 2 ½ cups of flour) but need to be converted to <strong>Improper Fractions</strong> for easier mathematical calculation.
        </div>
      </div>
    </div>
  );
}
