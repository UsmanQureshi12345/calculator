import { useState } from 'react';
import { RefreshCcw } from 'lucide-react';

export default function AbsoluteValueCalculator() {
  const [num1, setNum1] = useState('-15');
  const [num2, setNum2] = useState('20');

  const getAbs = (n: string) => Math.abs(parseFloat(n) || 0);
  const getDiff = () => Math.abs((parseFloat(num1) || 0) - (parseFloat(num2) || 0));

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number A</label>
          <input 
            type="number" 
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            className="input-field text-lg font-bold"
          />
          <div className="mt-4 p-4 bg-slate-50 rounded-xl flex justify-between items-center border">
            <span className="text-xs uppercase font-bold text-slate-400">Absolute Value |A|</span>
            <span className="font-black text-[var(--color-primary)] text-xl">{getAbs(num1)}</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number B</label>
          <input 
            type="number" 
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            className="input-field text-lg font-bold"
          />
          <div className="mt-4 p-4 bg-slate-50 rounded-xl flex justify-between items-center border">
            <span className="text-xs uppercase font-bold text-slate-400">Absolute Value |B|</span>
            <span className="font-black text-[var(--color-primary)] text-xl">{getAbs(num2)}</span>
          </div>
        </div>
      </div>

      <div className="bg-[var(--color-accent)] rounded-2xl p-10 text-center text-white shadow-xl shadow-orange-500/20">
          <span className="text-orange-200 text-xs uppercase font-bold block mb-2">Absolute Difference |A - B|</span>
          <div className="text-6xl font-black">{getDiff()}</div>
          <p className="mt-4 text-orange-100 text-sm font-medium">The distance between {num1} and {num2} on a number line.</p>
      </div>
    </div>
  );
}
