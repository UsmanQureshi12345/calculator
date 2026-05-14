import { useState, useEffect } from 'react';
import { toScientific } from '../../../lib/mathUtils';
import { RefreshCcw, Zap } from 'lucide-react';

export default function ScientificNotationCalculator() {
  const [input, setInput] = useState('0.0000000123');
  const [scientific, setScientific] = useState('');
  const [eNotation, setENotation] = useState('');

  useEffect(() => {
    const val = parseFloat(input);
    if (isNaN(val)) {
        setScientific('');
        setENotation('');
        return;
    }
    setScientific(toScientific(val));
    setENotation(val.toExponential(4));
  }, [input]);

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="mb-8">
        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number to Convert</label>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="input-field text-xl font-bold font-mono"
          placeholder="e.g. 0.00001 or 5000000"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900 rounded-2xl p-8 border-l-8 border-[var(--color-accent)]">
            <span className="text-slate-400 text-xs uppercase font-bold block mb-4">Scientific Notation</span>
            <div className="text-3xl font-black text-white italic">
                {scientific || '—'}
            </div>
        </div>
        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
            <span className="text-slate-500 text-xs uppercase font-bold block mb-4">E-Notation (Computer)</span>
            <div className="text-3xl font-black text-[var(--color-primary)] font-mono">
                {eNotation || '—'}
            </div>
        </div>
      </div>

      <div className="mt-12 p-6 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-4">
        <Zap className="text-blue-500 shrink-0" />
        <div>
            <h4 className="font-bold text-blue-900 mb-1">Standard Reference</h4>
            <p className="text-sm text-blue-800 leading-relaxed">
                Scientific notation is expressed as <strong>m × 10ⁿ</strong> where 1 ≤ |m| &lt; 10 and <strong>n</strong> is an integer. Positive <strong>n</strong> indicates a large number, while negative <strong>n</strong> indicates a small decimal.
            </p>
        </div>
      </div>
    </div>
  );
}
