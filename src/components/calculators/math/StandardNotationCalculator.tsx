import { useState } from 'react';
import { FileDigit, RefreshCcw, ArrowRight } from 'lucide-react';
import { parseWordToNumber } from '../../../lib/mathUtils';

export default function StandardNotationCalculator() {
  const [input, setInput] = useState('5.5 million');
  const [result, setResult] = useState<string | null>(null);

  const convert = () => {
    // Try word parsing
    const fromWord = parseWordToNumber(input);
    if (fromWord !== null) {
      setResult(fromWord.toLocaleString('en-US', { maximumFractionDigits: 10 }));
      return;
    }

    // Try scientific notation parsing (e.g. 5.5e6 or 5.5 x 10^6)
    const cleaned = input.replace(/x\s*10\^/i, 'e').replace(/\s/g, '');
    const num = parseFloat(cleaned);
    if (!isNaN(num)) {
      setResult(num.toLocaleString('en-US', { maximumFractionDigits: 10, useGrouping: true }));
    } else {
      setResult('Invalid Format');
    }
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="mb-8">
        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider text-center">Numbers with Words or Scientific Notation</label>
        <p className="text-center text-slate-400 text-sm mb-4">Input examples: "5.5 million", "1.2 trillion", "6.2 x 10^4"</p>
        <div className="flex gap-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="input-field text-xl font-bold flex-grow text-center"
            placeholder="e.g. 1.5 million"
          />
          <button onClick={convert} className="btn-primary px-8 flex items-center gap-2">
            Convert <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-slate-900 p-10 rounded-2xl text-center">
          <span className="text-slate-500 text-xs uppercase font-bold block mb-4 tracking-widest">Standard Notation</span>
          <div className="text-5xl font-black text-[var(--color-accent)] font-mono break-all">{result}</div>
        </div>
      )}

      <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-200 flex gap-4">
        <FileDigit className="text-[var(--color-primary)] shrink-0" />
        <p className="text-sm text-slate-600 leading-relaxed">
          Standard notation is the way numbers are normally written. For example, "1 million" in standard notation is <strong>1,000,000</strong>.
        </p>
      </div>
    </div>
  );
}
