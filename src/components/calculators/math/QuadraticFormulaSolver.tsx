import { useState } from 'react';
import { Info, Calculator, Sigma, HelpCircle } from 'lucide-react';

export default function QuadraticFormulaSolver() {
  const [a, setA] = useState('1');
  const [b, setB] = useState('-5');
  const [c, setC] = useState('6');
  
  const [result, setResult] = useState<{
    x1: string;
    x2: string;
    discriminant: number;
    steps: string[];
    type: 'real' | 'complex' | 'one-real';
  } | null>(null);

  const calculate = () => {
    const va = parseFloat(a);
    const vb = parseFloat(b);
    const vc = parseFloat(c);

    if (isNaN(va) || isNaN(vb) || isNaN(vc)) return;
    if (va === 0) {
        alert("Coefficient 'a' cannot be zero for a quadratic equation.");
        return;
    }

    const disc = (vb * vb) - (4 * va * vc);
    const steps = [
        `Identify coefficients: a = ${va}, b = ${vb}, c = ${vc}`,
        `Calculate discriminant: D = b² - 4ac`,
        `D = (${vb})² - 4(${va})(${vc}) = ${vb * vb} - ${4 * va * vc} = ${disc}`
    ];

    if (disc > 0) {
        const x1 = (-vb + Math.sqrt(disc)) / (2 * va);
        const x2 = (-vb - Math.sqrt(disc)) / (2 * va);
        setResult({
            x1: x1.toFixed(4).replace(/\.?0+$/, ''),
            x2: x2.toFixed(4).replace(/\.?0+$/, ''),
            discriminant: disc,
            steps: [...steps, `D > 0, so there are two distinct real roots.`, `x = (-b ± √D) / 2a`],
            type: 'real'
        });
    } else if (disc === 0) {
        const x = -vb / (2 * va);
        setResult({
            x1: x.toFixed(4).replace(/\.?0+$/, ''),
            x2: x.toFixed(4).replace(/\.?0+$/, ''),
            discriminant: disc,
            steps: [...steps, `D = 0, so there is one repeated real root.`, `x = -b / 2a`],
            type: 'one-real'
        });
    } else {
        const realPart = (-vb / (2 * va)).toFixed(4).replace(/\.?0+$/, '');
        const imagPart = (Math.sqrt(-disc) / (2 * va)).toFixed(4).replace(/\.?0+$/, '');
        setResult({
            x1: `${realPart} + ${imagPart}i`,
            x2: `${realPart} - ${imagPart}i`,
            discriminant: disc,
            steps: [...steps, `D < 0, so the roots are complex conjugates.`, `x = (-b ± i√|D|) / 2a`],
            type: 'complex'
        });
    }
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="text-center mb-10">
        <div className="inline-block px-6 py-2 bg-slate-900 text-slate-100 rounded-full font-mono text-xl font-black mb-4">
            ax² + bx + c = 0
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-center mb-10 bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
          <div className="flex flex-col gap-2 items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">a</label>
              <input 
                type="number" 
                value={a} 
                onChange={(e) => setA(e.target.value)} 
                className="input-field w-24 text-center text-3xl font-black bg-white" 
              />
          </div>
          <div className="text-2xl font-black text-slate-300">x² +</div>

          <div className="flex flex-col gap-2 items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">b</label>
              <input 
                type="number" 
                value={b} 
                onChange={(e) => setB(e.target.value)} 
                className="input-field w-24 text-center text-3xl font-black bg-white" 
              />
          </div>
          <div className="text-2xl font-black text-slate-300">x +</div>

          <div className="flex flex-col gap-2 items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">c</label>
              <input 
                type="number" 
                value={c} 
                onChange={(e) => setC(e.target.value)} 
                className="input-field w-24 text-center text-3xl font-black bg-white" 
              />
          </div>
          <div className="text-2xl font-black text-slate-300">= 0</div>

          <button 
            onClick={calculate} 
            className="btn-primary w-20 h-20 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20 md:ml-4"
          >
              <Calculator size={32} />
          </button>
      </div>

      {result && (
        <div className="grid lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`p-10 rounded-[4rem] text-center border-t-8 shadow-2xl ${
                result.type === 'complex' ? 'bg-slate-900 border-indigo-500' : 'bg-slate-900 border-emerald-500'
            }`}>
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">Values for x</span>
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col">
                        <span className="text-xs font-black text-slate-600 uppercase tracking-widest mb-1">Root 1</span>
                        <div className={`text-6xl font-black ${result.type === 'complex' ? 'text-indigo-400' : 'text-emerald-400'} break-all`}>
                            {result.x1}
                        </div>
                    </div>
                    {result.type !== 'one-real' && (
                        <>
                            <div className="w-1/2 h-px bg-white/10 mx-auto"></div>
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-slate-600 uppercase tracking-widest mb-1">Root 2</span>
                                <div className={`text-6xl font-black ${result.type === 'complex' ? 'text-indigo-400' : 'text-emerald-400'} break-all`}>
                                    {result.x2}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] border-2 border-slate-100 shadow-sm">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest block mb-6">Algebraic Process</span>
                <div className="space-y-4">
                    {result.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-4 items-start">
                            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-[10px] font-black text-slate-400">
                                {idx + 1}
                            </div>
                            <p className="text-sm font-medium text-slate-600 font-mono italic">{step}</p>
                        </div>
                    ))}
                    <div className="mt-8 pt-6 border-t border-slate-100 group">
                        <div className="flex items-center gap-2 mb-2">
                            <Sigma size={16} className="text-slate-400" />
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Discriminant Factor</span>
                        </div>
                        <div className={`text-4xl font-black ${result.discriminant < 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                            {result.discriminant}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}

      <div className="mt-12 p-8 bg-blue-50 rounded-3xl border border-blue-100 flex gap-4 items-start">
        <Info className="text-blue-500 shrink-0 mt-1" />
        <div className="text-sm text-blue-900/70 leading-relaxed italic">
            <strong>The Quadratic Formula:</strong> used to find the solutions (roots) of any quadratic equation. The discriminant (b²-4ac) tells you if the roots are real or complex. If it's negative, we use the imaginary unit <em>i</em>.
        </div>
      </div>
    </div>
  );
}
