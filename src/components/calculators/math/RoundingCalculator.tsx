import { useState } from 'react';
import { RefreshCcw, Info } from 'lucide-react';

export default function RoundingCalculator() {
  const [number, setNumber] = useState('123.456');
  const [place, setPlace] = useState('0.1');

  const round = (val: number, p: number) => {
    return Math.round(val / p) * p;
  };

  const getResult = () => {
    const n = parseFloat(number);
    const p = parseFloat(place);
    if (isNaN(n) || isNaN(p)) return null;
    
    // Fix floating point issues for display
    const res = round(n, p);
    const decimalPlaces = place.includes('.') ? place.split('.')[1].length : 0;
    return res.toFixed(decimalPlaces);
  };

  const result = getResult();

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number to Round</label>
          <input 
            type="number" 
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className="input-field text-lg font-bold"
            step="0.000001"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Round to Nearest</label>
          <select 
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            className="input-field text-lg font-bold"
          >
            <option value="1000">Thousand (1000)</option>
            <option value="100">Hundred (100)</option>
            <option value="10">Ten (10)</option>
            <option value="1">Whole Number (1)</option>
            <option value="0.1">Tenth (0.1)</option>
            <option value="0.01">Hundredth (0.01)</option>
            <option value="0.001">Thousandth (0.001)</option>
          </select>
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl p-10 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent"></div>
          <span className="text-slate-400 text-xs uppercase font-bold block mb-2 relative z-10">Rounded Result</span>
          <div className="text-6xl font-black text-[var(--color-accent)] relative z-10">{result || '—'}</div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="p-6 bg-slate-50 rounded-xl border">
            <span className="text-slate-400 text-xs uppercase block mb-1">Floor (Down)</span>
            <span className="text-xl font-bold">{Math.floor(parseFloat(number)) || '—'}</span>
        </div>
        <div className="p-6 bg-slate-50 rounded-xl border">
            <span className="text-slate-400 text-xs uppercase block mb-1">Ceil (Up)</span>
            <span className="text-xl font-bold">{Math.ceil(parseFloat(number)) || '—'}</span>
        </div>
      </div>
    </div>
  );
}
