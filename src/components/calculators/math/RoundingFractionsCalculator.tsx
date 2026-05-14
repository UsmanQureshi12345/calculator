import { useState } from 'react';
import { Info, Target, CornerDownRight } from 'lucide-react';
import { simplifyFraction } from '../../../lib/mathUtils';

export default function RoundingFractionsCalculator() {
  const [num, setNum] = useState('7');
  const [den, setDen] = useState('9');
  const [precision, setPrecision] = useState<'nearest-half' | 'nearest-quarter' | 'nearest-eighth' | 'nearest-integer'>('nearest-half');

  const [result, setResult] = useState<{ rounded: string; decimal: number; originalSimple: [number, number] } | null>(null);

  const calculate = () => {
    const n = parseInt(num);
    const d = parseInt(den);
    if (isNaN(n) || isNaN(d) || d === 0) return;

    const decimal = n / d;
    let roundedVal = 0;
    let label = '';

    switch (precision) {
      case 'nearest-integer':
        roundedVal = Math.round(decimal);
        label = roundedVal.toString();
        break;
      case 'nearest-half':
        roundedVal = Math.round(decimal * 2) / 2;
        label = fractionLabel(roundedVal, 2);
        break;
      case 'nearest-quarter':
        roundedVal = Math.round(decimal * 4) / 4;
        label = fractionLabel(roundedVal, 4);
        break;
      case 'nearest-eighth':
        roundedVal = Math.round(decimal * 8) / 8;
        label = fractionLabel(roundedVal, 8);
        break;
    }

    setResult({
      rounded: label,
      decimal: decimal,
      originalSimple: simplifyFraction(n, d)
    });
  };

  const fractionLabel = (val: number, baseDen: number) => {
    if (val === Math.round(val)) return val.toString();
    const whole = Math.floor(val);
    const fracPart = val - whole;
    const numerator = Math.round(fracPart * baseDen);
    const [sn, sd] = simplifyFraction(numerator, baseDen);
    return `${whole > 0 ? whole + ' ' : ''}${sn}/${sd}`;
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-col md:flex-row gap-12 items-center justify-center mb-12">
        <div className="flex flex-col gap-3 items-center">
          <input 
            type="number" 
            value={num} 
            onChange={(e) => setNum(e.target.value)}
            className="input-field w-24 text-center text-3xl font-black bg-slate-50"
          />
          <div className="w-24 h-1.5 bg-slate-900 rounded-full"></div>
          <input 
            type="number" 
            value={den} 
            onChange={(e) => setDen(e.target.value)}
            className="input-field w-24 text-center text-3xl font-black bg-slate-50"
          />
        </div>

        <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Round To Nearest</label>
            <div className="grid grid-cols-2 gap-2">
                {[
                    { id: 'nearest-integer', label: 'Whole' },
                    { id: 'nearest-half', label: '1/2' },
                    { id: 'nearest-quarter', label: '1/4' },
                    { id: 'nearest-eighth', label: '1/8' }
                ].map((p) => (
                    <button
                        key={p.id}
                        onClick={() => setPrecision(p.id as any)}
                        className={`px-4 py-3 rounded-xl font-bold text-xs transition-all border-2 ${precision === p.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-400 border-slate-100 hover:border-slate-200'}`}
                    >
                        {p.label}
                    </button>
                ))}
            </div>
            <button 
                onClick={calculate}
                className="btn-primary mt-2 py-4 rounded-xl font-black uppercase tracking-widest text-sm shadow-lg shadow-blue-500/20"
            >
                Round Fraction
            </button>
        </div>
      </div>

      {result && (
        <div className="bg-slate-900 p-12 rounded-[3rem] text-center relative overflow-hidden border-b-8 border-indigo-500 transition-all">
            <Target className="absolute -top-6 -right-6 text-white/5 w-32 h-32" />
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">Rounded Result</span>
            <div className="text-8xl font-black text-white mb-6">
                {result.rounded}
            </div>
            <div className="flex justify-center items-center gap-6 text-slate-400 font-mono text-sm">
                <span>Original: {result.originalSimple[0]}/{result.originalSimple[1]}</span>
                <span className="text-white/10">|</span>
                <span>Decimal: {result.decimal.toFixed(4)}</span>
            </div>
        </div>
      )}

      <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-200 flex gap-6 items-start">
        <Info className="text-blue-500 shrink-0 mt-1" />
        <div>
            <h4 className="font-bold text-slate-900 mb-2 uppercase text-xs tracking-widest">Why round fractions?</h4>
            <p className="text-sm text-slate-600 leading-relaxed italic">
                In practical applications like woodworking, cooking, or construction, tools often only measure to specific increments (like 1/8 of an inch). Rounding helps convert abstract math into usable real-world dimensions.
            </p>
        </div>
      </div>
    </div>
  );
}
