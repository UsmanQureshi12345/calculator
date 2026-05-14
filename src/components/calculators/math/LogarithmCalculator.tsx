import { useState, useEffect } from 'react';
import { Info, Calculator, Hash, Brain } from 'lucide-react';

type LogMode = 'custom' | 'natural' | 'common' | 'binary';

interface LogarithmCalculatorProps {
  initialMode?: LogMode;
}

export default function LogarithmCalculator({ initialMode = 'custom' }: LogarithmCalculatorProps) {
  const [val, setVal] = useState('100');
  const [base, setBase] = useState('10');
  
  useEffect(() => {
    if (initialMode === 'natural') setBase(Math.E.toString());
    else if (initialMode === 'common') setBase('10');
    else if (initialMode === 'binary') setBase('2');
    setResult(null);
  }, [initialMode]);

  const [result, setResult] = useState<{
    res: string;
    lnValue: string;
    baseLn: string;
    explanation: string;
  } | null>(null);

  const calculate = (type: LogMode) => {
    const v = parseFloat(val);
    let b = parseFloat(base);

    if (isNaN(v) || v <= 0) {
        alert("Number must be greater than 0");
        return;
    }

    if (type === 'natural') b = Math.E;
    else if (type === 'common') b = 10;
    else if (type === 'binary') b = 2;

    if (isNaN(b) || b <= 0 || b === 1) {
        alert("Base must be positive and not equal to 1");
        return;
    }

    const logRes = Math.log(v) / Math.log(b);
    
    setResult({
        res: logRes.toFixed(6).replace(/\.?0+$/, ''),
        lnValue: Math.log(v).toFixed(4),
        baseLn: Math.log(b).toFixed(4),
        explanation: `log${b.toFixed(2).replace(/\.?0+$/, '')}(${v}) = ${logRes.toFixed(6).replace(/\.?0+$/, '')}`
    });
    if (type !== 'custom') setBase(b.toString());
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
              { id: 'common', label: 'log₁₀ (Common)', b: '10' },
              { id: 'natural', label: 'ln (Natural)', b: 'e' },
              { id: 'binary', label: 'log₂ (Binary)', b: '2' },
              { id: 'custom', label: 'Custom Base', b: base }
          ].map((m) => (
              <button 
                key={m.id}
                onClick={() => calculate(m.id as any)}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs transition-all border border-slate-100 hover:bg-slate-50 text-slate-600"
              >
                  {m.label}
              </button>
          ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12 bg-slate-50 p-12 rounded-[4rem] border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 p-8 opacity-5 text-slate-900 pointer-events-none font-black text-9xl italic">LOG</div>
          
          <div className="flex flex-col gap-2 items-center z-10">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Base (b)</label>
              <input 
                type="number" 
                value={base} 
                onChange={(e) => setBase(e.target.value)} 
                className="input-field w-24 text-center text-3xl font-black bg-white focus:scale-105 transition-transform" 
              />
          </div>

          <div className="text-4xl font-black text-slate-300 z-10">log</div>

          <div className="flex flex-col gap-2 items-center z-10">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Value (x)</label>
              <input 
                type="number" 
                value={val} 
                onChange={(e) => setVal(e.target.value)} 
                className="input-field w-40 text-center text-4xl font-black bg-white shadow-xl shadow-blue-500/5 focus:scale-105 transition-transform" 
              />
          </div>

          <button 
            onClick={() => calculate('custom')} 
            className="btn-primary w-24 h-16 rounded-[1.5rem] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20 z-10"
          >
              <Calculator size={32} />
          </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-12 rounded-[4rem] text-center border-t-8 border-cyan-500 shadow-2xl animate-in zoom-in duration-300">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">Logarithm Result</span>
            <div className="text-8xl font-black text-cyan-400 leading-none mb-8 tracking-tighter break-all">
                {result.res}
            </div>
            <div className="grid md:grid-cols-2 gap-4 max-w-lg mx-auto">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">ln({val})</span>
                    <div className="text-white font-mono">{result.lnValue}</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">ln({base})</span>
                    <div className="text-white font-mono">{result.baseLn}</div>
                </div>
            </div>
            <p className="mt-8 text-slate-500 italic font-medium">{result.explanation}</p>
        </div>
      )}

      <div className="mt-12 p-8 bg-cyan-50 rounded-3xl border border-cyan-100 flex gap-4 items-start">
        <Brain className="text-cyan-500 shrink-0 mt-1" />
        <div className="text-sm text-cyan-900/70 leading-relaxed">
            <strong>Logarithm Fact:</strong> A logarithm answers the question: <em>"To what power must we raise the base to get this number?"</em>. It is the inverse operation of exponentiation. <strong>Natural Log (ln)</strong> uses the mathematical constant <em>e</em> (≈ 2.718) as its base.
        </div>
      </div>
    </div>
  );
}
