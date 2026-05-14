import { useState } from 'react';
import { Info, Calculator, Layers, HelpCircle } from 'lucide-react';

export default function SimultaneousEquationsCalculator() {
  // Equation 1: a1x + b1y = c1
  const [a1, setA1] = useState('2');
  const [b1, setB1] = useState('3');
  const [c1, setC1] = useState('13');

  // Equation 2: a2x + b2y = c2
  const [a2, setA2] = useState('1');
  const [b2, setB2] = useState('-1');
  const [c2, setC2] = useState('-1');
  
  const [result, setResult] = useState<{
    x: string;
    y: string;
    D: number;
    steps: string[];
    type: 'unique' | 'none' | 'infinite';
  } | null>(null);

  const calculate = () => {
    const va1 = parseFloat(a1);
    const vb1 = parseFloat(b1);
    const vc1 = parseFloat(c1);
    const va2 = parseFloat(a2);
    const vb2 = parseFloat(b2);
    const vc2 = parseFloat(c2);

    if ([va1, vb1, vc1, va2, vb2, vc2].some(v => isNaN(v))) return;

    // Cramer's Rule
    const D = va1 * vb2 - va2 * vb1;
    const Dx = vc1 * vb2 - vc2 * vb1;
    const Dy = va1 * vc2 - va2 * vc1;

    const steps = [
        `System: (${va1}x) + (${vb1}y) = ${vc1}`,
        `        (${va2}x) + (${vb2}y) = ${vc2}`,
        `Calculate main determinant (D): (${va1} * ${vb2}) - (${va2} * ${vb1}) = ${D}`
    ];

    if (D !== 0) {
        const rx = Dx / D;
        const ry = Dy / D;
        setResult({
            x: rx.toFixed(4).replace(/\.?0+$/, ''),
            y: ry.toFixed(4).replace(/\.?0+$/, ''),
            D,
            steps: [
                ...steps,
                `Calculate Dx: (${vc1} * ${vb2}) - (${vc2} * ${vb1}) = ${Dx}`,
                `Calculate Dy: (${va1} * ${vc2}) - (${va2} * ${vc1}) = ${Dy}`,
                `Solve for x: Dx / D = ${Dx} / ${D} = ${rx.toFixed(4).replace(/\.?0+$/, '')}`,
                `Solve for y: Dy / D = ${Dy} / ${D} = ${ry.toFixed(4).replace(/\.?0+$/, '')}`
            ],
            type: 'unique'
        });
    } else {
        if (Dx === 0 && Dy === 0) {
            setResult({ x: '∞', y: '∞', D, steps: [...steps, "Dx = 0 and Dy = 0", "D = 0, so there are infinitely many solutions (dependent equations)."], type: 'infinite' });
        } else {
            setResult({ x: '∅', y: '∅', D, steps: [...steps, "Dx != 0 or Dy != 0", "D = 0, so there is no solution (inconsistent equations)."], type: 'none' });
        }
    }
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="space-y-4 mb-10">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center p-8 bg-slate-50 rounded-[3rem] border border-slate-100">
               <div className="flex gap-2 items-center">
                    <input type="number" value={a1} onChange={e => setA1(e.target.value)} className="input-field w-20 text-center font-black" />
                    <span className="font-black text-slate-400">x +</span>
                    <input type="number" value={b1} onChange={e => setB1(e.target.value)} className="input-field w-20 text-center font-black" />
                    <span className="font-black text-slate-400">y =</span>
                    <input type="number" value={c1} onChange={e => setC1(e.target.value)} className="input-field w-20 text-center font-black" />
               </div>
          </div>
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center p-8 bg-slate-50 rounded-[3rem] border border-slate-100">
               <div className="flex gap-2 items-center">
                    <input type="number" value={a2} onChange={e => setA2(e.target.value)} className="input-field w-20 text-center font-black" />
                    <span className="font-black text-slate-400">x +</span>
                    <input type="number" value={b2} onChange={e => setB2(e.target.value)} className="input-field w-20 text-center font-black" />
                    <span className="font-black text-slate-400">y =</span>
                    <input type="number" value={c2} onChange={e => setC2(e.target.value)} className="input-field w-20 text-center font-black" />
               </div>
          </div>
      </div>

      <div className="flex justify-center mb-10">
          <button 
            onClick={calculate} 
            className="btn-primary px-12 py-6 rounded-[2rem] flex items-center gap-4 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20"
          >
              <Layers size={28} />
              Solve System
          </button>
      </div>

      {result && (
        <div className="grid lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`p-12 rounded-[4rem] text-center border-t-8 shadow-2xl bg-slate-900 ${
                result.type === 'unique' ? 'border-emerald-500' : 'border-rose-500'
            }`}>
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-8">Solution Vector</span>
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col">
                        <span className="text-xs font-black text-slate-600 uppercase tracking-widest mb-2">Variable x</span>
                        <div className="text-7xl font-black text-emerald-400 font-mono tracking-tighter">
                            {result.x}
                        </div>
                    </div>
                    <div className="w-1/3 h-px bg-white/10 mx-auto"></div>
                    <div className="flex flex-col">
                        <span className="text-xs font-black text-slate-600 uppercase tracking-widest mb-2">Variable y</span>
                        <div className="text-7xl font-black text-emerald-400 font-mono tracking-tighter">
                            {result.y}
                        </div>
                    </div>
                </div>
                {result.type !== 'unique' && (
                    <div className="mt-8 px-6 py-2 bg-rose-500/10 text-rose-400 rounded-full font-black text-xs uppercase tracking-widest">
                        {result.type === 'none' ? 'No Unique Solution' : 'Infinitely Many Solutions'}
                    </div>
                )}
            </div>

            <div className="bg-white p-10 rounded-[3rem] border-2 border-slate-100 shadow-sm overflow-hidden">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest block mb-8">Determinant Logic (Cramer's)</span>
                <div className="space-y-4">
                    {result.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-4 items-start">
                             <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-[10px] font-black text-slate-400">
                                {idx + 1}
                            </div>
                            <p className="text-sm font-medium text-slate-600 font-mono">{step}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      )}

      <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-200 flex gap-4 items-start">
        <Info className="text-slate-400 shrink-0 mt-1" />
        <p className="text-sm text-slate-500 leading-relaxed italic">
            <strong>Cramer's Rule</strong> uses determinants of matrices to solve systems of linear equations. It is valid when the main determinant (D) is not zero. If D = 0, the equations are either parallel or represent the same line.
        </p>
      </div>
    </div>
  );
}
