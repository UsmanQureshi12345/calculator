import { useState } from 'react';
import { Layers, RefreshCcw, Info } from 'lucide-react';

export default function RoundingMethodsCalculator() {
  const [num, setNum] = useState('12.5');
  
  const val = parseFloat(num) || 0;
  const methods = [
    { name: 'Standard (Half-Up)', value: Math.round(val), desc: 'Standard rounding where 0.5 goes up.' },
    { name: 'Step Up (Ceil)', value: Math.ceil(val), desc: 'Always rounds up to the next integer.' },
    { name: 'Step Down (Floor)', value: Math.floor(val), desc: 'Always rounds down to the previous integer.' },
    { name: 'Truncate', value: Math.trunc(val), desc: 'Simply removes decimal part without rounding.' },
    { name: 'Fixed (1 Dec)', value: val.toFixed(1), desc: 'Formats to exactly 1 decimal place.' },
    { name: 'Scientific', value: val.toExponential(2), desc: 'Formats as a power of 10.' }
  ];

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="mb-8">
        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider text-center">Number to Process</label>
        <input 
          type="number" 
          step="any"
          value={num}
          onChange={(e) => setNum(e.target.value)}
          className="input-field text-4xl font-black text-center text-[var(--color-primary)]"
          placeholder="e.g. 12.5"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
          {methods.map((m, i) => (
              <div key={i} className="bg-white border-2 border-slate-100 p-6 rounded-2xl group hover:border-[var(--color-accent)] transition-all">
                  <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{m.name}</span>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Info size={14} className="text-slate-300" />
                      </div>
                  </div>
                  <div className="text-3xl font-black text-slate-800 font-mono mb-2">{m.value}</div>
                  <p className="text-[10px] text-slate-400 leading-tight">{m.desc}</p>
              </div>
          ))}
      </div>

      <div className="mt-12 bg-indigo-50 p-8 rounded-3xl border border-indigo-100 relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none"></div>
          <h4 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <Layers size={20} /> Understanding Rounding Methods
          </h4>
          <div className="space-y-4 text-sm text-indigo-800 leading-relaxed max-w-2xl">
              <p>Different fields use different rounding rules. Financial systems often use <strong>Banker's Rounding</strong>, while physics might prefer <strong>Scientific Notation</strong>.</p>
              <p>Ceiling (Up) and Floor (Down) are critical for calculating things like shipping containers or tiles needed for a floor, where you cannot have a fraction of a unit.</p>
          </div>
      </div>
    </div>
  );
}
