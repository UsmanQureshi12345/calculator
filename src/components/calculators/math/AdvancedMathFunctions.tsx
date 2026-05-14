import { useState } from 'react';
import { Info, Calculator, Percent, Hash, Brain, Zap } from 'lucide-react';

type MathFuncMode = 'power' | 'radical' | 'log-base' | 'binomial';

export default function AdvancedMathFunctions({ initialMode = 'power' }: { initialMode?: MathFuncMode }) {
  const [mode, setMode] = useState<MathFuncMode>(initialMode);
  
  // Power
  const [base, setBase] = useState('2');
  const [exp, setExp] = useState('8');
  
  // Radical
  const [radInput, setRadInput] = useState('72');
  const [rootIndex, setRootIndex] = useState('2');
  
  // Log Base Change
  const [logVal, setLogVal] = useState('100');
  const [origBase, setOrigBase] = useState('10');
  const [targetBase, setTargetBase] = useState('e');

  // Binomial Expansion (x + y)^n
  const [n, setN] = useState('3');

  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    if (mode === 'power') {
      const b = parseFloat(base);
      const e = parseFloat(exp);
      setResult(Math.pow(b, e).toString());
    } else if (mode === 'radical') {
      const x = parseInt(radInput);
      const index = parseInt(rootIndex);
      if (isNaN(x) || x < 0 || isNaN(index) || index < 1) return;
      
      const res = simplifyRadical(x, index);
      setResult(res);
    } else if (mode === 'log-base') {
      const v = parseFloat(logVal);
      const b1 = origBase === 'e' ? Math.E : parseFloat(origBase);
      const b2 = targetBase === 'e' ? Math.E : parseFloat(targetBase);
      const log1 = Math.log(v) / Math.log(b1);
      const log2 = Math.log(v) / Math.log(b2);
      setResult({ log1, log2 });
    } else if (mode === 'binomial') {
        const vn = parseInt(n);
        if (isNaN(vn) || vn < 0 || vn > 20) {
            setResult("Please enter n between 0 and 20");
            return;
        }
        setResult(binomialExpansion(vn));
    }
  };

  const simplifyRadical = (n: number, index: number) => {
    let out = 1;
    let inside = n;
    for (let i = 2; i <= Math.pow(n, 1/index); i++) {
        const p = Math.pow(i, index);
        while (inside % p === 0) {
            out *= i;
            inside /= p;
        }
    }
    if (out === 1) return `√${inside}`;
    if (inside === 1) return `${out}`;
    return `${out}√${inside}`;
  };

  const binomialExpansion = (n: number) => {
    const terms = [];
    for (let k = 0; k <= n; k++) {
        const coeff = nCr(n, k);
        const xPow = n - k;
        const yPow = k;
        let term = "";
        if (coeff !== 1 || n === 0) term += coeff;
        if (xPow > 0) term += `x${xPow > 1 ? `^${xPow}` : ""}`;
        if (yPow > 0) term += `y${yPow > 1 ? `^${yPow}` : ""}`;
        terms.push(term);
    }
    return terms.join(" + ");
  };

  const nCr = (n: number, r: number): number => {
    if (r < 0 || r > n) return 0;
    if (r === 0 || r === n) return 1;
    if (r > n / 2) r = n - r;
    let res = 1;
    for (let i = 1; i <= r; i++) {
        res = res * (n - i + 1) / i;
    }
    return Math.round(res);
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
              { id: 'power', label: 'Power/Exponent', icon: Zap },
              { id: 'radical', label: 'Radical Simplifier', icon: Hash },
              { id: 'log-base', label: 'Log Base Change', icon: Brain },
              { id: 'binomial', label: 'Binomial Expansion', icon: Percent }
          ].map((m) => (
              <button 
                key={m.id}
                onClick={() => { setMode(m.id as MathFuncMode); setResult(null); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all ${mode === m.id ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-400 border border-slate-100'}`}
              >
                  <m.icon size={14} />
                  {m.label}
              </button>
          ))}
      </div>

      <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 mb-10 text-center">
          {mode === 'power' && (
              <div className="flex flex-wrap items-center justify-center gap-4 text-3xl font-black">
                  <input type="number" value={base} onChange={e => setBase(e.target.value)} className="w-24 h-20 text-center rounded-3xl border bg-white" />
                  <span className="text-slate-300">^</span>
                  <input type="number" value={exp} onChange={e => setExp(e.target.value)} className="w-24 h-20 text-center rounded-3xl border bg-white" />
                  <button onClick={calculate} className="btn-primary w-20 h-20 rounded-full flex items-center justify-center"><Calculator size={32} /></button>
              </div>
          )}
          {mode === 'radical' && (
              <div className="flex flex-wrap items-center justify-center gap-4 text-3xl font-black">
                  <div className="flex flex-col gap-1 items-center">
                      <label className="text-[10px] text-slate-400">Root Index</label>
                      <input type="number" value={rootIndex} onChange={e => setRootIndex(e.target.value)} className="w-16 h-12 text-center rounded-xl border bg-white text-lg" />
                  </div>
                  <span className="text-slate-300">√</span>
                  <input type="number" value={radInput} onChange={e => setRadInput(e.target.value)} className="w-32 h-20 text-center rounded-3xl border bg-white" />
                  <button onClick={calculate} className="btn-primary w-20 h-20 rounded-full flex items-center justify-center"><Calculator size={32} /></button>
              </div>
          )}
          {mode === 'log-base' && (
              <div className="flex flex-col gap-6 items-center">
                  <div className="flex flex-wrap items-center justify-center gap-4 text-2xl font-black">
                      <span className="text-slate-300">log</span>
                      <div className="flex flex-col items-center">
                        <label className="text-[10px] text-slate-400">Base</label>
                        <input type="text" value={origBase} onChange={e => setOrigBase(e.target.value)} className="w-16 h-12 text-center rounded-xl border bg-white text-lg" />
                      </div>
                      <span className="text-slate-300">(</span>
                      <input type="number" value={logVal} onChange={e => setLogVal(e.target.value)} className="w-32 h-20 text-center rounded-3xl border bg-white" />
                      <span className="text-slate-300">)</span>
                  </div>
                  <div className="flex items-center gap-4">
                      <span className="text-slate-400 font-bold">In target base:</span>
                      <select value={targetBase} onChange={e => setTargetBase(e.target.value)} className="h-12 w-24 rounded-xl border bg-white font-black text-center">
                          <option value="10">10</option>
                          <option value="e">e</option>
                          <option value="2">2</option>
                      </select>
                      <button onClick={calculate} className="btn-primary w-12 h-12 rounded-xl flex items-center justify-center"><Calculator size={18} /></button>
                  </div>
              </div>
          )}
          {mode === 'binomial' && (
              <div className="flex flex-wrap items-center justify-center gap-6 text-3xl font-black">
                  <span className="text-slate-300">(x + y)</span>
                  <div className="flex flex-col items-center">
                        <label className="text-[10px] text-slate-400">Power (n)</label>
                        <input type="number" value={n} onChange={e => setN(e.target.value)} className="w-24 h-20 text-center rounded-3xl border bg-white" />
                  </div>
                  <button onClick={calculate} className="btn-primary w-20 h-20 rounded-full flex items-center justify-center"><Calculator size={32} /></button>
              </div>
          )}
      </div>

      {result && (
          <div className="bg-slate-900 p-12 rounded-[4rem] text-center border-t-8 border-indigo-500 shadow-2xl">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">Result</span>
              {typeof result === 'string' ? (
                  <div className="text-4xl md:text-6xl font-black text-indigo-400 break-words font-mono uppercase">
                      {result}
                  </div>
              ) : (
                  <div className="flex flex-col gap-4">
                      <div className="text-slate-400 font-mono italic">
                          log_{origBase}({logVal}) ≈ {result.log1.toFixed(6)}
                      </div>
                      <div className="text-5xl font-black text-indigo-400 break-all">
                          ≈ {result.log2.toFixed(6)}
                      </div>
                      <div className="text-xs text-slate-600 font-black uppercase tracking-widest pt-4 mt-4 border-t border-white/5">
                          In base {targetBase}
                      </div>
                  </div>
              )}
          </div>
      )}

      <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-200 flex gap-4 items-start">
        <Info className="text-slate-400 shrink-0 mt-1" />
        <p className="text-sm text-slate-500 leading-relaxed italic">
            <strong>Math Note:</strong> {
                mode === 'power' ? "Exponentiation indicates repeated multiplication of the base." :
                mode === 'radical' ? "Simplifying radicals involves finding the largest nth power that divides the radicand." :
                mode === 'log-base' ? "The Change of Base formula allows logs in any base to be computed using standard functions (ln or log10)." :
                "Binomial expansion represents the expansion of powers of a sum of two variables."
            }
        </p>
      </div>
    </div>
  );
}
