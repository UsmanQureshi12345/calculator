import { useState } from 'react';
import { Info, Calculator, Percent } from 'lucide-react';

export default function PolynomialFactorizer() {
  const [a, setA] = useState('1');
  const [b, setB] = useState('-5');
  const [c, setC] = useState('6');
  
  const [result, setResult] = useState<string | null>(null);

  const calculate = () => {
    const va = parseFloat(a);
    const vb = parseFloat(b);
    const vc = parseFloat(c);

    if (isNaN(va) || isNaN(vb) || isNaN(vc)) return;

    // a(x-x1)(x-x2)
    const disc = vb * vb - 4 * va * vc;
    if (disc < 0) {
        setResult("Cannot be factorized over real numbers easily.");
        return;
    }

    const x1 = (-vb + Math.sqrt(disc)) / (2 * va);
    const x2 = (-vb - Math.sqrt(disc)) / (2 * va);

    const formatFactor = (root: number) => {
        if (root === 0) return "x";
        const val = -root;
        return `(x ${val >= 0 ? '+' : '-'} ${Math.abs(val).toFixed(2).replace(/\.?0+$/, '')})`;
    };

    let res = "";
    if (va !== 1) res += va.toString();
    res += formatFactor(x1);
    if (x1 !== x2) res += formatFactor(x2);
    else res += "²";

    setResult(res);
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 mb-10 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4 text-3xl font-black">
              <input type="number" value={a} onChange={e => setA(e.target.value)} className="w-20 h-20 text-center rounded-3xl border bg-white" />
              <span className="text-slate-300">x² +</span>
              <input type="number" value={b} onChange={e => setB(e.target.value)} className="w-20 h-20 text-center rounded-3xl border bg-white" />
              <span className="text-slate-300">x +</span>
              <input type="number" value={c} onChange={e => setC(e.target.value)} className="w-20 h-20 text-center rounded-3xl border bg-white" />
              <button onClick={calculate} className="btn-primary w-20 h-20 rounded-full flex items-center justify-center"><Calculator size={32} /></button>
          </div>
      </div>

      {result && (
          <div className="bg-slate-900 p-12 rounded-[4rem] text-center border-t-8 border-indigo-500 shadow-2xl">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">Factorized Form</span>
              <div className="text-4xl md:text-6xl font-black text-indigo-400 font-mono italic">
                  {result}
              </div>
          </div>
      )}

      <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-200 flex gap-4 items-start">
        <Info className="text-slate-400 shrink-0 mt-1" />
        <p className="text-sm text-slate-500 leading-relaxed italic">
            <strong>Factorization:</strong> This tool breaks down a quadratic polynomial into its constituent factors based on its real roots.
        </p>
      </div>
    </div>
  );
}
