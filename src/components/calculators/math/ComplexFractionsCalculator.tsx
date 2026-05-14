import { useState } from 'react';
import { Equal, Info, ArrowDown, Calculator } from 'lucide-react';
import { simplifyFraction } from '../../../lib/mathUtils';

export default function ComplexFractionsCalculator() {
  // Numerator Fraction (A/B)
  const [numA, setNumA] = useState('1');
  const [denA, setDenA] = useState('2');
  
  // Denominator Fraction (C/D)
  const [numC, setNumC] = useState('3');
  const [denD, setDenD] = useState('4');
  
  const [result, setResult] = useState<{ num: number; den: number; simplified: [number, number]; decimal: number } | null>(null);

  const calculate = () => {
    const a = parseInt(numA);
    const b = parseInt(denA);
    const c = parseInt(numC);
    const d = parseInt(denD);

    if (isNaN(a) || isNaN(b) || isNaN(c) || isNaN(d) || b === 0 || d === 0 || c === 0) {
      alert('Valid non-zero denominators and primary numerator required');
      return;
    }

    // Formula: (a/b) / (c/d) = (a * d) / (b * c)
    const resNum = a * d;
    const resDen = b * c;

    const simplified = simplifyFraction(resNum, resDen);
    setResult({
      num: resNum,
      den: resDen,
      simplified,
      decimal: resNum / resDen
    });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8 max-w-2xl mx-auto">
      <div className="bg-slate-50 p-12 rounded-[3rem] border-2 border-slate-200 mb-10">
        <div className="flex items-center justify-center gap-12">
            {/* The Complex Stack */}
            <div className="flex flex-col items-center gap-6">
                {/* Numerator fraction */}
                <div className="flex flex-col gap-2 items-center">
                    <input 
                        type="number" 
                        value={numA} 
                        onChange={(e) => setNumA(e.target.value)}
                        className="input-field w-16 text-center text-xl font-bold bg-white"
                    />
                    <div className="w-12 h-0.5 bg-slate-400 rounded-full"></div>
                    <input 
                        type="number" 
                        value={denA} 
                        onChange={(e) => setDenA(e.target.value)}
                        className="input-field w-16 text-center text-xl font-bold bg-white"
                    />
                </div>

                {/* Primary Division Line */}
                <div className="w-32 h-2 bg-slate-900 rounded-full shadow-sm"></div>

                {/* Denominator fraction */}
                <div className="flex flex-col gap-2 items-center">
                    <input 
                        type="number" 
                        value={numC} 
                        onChange={(e) => setNumC(e.target.value)}
                        className="input-field w-16 text-center text-xl font-bold bg-white"
                    />
                    <div className="w-12 h-0.5 bg-slate-400 rounded-full"></div>
                    <input 
                        type="number" 
                        value={denD} 
                        onChange={(e) => setDenD(e.target.value)}
                        className="input-field w-16 text-center text-xl font-bold bg-white"
                    />
                </div>
            </div>

            <div className="flex flex-col items-center gap-4">
                <button 
                    onClick={calculate}
                    className="w-20 h-20 bg-[var(--color-primary)] text-white rounded-3xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-blue-500/20"
                >
                    <Equal size={40} />
                </button>
            </div>
        </div>
      </div>

      {result && (
        <div className="bg-slate-900 p-10 rounded-3xl text-center border-t-8 border-indigo-500">
           <div className="grid md:grid-cols-2 gap-10">
                <div>
                    <span className="text-slate-500 text-[10px] uppercase font-black tracking-widest block mb-4">Calculated Form</span>
                    <div className="flex flex-col items-center gap-2 text-white/40">
                        <span className="text-3xl font-mono">{result.num}</span>
                        <div className="w-8 h-px bg-white/20"></div>
                        <span className="text-3xl font-mono">{result.den}</span>
                    </div>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <span className="text-indigo-400 text-[10px] uppercase font-black tracking-widest block mb-4">Final Simplified</span>
                    <div className="flex flex-col items-center gap-2 text-white">
                        <span className="text-5xl font-black text-indigo-400">{result.simplified[0]}</span>
                        <div className="w-12 h-1 bg-indigo-500 rounded-full"></div>
                        <span className="text-5xl font-black text-indigo-400">{result.simplified[1]}</span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/5 text-slate-400 font-mono">
                        ≈ {result.decimal.toFixed(6).replace(/\.?0+$/, '')}
                    </div>
                </div>
           </div>
        </div>
      )}

      <div className="mt-12 flex gap-4 p-8 bg-indigo-50 rounded-3xl border border-indigo-100">
          <Calculator className="text-indigo-500 shrink-0" />
          <div>
            <h4 className="font-bold text-indigo-900 mb-1">Mathematical Rule</h4>
            <p className="text-sm text-indigo-800/70 leading-relaxed italic">
                "Keep it, change it, flip it." To solve a complex fraction, you keep the numerator fraction, change the primary division to multiplication, and flip (find the reciprocal of) the denominator fraction.
            </p>
          </div>
      </div>
    </div>
  );
}
