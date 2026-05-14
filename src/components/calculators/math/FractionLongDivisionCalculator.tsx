import { useState } from 'react';
import { Info, Divide, Calculator } from 'lucide-react';

export default function FractionLongDivisionCalculator() {
  const [num, setNum] = useState('25');
  const [den, setDen] = useState('4');
  
  const [result, setResult] = useState<{ quotient: number; remainder: number; mixed: string; steps: string[] } | null>(null);

  const calculate = () => {
    const n = parseInt(num);
    const d = parseInt(den);
    if (isNaN(n) || isNaN(d) || d === 0) return;

    const quotient = Math.floor(n / d);
    const remainder = n % d;
    
    const steps = [
        `How many times does ${d} go into ${n}?`,
        `${d} × ${quotient} = ${d * quotient}`,
        `Subtract ${d * quotient} from ${n}: ${n} - ${d * quotient} = ${remainder}`,
        `Result: ${quotient} with a remainder of ${remainder}`
    ];

    setResult({
      quotient,
      remainder,
      mixed: remainder > 0 ? `${quotient} ${remainder}/${d}` : `${quotient}`,
      steps
    });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-col md:flex-row gap-8 items-center justify-center mb-12 bg-slate-50 p-12 rounded-[3rem] border border-slate-100">
        <div className="flex flex-col gap-2 items-center">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dividend</label>
            <input 
                type="number" 
                value={num} 
                onChange={(e) => setNum(e.target.value)}
                className="input-field w-32 text-center text-4xl font-black bg-white"
            />
        </div>
        
        <div className="text-slate-300">
            <Divide size={48} strokeWidth={3} />
        </div>

        <div className="flex flex-col gap-2 items-center">
             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Divisor</label>
            <input 
                type="number" 
                value={den} 
                onChange={(e) => setDen(e.target.value)}
                className="input-field w-32 text-center text-4xl font-black bg-white"
            />
        </div>

        <button 
            onClick={calculate}
            className="btn-primary p-8 rounded-[2rem] shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
        >
            <Calculator size={32} />
        </button>
      </div>

      {result && (
        <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-slate-900 p-10 rounded-3xl text-center border-t-8 border-emerald-500">
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-6">Final Result</span>
                <div className="flex flex-col items-center gap-6">
                    <div className="text-8xl font-black text-white">{result.quotient}</div>
                    <div className="px-6 py-2 bg-emerald-500/10 text-emerald-400 rounded-full font-black uppercase tracking-widest text-xs">
                        Remainder: {result.remainder}
                    </div>
                </div>
            </div>

            <div className="bg-white p-10 rounded-3xl border-2 border-slate-100">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest block mb-6">Step-by-Step Logic</span>
                <div className="space-y-6">
                    {result.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-4 items-start">
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-xs font-black text-slate-400">
                                {idx + 1}
                            </div>
                            <p className="text-sm text-slate-600 font-medium pt-1">{step}</p>
                        </div>
                    ))}
                    <div className="pt-4 border-t border-slate-50 flex flex-col gap-2">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Mixed Number Form</span>
                        <div className="text-2xl font-black text-slate-900 text-center">{result.mixed}</div>
                    </div>
                </div>
            </div>
        </div>
      )}

      <div className="mt-12 p-6 bg-blue-50 rounded-2xl border border-blue-100 flex gap-4">
        <Info className="text-blue-500 shrink-0 mt-1" />
        <p className="text-sm text-blue-800 leading-relaxed italic">
          <strong>Fraction Long Division</strong> is the process of dividing the numerator by the denominator. If there is a remainder, it becomes the numerator of the fractional part of a mixed number result.
        </p>
      </div>
    </div>
  );
}
