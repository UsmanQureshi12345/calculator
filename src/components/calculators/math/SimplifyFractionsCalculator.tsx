import { useState } from 'react';
import { Equal, Info, Sparkles } from 'lucide-react';
import { simplifyFraction, gcd } from '../../../lib/mathUtils';

export default function SimplifyFractionsCalculator() {
  const [num, setNum] = useState('24');
  const [den, setDen] = useState('36');
  const [result, setResult] = useState<{ simpleN: number; simpleD: number; common: number } | null>(null);

  const calculate = () => {
    const n = parseInt(num);
    const d = parseInt(den);

    if (isNaN(n) || isNaN(d) || d === 0) {
      alert('Please enter a valid fraction with non-zero denominator');
      return;
    }

    const common = gcd(n, d);
    const [simpleN, simpleD] = simplifyFraction(n, d);
    setResult({ simpleN, simpleD, common });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
        <div className="flex flex-col gap-3 items-center">
          <input 
            type="number" 
            value={num} 
            onChange={(e) => setNum(e.target.value)}
            className="input-field w-32 text-center text-4xl font-black bg-slate-50"
            placeholder="Num"
          />
          <div className="w-40 h-2 bg-slate-900 rounded-full"></div>
          <input 
            type="number" 
            value={den} 
            onChange={(e) => setDen(e.target.value)}
            className="input-field w-32 text-center text-4xl font-black bg-slate-50"
            placeholder="Den"
          />
        </div>

        <button 
            onClick={calculate} 
            className="btn-primary p-8 rounded-full shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
        >
            <Equal size={40} />
        </button>

        {result && (
          <div className="relative">
            <div className="absolute -top-6 -right-6">
                <div className="bg-emerald-500 text-white p-2 rounded-lg rotate-12 animate-pulse">
                    <Sparkles size={20} />
                </div>
            </div>
            <div className="flex flex-col gap-3 items-center p-8 bg-emerald-50 rounded-3xl border-2 border-emerald-100">
                <span className="text-emerald-700 text-5xl font-black">{result.simpleN}</span>
                <div className="w-24 h-2 bg-emerald-700 rounded-full"></div>
                <span className="text-emerald-700 text-5xl font-black">{result.simpleD}</span>
            </div>
          </div>
        )}
      </div>

      {result && (
        <div className="bg-slate-900 p-8 rounded-2xl text-center">
            <p className="text-slate-400 font-mono text-sm">
                Greatest Common Divisor (GCD): <span className="text-white font-bold">{result.common}</span>
            </p>
            <p className="text-slate-500 text-xs mt-2 italic">
                Both numbers were divided by {result.common} to reach the simplest form.
            </p>
        </div>
      )}

      <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-200 flex gap-4">
        <Info className="text-blue-500 shrink-0" />
        <p className="text-sm text-slate-600 leading-relaxed">
            <strong>Simplifying a fraction</strong> (also called "reducing") means dividing both the top and bottom by their largest common factor until they can't be divided any further while remaining whole numbers.
        </p>
      </div>
    </div>
  );
}
