import { useState } from 'react';
import { numberToWords } from '../../../lib/mathUtils';
import { RefreshCcw, Copy, Check } from 'lucide-react';

export default function NumbersToWordsConverter() {
  const [input, setInput] = useState('123456');
  const [words, setWords] = useState('');
  const [copied, setCopied] = useState(false);

  const calculate = () => {
    const val = parseInt(input);
    if (isNaN(val)) return;
    setWords(numberToWords(val));
  };

  const copy = () => {
    navigator.clipboard.writeText(words);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="mb-8">
        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number to Convert</label>
        <input 
          type="number" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="input-field text-2xl font-bold"
          placeholder="e.g. 12456"
        />
      </div>

      <div className="flex gap-4 mb-8">
        <button onClick={calculate} className="btn-primary flex-grow text-lg h-14">Convert to Words</button>
        <button onClick={() => {setInput(''); setWords('');}} className="p-4 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-slate-600"><RefreshCcw size={20} /></button>
      </div>

      {words && (
        <div className="result-box bg-slate-100 border-none p-10 relative group">
            <button 
                onClick={copy}
                className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-sm hover:translate-y-[-2px] transition-all text-slate-500 hover:text-[var(--color-primary)]"
            >
                {copied ? <Check className="text-emerald-500" size={18} /> : <Copy size={18} />}
            </button>
            <span className="text-xs uppercase font-bold text-slate-400 block mb-4">Text Result</span>
            <div className="text-2xl font-bold text-slate-800 capitalize leading-relaxed">
                {words}
            </div>
        </div>
      )}
    </div>
  );
}
