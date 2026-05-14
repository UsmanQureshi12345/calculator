import { useState, useEffect } from 'react';
import { countSignificantFigures, roundToSigFigs } from '../../../lib/mathUtils';
import { RefreshCcw, CheckCircle2, AlertCircle } from 'lucide-react';

export default function SignificantFiguresCalculator() {
  const [input, setInput] = useState('0.00450');
  const [targetSigFigs, setTargetSigFigs] = useState('3');
  const [count, setCount] = useState(0);
  const [rounded, setRounded] = useState('');

  useEffect(() => {
    setCount(countSignificantFigures(input));
    if (targetSigFigs) {
        const sig = parseInt(targetSigFigs);
        if (!isNaN(sig) && sig > 0) {
            try {
                setRounded(roundToSigFigs(parseFloat(input), sig));
            } catch (e) {
                setRounded('');
            }
        }
    }
  }, [input, targetSigFigs]);

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number to Analyze</label>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="input-field text-xl font-mono font-bold tracking-widest"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Round to Sig Figs</label>
          <input 
            type="number" 
            value={targetSigFigs}
            onChange={(e) => setTargetSigFigs(e.target.value)}
            className="input-field text-lg font-bold"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-900 rounded-2xl p-8 text-center border-l-8 border-[var(--color-accent)]">
            <span className="text-slate-400 text-xs uppercase font-bold block mb-2">Significant Figures Count</span>
            <div className="text-6xl font-black text-white">{count}</div>
        </div>
        <div className="bg-emerald-50 rounded-2xl p-8 text-center border border-emerald-100">
            <span className="text-emerald-700 text-xs uppercase font-bold block mb-2">Rounded Result</span>
            <div className="text-4xl font-black text-emerald-600 truncate">{rounded || '—'}</div>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        <h4 className="font-bold text-xl flex items-center gap-2"><CheckCircle2 className="text-emerald-500" /> Significance Breakdown</h4>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div className="text-3xl font-mono tracking-[0.3em] font-bold mb-6 flex flex-wrap gap-2 justify-center">
                {input.split('').map((char, i) => {
                    // Very simple rule visualization
                    const isSig = count > 0 && i >= input.indexOf(input.match(/[1-9]/)?.[0] || '0');
                    return (
                        <span key={i} className={`p-2 rounded-lg border-2 ${isSig ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-slate-200 text-slate-400 border-slate-300 opacity-50'}`}>
                            {char}
                        </span>
                    );
                })}
            </div>
            <div className="flex justify-center gap-6 text-sm">
                <span className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded-full"></div> Significant</span>
                <span className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-300 rounded-full"></div> Placeholder</span>
            </div>
        </div>
        
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex gap-4">
            <AlertCircle className="text-amber-500 shrink-0" />
            <p className="text-sm text-amber-800 leading-relaxed">
                <strong>Scientific Tip:</strong> When multiplying or dividing, the result should have the same number of significant figures as the measurement with the <em>fewest</em> significant figures.
            </p>
        </div>
      </div>
    </div>
  );
}
