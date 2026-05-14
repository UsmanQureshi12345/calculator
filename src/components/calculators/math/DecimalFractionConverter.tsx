import { useState } from 'react';
import { RefreshCcw, Info, ArrowRightLeft, Binary } from 'lucide-react';
import { simplifyFraction, gcd } from '../../../lib/mathUtils';

export default function DecimalFractionConverter() {
  const [mode, setMode] = useState<'f-to-d' | 'd-to-f'>('f-to-d');
  
  // Fraction inputs
  const [fN, setFN] = useState('3');
  const [fD, setFD] = useState('8');
  
  // Decimal input
  const [dec, setDec] = useState('0.375');

  const [result, setResult] = useState<{ label: string; value: string | [number, number] } | null>(null);

  const calculate = () => {
    if (mode === 'f-to-d') {
        const n = parseInt(fN);
        const d = parseInt(fD);
        if (isNaN(n) || isNaN(d) || d === 0) return;
        setResult({ label: 'Decimal Equivalent', value: (n / d).toString() });
    } else {
        const dValue = parseFloat(dec);
        if (isNaN(dValue)) return;
        
        // Convert decimal to fraction
        // 0.375 -> 375/1000
        const decStr = dec.toString();
        const fractionalPart = decStr.includes('.') ? decStr.split('.')[1] : '';
        const precision = Math.pow(10, fractionalPart.length);
        
        const num = Math.round(dValue * precision);
        const den = precision;
        
        const [sn, sd] = simplifyFraction(num, den);
        setResult({ label: 'Simplified Fraction', value: [sn, sd] });
    }
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex justify-center mb-10">
          <div className="inline-flex bg-slate-100 p-1.5 rounded-2xl">
              <button 
                onClick={() => { setMode('f-to-d'); setResult(null); }}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${mode === 'f-to-d' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                  Fraction → Decimal
              </button>
              <button 
                onClick={() => { setMode('d-to-f'); setResult(null); }}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${mode === 'd-to-f' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                  Decimal → Fraction
              </button>
          </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-12">
          {mode === 'f-to-d' ? (
              <div className="flex flex-col gap-2 items-center">
                  <input type="number" value={fN} onChange={(e) => setFN(e.target.value)} className="input-field w-24 text-center text-3xl font-black bg-slate-50" />
                  <div className="w-24 h-1.5 bg-slate-900 rounded-full"></div>
                  <input type="number" value={fD} onChange={(e) => setFD(e.target.value)} className="input-field w-24 text-center text-3xl font-black bg-slate-50" />
              </div>
          ) : (
              <div className="relative">
                  <span className="absolute -top-3 left-4 px-2 bg-white text-[10px] font-black text-slate-400 uppercase tracking-widest">Entry</span>
                  <input 
                    type="number" 
                    step="any"
                    value={dec} 
                    onChange={(e) => setDec(e.target.value)} 
                    className="input-field w-48 text-center text-4xl font-black p-8 bg-slate-50" 
                  />
              </div>
          )}

          <button onClick={calculate} className="btn-primary p-7 rounded-2xl hover:scale-110 active:scale-95 transition-all shadow-xl shadow-blue-500/20">
              <ArrowRightLeft size={36} />
          </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-12 rounded-[2.5rem] text-center border-b-8 border-teal-500">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4 italic">{result.label}</span>
            <div className="flex justify-center items-center">
                {typeof result.value === 'string' ? (
                    <span className="text-8xl font-black text-white tracking-tighter">{result.value}</span>
                ) : (
                    <div className="flex flex-col items-center gap-4">
                        <span className="text-7xl font-black text-teal-400 leading-none">{result.value[0]}</span>
                        <div className="w-28 h-2 bg-white/20 rounded-full"></div>
                        <span className="text-7xl font-black text-teal-400 leading-none">{result.value[1]}</span>
                    </div>
                )}
            </div>
        </div>
      )}

      <div className="mt-12 p-8 bg-teal-50 rounded-3xl border border-teal-100 flex gap-4 items-start shadow-sm">
          <Binary className="text-teal-500 shrink-0 mt-1" />
          <div className="text-sm text-teal-900 leading-relaxed">
            <h4 className="font-bold text-teal-900 mb-1 uppercase tracking-tighter">Conversion Logic</h4>
            To turn a fraction into a decimal, divide the top by the bottom. To turn a decimal into a fraction, place the digits over their corresponding power of 10 (e.g., 0.75 over 100) and simplify using the <strong>Greatest Common Divisor</strong>.
          </div>
      </div>
    </div>
  );
}
