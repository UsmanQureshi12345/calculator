import { useState, useEffect } from 'react';
import { Percent, ArrowRight, Info, Calculator, TrendingUp, TrendingDown, HelpCircle } from 'lucide-react';

type PctMode = 'basic' | 'is-what-pct' | 'change' | 'increase' | 'decrease' | 'difference' | 'find-whole' | 'error' | 'ratio-to-pct' | 'dec-to-pct';

export default function PercentageCalculators({ initialMode = 'basic' }: { initialMode?: PctMode }) {
  const [mode, setMode] = useState<PctMode>(initialMode);

  useEffect(() => {
    setMode(initialMode);
    setResult(null);
    setExplanation(null);
  }, [initialMode]);
  
  // Basic: what is X% of Y
  const [val1, setVal1] = useState('20');
  const [val2, setVal2] = useState('150');
  
  const [result, setResult] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);

  const calculate = () => {
    const x = parseFloat(val1);
    const y = parseFloat(val2);
    
    if (isNaN(x) || (isNaN(y) && mode !== 'dec-to-pct')) return;

    if (mode === 'basic') {
      const res = (x / 100) * y;
      setResult(res.toString());
      setExplanation(`${x}% of ${y} is ${res}.`);
    } else if (mode === 'is-what-pct') {
      if (y === 0) {
        setResult('Undefined');
        setExplanation('Division by zero is not possible.');
        return;
      }
      const res = (x / y) * 100;
      setResult(`${res.toFixed(2).replace(/\.?0+$/, '')}%`);
      setExplanation(`${x} is ${res.toFixed(2).replace(/\.?0+$/, '')}% of ${y}.`);
    } else if (mode === 'change') {
      if (x === 0) {
        setResult('Undefined');
        setExplanation('Initial value cannot be zero for percentage change.');
        return;
      }
      const res = ((y - x) / Math.abs(x)) * 100;
      const type = res >= 0 ? 'increase' : 'decrease';
      setResult(`${res.toFixed(2).replace(/\.?0+$/, '')}%`);
      setExplanation(`The change from ${x} to ${y} is a ${Math.abs(res).toFixed(2).replace(/\.?0+$/, '')}% ${type}.`);
    } else if (mode === 'increase') {
      const res = x * (1 + y / 100);
      setResult(res.toFixed(2).replace(/\.?0+$/, ''));
      setExplanation(`${x} increased by ${y}% is ${res.toFixed(2).replace(/\.?0+$/, '')}.`);
    } else if (mode === 'decrease') {
      const res = x * (1 - y / 100);
      setResult(res.toFixed(2).replace(/\.?0+$/, ''));
      setExplanation(`${x} decreased by ${y}% is ${res.toFixed(2).replace(/\.?0+$/, '')}.`);
    } else if (mode === 'difference') {
      if (x + y === 0) {
        setResult('Undefined');
        setExplanation('Sum of values cannot be zero.');
        return;
      }
      const res = (Math.abs(x - y) / ((x + y) / 2)) * 100;
      setResult(`${res.toFixed(2).replace(/\.?0+$/, '')}%`);
      setExplanation(`The percentage difference between ${x} and ${y} is ${res.toFixed(2).replace(/\.?0+$/, '')}% .`);
    } else if (mode === 'find-whole') {
      if (y === 0) {
        setResult('Undefined');
        setExplanation('Percentage cannot be zero.');
        return;
      }
      const res = x / (y / 100);
      setResult(res.toString());
      setExplanation(`${x} is ${y}% of ${res}.`);
    } else if (mode === 'error') {
      if (y === 0) {
        setResult('Undefined');
        setExplanation('Actual value cannot be zero for error calculation.');
        return;
      }
      const res = (Math.abs(x - y) / Math.abs(y)) * 100;
      setResult(`${res.toFixed(4).replace(/\.?0+$/, '')}%`);
      setExplanation(`The percentage error is ${res.toFixed(4).replace(/\.?0+$/, '')}% .`);
    } else if (mode === 'ratio-to-pct') {
      if (x + y === 0) {
        setResult('0%');
        setExplanation('Total parts are zero.');
        return;
      }
      const res = (x / (x + y)) * 100;
      setResult(`${res.toFixed(2).replace(/\.?0+$/, '')}%`);
      setExplanation(`A ratio of ${x}:${y} means the first part is ${res.toFixed(2).replace(/\.?0+$/, '')}% of the total.`);
    } else if (mode === 'dec-to-pct') {
      const res = x * 100;
      setResult(`${res.toFixed(4).replace(/\.?0+$/, '')}%`);
      setExplanation(`A decimal of ${x} is equivalent to ${res.toFixed(4).replace(/\.?0+$/, '')}% .`);
    }
  };

  const modes = [
    { id: 'basic', label: 'What is X% of Y?', icon: Percent },
    { id: 'is-what-pct', label: 'X is what % of Y?', icon: Calculator },
    { id: 'change', label: 'Percentage Change', icon: ArrowRight },
    { id: 'increase', label: 'Increase By %', icon: TrendingUp },
    { id: 'decrease', label: 'Decrease By %', icon: TrendingDown },
    { id: 'difference', label: 'Percentage Difference', icon: ArrowRight },
    { id: 'find-whole', label: 'X is Y% of What?', icon: HelpCircle },
    { id: 'error', label: 'Percentage Error', icon: Percent },
    { id: 'ratio-to-pct', label: 'Ratio to %', icon: Calculator },
    { id: 'dec-to-pct', label: 'Decimal to %', icon: Percent }
  ];

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-wrap justify-center gap-2 mb-10 overflow-x-auto p-2">
          {modes.map((m) => (
              <button 
                key={m.id}
                onClick={() => { setMode(m.id as PctMode); setResult(null); setExplanation(null); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs transition-all whitespace-nowrap shadow-sm ${mode === m.id ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-400 hover:text-slate-600 border border-slate-100'}`}
              >
                  <m.icon size={14} />
                  {m.label}
              </button>
          ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
          <div className="flex flex-col gap-2 items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                {
                  mode === 'basic' ? 'Percentage' : 
                  mode === 'change' ? 'From Value' : 
                  mode === 'find-whole' ? 'Part Value' : 
                  mode === 'error' ? 'Observed Value' :
                  mode === 'ratio-to-pct' ? 'Part A' :
                  mode === 'dec-to-pct' ? 'Decimal Value' :
                  'Initial Value'
                }
              </label>
              <div className="relative">
                <input 
                  type="number" 
                  value={val1} 
                  onChange={(e) => setVal1(e.target.value)} 
                  className="input-field w-32 text-center text-4xl font-black bg-white" 
                />
                {mode === 'basic' && <span className="absolute -right-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">%</span>}
              </div>
          </div>

          {mode !== 'dec-to-pct' && (
            <>
              <div className="text-slate-300 font-black text-2xl">
                {
                  mode === 'basic' ? 'of' : 
                  mode === 'is-what-pct' ? 'is what % of' : 
                  mode === 'change' ? 'to' : 
                  mode === 'find-whole' ? 'is' : 
                  mode === 'error' ? 'vs Actual' :
                  mode === 'ratio-to-pct' ? ':' :
                  '+ / - %'
                }
              </div>

              <div className="flex flex-col gap-2 items-center">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {
                      mode === 'basic' ? 'Total Value' : 
                      mode === 'change' ? 'To Value' : 
                      mode === 'find-whole' ? 'Percentage' : 
                      mode === 'error' ? 'Actual Value' :
                      mode === 'ratio-to-pct' ? 'Part B' :
                      'Percentage'
                    }
                  </label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={val2} 
                      onChange={(e) => setVal2(e.target.value)} 
                      className="input-field w-32 text-center text-4xl font-black bg-white focus:ring-4 focus:ring-blue-500/20" 
                    />
                    {(mode === 'increase' || mode === 'find-whole' || mode === 'decrease') && <span className="absolute -right-6 top-1/2 -translate-y-1/2 text-2xl font-black text-slate-300">%</span>}
                  </div>
              </div>
            </>
          )}

          <button 
            onClick={calculate} 
            className="btn-primary w-20 h-20 rounded-3xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20 md:ml-4"
          >
              <Calculator size={32} />
          </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-12 rounded-[4rem] text-center border-t-8 border-indigo-500 shadow-2xl">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">Percentage Result</span>
            <div className="text-8xl font-black text-indigo-400 leading-tight mb-4 break-all">
                {result}
            </div>
            <div className="inline-block px-6 py-2 bg-indigo-500/10 text-indigo-300 rounded-full text-sm font-bold border border-indigo-500/20">
                {explanation}
            </div>
        </div>
      )}

      <div className="mt-12 p-8 bg-indigo-50 rounded-3xl border border-indigo-100 flex gap-4 items-start">
        <Info className="text-indigo-500 shrink-0 mt-1" />
        <div className="text-sm text-indigo-900/70 leading-relaxed italic">
            <strong>Percentage Insight:</strong> {
                mode === 'basic' ? "This finds the specific portion of a total number based on the percentage provided." :
                mode === 'is-what-pct' ? "This calculates the 'rate' at which one number exists within another." :
                mode === 'change' ? "Percentage change measures the relative difference between a starting value and a final value." :
                mode === 'find-whole' ? "Often called 'Reverse Percentage', this finds the original total when you only know a part and its percentage value." :
                mode === 'error' ? "Percentage error identifies how far off an experimental or observed value is from the true accepted value." :
                mode === 'ratio-to-pct' ? "Converts a ratio (like 1:4) into the percentage that the first part represents of the total sum (20%)." :
                mode === 'dec-to-pct' ? "Converting a decimal to a percentage is done by multiplying by 100." :
                "This computes the final value after adding or subtracting a percentage from the initial amount."
            }
        </div>
      </div>
    </div>
  );
}
