import { useState } from 'react';
import { RefreshCcw, Info, Plus, Minus, X, Divide as DivideIcon, Equal } from 'lucide-react';
import { simplifyFraction, gcd } from '../../../lib/mathUtils';

type FractionOperation = 'add' | 'subtract' | 'multiply' | 'divide';

export default function FractionsCalculator() {
  const [num1, setNum1] = useState('1');
  const [den1, setDen1] = useState('2');
  const [num2, setNum2] = useState('1');
  const [den2, setDen2] = useState('4');
  const [op, setOp] = useState<FractionOperation>('add');
  const [result, setResult] = useState<{ num: number; den: number; simplified: [number, number]; decimal: number } | null>(null);

  const calculate = () => {
    const n1 = parseInt(num1);
    const d1 = parseInt(den1);
    const n2 = parseInt(num2);
    const d2 = parseInt(den2);

    if (isNaN(n1) || isNaN(d1) || isNaN(n2) || isNaN(d2) || d1 === 0 || d2 === 0) {
      alert('Please enter valid non-zero denominators');
      return;
    }

    let resNum = 0;
    let resDen = 1;

    switch (op) {
      case 'add':
        resNum = n1 * d2 + n2 * d1;
        resDen = d1 * d2;
        break;
      case 'subtract':
        resNum = n1 * d2 - n2 * d1;
        resDen = d1 * d2;
        break;
      case 'multiply':
        resNum = n1 * n2;
        resDen = d1 * d2;
        break;
      case 'divide':
        resNum = n1 * d2;
        resDen = d1 * n2;
        break;
    }

    if (resDen === 0) {
        alert('Division by zero error');
        return;
    }

    const simplified = simplifyFraction(resNum, resDen);
    setResult({
      num: resNum,
      den: resDen,
      simplified,
      decimal: resNum / resDen
    });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
        {/* Fraction 1 */}
        <div className="flex flex-col gap-2">
          <input 
            type="number" 
            value={num1} 
            onChange={(e) => setNum1(e.target.value)}
            className="input-field w-20 text-center text-2xl font-bold"
          />
          <div className="h-1 bg-slate-800 rounded-full"></div>
          <input 
            type="number" 
            value={den1} 
            onChange={(e) => setDen1(e.target.value)}
            className="input-field w-20 text-center text-2xl font-bold"
          />
        </div>

        {/* Operation Selector */}
        <div className="flex flex-col gap-2">
            <button onClick={() => setOp('add')} className={`p-3 rounded-xl transition-all ${op === 'add' ? 'bg-[var(--color-primary)] text-white scale-110' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}><Plus size={20}/></button>
            <button onClick={() => setOp('subtract')} className={`p-3 rounded-xl transition-all ${op === 'subtract' ? 'bg-[var(--color-primary)] text-white scale-110' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}><Minus size={20}/></button>
            <button onClick={() => setOp('multiply')} className={`p-3 rounded-xl transition-all ${op === 'multiply' ? 'bg-[var(--color-primary)] text-white scale-110' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}><X size={20}/></button>
            <button onClick={() => setOp('divide')} className={`p-3 rounded-xl transition-all ${op === 'divide' ? 'bg-[var(--color-primary)] text-white scale-110' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}><DivideIcon size={20}/></button>
        </div>

        {/* Fraction 2 */}
        <div className="flex flex-col gap-2">
          <input 
            type="number" 
            value={num2} 
            onChange={(e) => setNum2(e.target.value)}
            className="input-field w-20 text-center text-2xl font-bold"
          />
          <div className="h-1 bg-slate-800 rounded-full"></div>
          <input 
            type="number" 
            value={den2} 
            onChange={(e) => setDen2(e.target.value)}
            className="input-field w-20 text-center text-2xl font-bold"
          />
        </div>

        <button onClick={calculate} className="btn-primary p-6 rounded-full hover:rotate-12 transition-transform">
            <Equal size={32} />
        </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-10 rounded-3xl text-center border-b-8 border-[var(--color-accent)]">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
                <span className="text-slate-500 text-xs uppercase font-bold block mb-4 tracking-widest">Base Result</span>
                <div className="flex flex-col items-center gap-2 text-white">
                    <span className="text-3xl font-bold">{result.num}</span>
                    <div className="w-12 h-1 bg-white/20 rounded-full"></div>
                    <span className="text-3xl font-bold">{result.den}</span>
                </div>
            </div>
            
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 scale-110">
                <span className="text-[var(--color-accent)] text-xs uppercase font-bold block mb-4 tracking-widest">Simplified</span>
                <div className="flex flex-col items-center gap-2 text-white">
                    <span className="text-5xl font-black text-[var(--color-accent)]">{result.simplified[0]}</span>
                    <div className="w-16 h-1.5 bg-[var(--color-accent)] rounded-full"></div>
                    <span className="text-5xl font-black text-[var(--color-accent)]">{result.simplified[1]}</span>
                </div>
            </div>

            <div>
                <span className="text-slate-500 text-xs uppercase font-bold block mb-4 tracking-widest">Decimal</span>
                <div className="text-4xl font-mono font-bold text-white">
                    {result.decimal.toFixed(4).replace(/\.?0+$/, '')}
                </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-12 p-8 bg-amber-50 rounded-3xl border border-amber-100 flex gap-6 items-start">
        <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
            <Info className="text-amber-500" />
        </div>
        <div>
            <h4 className="font-bold text-amber-900 mb-2">Did you know?</h4>
            <p className="text-sm text-amber-800/80 leading-relaxed">
                When adding or subtracting fractions, you must have a <strong>Common Denominator</strong>. For multiplication, you simply multiply across (numerators together, denominators together). Division is performed by multiplying by the <strong>Reciprocal</strong> of the second fraction.
            </p>
        </div>
      </div>
    </div>
  );
}
