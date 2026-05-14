import { useState } from 'react';
import { Target, RefreshCcw } from 'lucide-react';

export default function RoundToNearestMultipleCalculator() {
  const [value, setValue] = useState('123');
  const [multiple, setMultiple] = useState('5');
  
  const v = parseFloat(value) || 0;
  const m = parseFloat(multiple) || 1;
  const result = Math.round(v / m) * m;

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Original Value</label>
          <input 
            type="number" 
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="input-field text-lg font-bold"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Nearest Multiple Of</label>
          <input 
            type="number" 
            value={multiple}
            onChange={(e) => setMultiple(e.target.value)}
            className="input-field text-lg font-bold"
          />
        </div>
      </div>

      <div className="bg-slate-900 p-12 rounded-3xl text-center border-b-8 border-emerald-500 shadow-inner">
          <span className="text-slate-500 text-xs uppercase font-bold block mb-4 tracking-[0.3em]">Rounded Result</span>
          <div className="text-7xl font-black text-white font-mono">{result}</div>
      </div>

      <div className="mt-12 flex gap-6 items-start">
        <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
            <Target size={24} />
        </div>
        <div>
            <h4 className="font-bold text-slate-800 mb-1">How it works</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
                We divide the value by your multiple, round it to the nearest whole number, then multiply it back. This is useful for grouping items into boxes (e.g. rounding to the nearest 12) or financial intervals.
            </p>
        </div>
      </div>
    </div>
  );
}
