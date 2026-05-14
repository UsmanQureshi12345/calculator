import { useState, useEffect } from 'react';
import { Layers, RefreshCcw } from 'lucide-react';

export default function PlaceValueCalculator() {
  const [input, setInput] = useState('1234.56');
  const [breakdown, setBreakdown] = useState<{label: string, value: string, power: string}[]>([]);
  const [expanded, setExpanded] = useState('');

  useEffect(() => {
    const numStr = input.trim();
    if (!numStr || isNaN(parseFloat(numStr))) return;

    const [whole, decimal] = numStr.split('.');
    const parts: {label: string, value: string, power: string}[] = [];
    const expandedParts: string[] = [];

    const labels = [
        'Ones', 'Tens', 'Hundreds', 'Thousands', 
        'Ten Thousands', 'Hundred Thousands', 'Millions',
        'Ten Millions', 'Hundred Millions', 'Billions'
    ];
    const decimalLabels = ['Tenths', 'Hundredths', 'Thousandths', 'Ten Thousandths'];

    // Whole number processing
    const wholeDigits = whole.split('').reverse();
    wholeDigits.forEach((digit, i) => {
        const val = parseInt(digit) * Math.pow(10, i);
        if (digit !== '0') {
            parts.unshift({
                label: labels[i] || `10^${i}`,
                value: digit,
                power: Math.pow(10, i).toString()
            });
            expandedParts.unshift(val.toString());
        }
    });

    // Decimal processing
    if (decimal) {
        decimal.split('').forEach((digit, i) => {
            const power = Math.pow(10, -(i + 1));
            const val = parseInt(digit) * power;
            if (digit !== '0') {
                parts.push({
                    label: decimalLabels[i] || `10^-${i+1}`,
                    value: digit,
                    power: power.toString()
                });
                expandedParts.push(digit + ' / ' + Math.pow(10, i+1));
            }
        });
    }

    setBreakdown(parts);
    setExpanded(expandedParts.join(' + '));
  }, [input]);

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="mb-8">
        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number to Analyze</label>
        <input 
          type="number" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="input-field text-2xl font-bold font-mono"
          placeholder="e.g. 1234.56"
        />
      </div>

      <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl p-8 border-l-8 border-[var(--color-accent)]">
              <span className="text-slate-400 text-xs uppercase font-bold block mb-4">Expanded Form</span>
              <div className="text-xl font-bold text-white leading-relaxed font-mono">
                  {expanded || '—'}
              </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {breakdown.map((part, i) => (
                  <div key={i} className="bg-white border-2 border-slate-100 p-4 rounded-xl shadow-sm hover:border-[var(--color-primary)] transition-colors">
                      <div className="text-xs text-slate-400 uppercase font-bold mb-1">{part.label}</div>
                      <div className="text-2xl font-black text-slate-800">{part.value}</div>
                      <div className="text-xs text-slate-300 mt-1 font-mono">× {part.power}</div>
                  </div>
              ))}
          </div>
      </div>

      <div className="mt-12 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
        <h4 className="font-bold flex items-center gap-2 mb-2 text-indigo-900"><Layers size={20} /> Logic Insight</h4>
        <p className="text-sm text-indigo-800">
            Place value is the value of each digit in a number. It is based on the position of the digit. In the number 1,234, the '1' is in the thousands place and has a value of 1,000.
        </p>
      </div>
    </div>
  );
}
