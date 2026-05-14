import { useState } from 'react';
import { Minus, RefreshCcw, ArrowRightLeft } from 'lucide-react';

export default function AbsoluteDifferenceCalculator() {
  const [num1, setNum1] = useState('10');
  const [num2, setNum2] = useState('25');
  
  const v1 = parseFloat(num1) || 0;
  const v2 = parseFloat(num2) || 0;
  const diff = Math.abs(v1 - v2);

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
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number B</label>
          <input 
            type="number" 
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            className="input-field text-lg font-bold"
          />
        </div>
      </div>

      <div className="flex flex-col items-center bg-slate-50 p-10 rounded-3xl border-2 border-dashed border-slate-200">
          <div className="flex items-center gap-6 mb-8 text-slate-400">
              <span className="text-4xl font-mono text-slate-900 font-black">| {num1} - {num2} |</span>
              <ArrowRightLeft className="text-blue-500" />
              <span className="text-4xl font-mono text-slate-900 font-black">| {num2} - {num1} |</span>
          </div>
          
          <div className="text-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Absolute Difference</span>
              <div className="text-7xl font-black text-blue-600">{diff}</div>
          </div>
      </div>

      <div className="mt-12 p-6 bg-blue-50 rounded-2xl border border-blue-100 flex gap-4">
          <div className="p-3 bg-white rounded-full shadow-sm text-blue-500 h-fit">
              <ArrowRightLeft size={20} />
          </div>
          <p className="text-sm text-blue-800 leading-relaxed">
            The <strong>absolute difference</strong> is the positive distance between two numbers on a number line. It ignores direction or order, so the result is always non-negative.
          </p>
      </div>
    </div>
  );
}
