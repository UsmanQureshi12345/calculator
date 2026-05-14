import { useState } from 'react';
import { Equal, Info, Hash } from 'lucide-react';
import { gcd, lcm } from '../../../lib/mathUtils';

export default function GCFLCMCalculator() {
  const [num1, setNum1] = useState('12');
  const [num2, setNum2] = useState('18');
  const [result, setResult] = useState<{ gcd: number; lcm: number } | null>(null);

  const calculate = () => {
    const n1 = parseInt(num1);
    const n2 = parseInt(num2);

    if (isNaN(n1) || isNaN(n2)) {
      alert('Please enter valid numbers');
      return;
    }

    setResult({
      gcd: gcd(n1, n2),
      lcm: lcm(n1, n2)
    });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">First Number</label>
            <input 
                type="number" 
                value={num1} 
                onChange={(e) => setNum1(e.target.value)}
                className="input-field w-full text-4xl font-black p-6 bg-slate-50"
            />
        </div>
        <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Second Number</label>
           <input 
                type="number" 
                value={num2} 
                onChange={(e) => setNum2(e.target.value)}
                className="input-field w-full text-4xl font-black p-6 bg-slate-50"
            />
        </div>
      </div>

      <div className="text-center mb-12">
          <button 
            onClick={calculate}
            className="btn-primary px-12 py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-500/10 hover:scale-105 active:scale-95 transition-all"
          >
            Calculate Relationship
          </button>
      </div>

      {result && (
        <div className="bg-slate-900 rounded-[2.5rem] p-12 text-center border-b-8 border-amber-500">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="relative">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber-500 rounded text-[10px] font-black text-white uppercase tracking-tighter">GCF</div>
                    <div className="text-7xl font-black text-white py-6 border-2 border-white/5 rounded-3xl">
                        {result.gcd}
                    </div>
                    <p className="text-slate-500 text-xs mt-4 uppercase font-bold tracking-widest">Greatest Common Factor</p>
                </div>

                <div className="relative">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-500 rounded text-[10px] font-black text-white uppercase tracking-tighter">LCM</div>
                    <div className="text-7xl font-black text-white py-6 border-2 border-white/5 rounded-3xl">
                        {result.lcm}
                    </div>
                    <p className="text-slate-500 text-xs mt-4 uppercase font-bold tracking-widest">Least Common Multiple</p>
                </div>
            </div>
        </div>
      )}

      <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="p-8 bg-amber-50 rounded-3xl border border-amber-100">
              <h4 className="font-bold text-amber-900 mb-3 flex items-center gap-2 underline decoration-amber-300">GCF Explained</h4>
              <p className="text-xs text-amber-800/70 leading-relaxed italic">
                The GCF is the largest number that divides into both numbers without a remainder. Essential for simplifying fractions.
              </p>
          </div>
          <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2 underline decoration-blue-300">LCM Explained</h4>
              <p className="text-xs text-blue-800/70 leading-relaxed italic">
                The LCM is the smallest non-zero number that is a multiple of both numbers. Essential for finding common denominators.
              </p>
          </div>
      </div>
    </div>
  );
}
