import { useState } from 'react';
import { Info, Calculator, MoveHorizontal, Hash } from 'lucide-react';

type EqMode = 'inequality' | 'abs-value';

export default function AdvancedEquationSolvers({ initialMode = 'inequality' }: { initialMode?: EqMode }) {
  const [mode, setMode] = useState<EqMode>(initialMode);
  
  // ax + b > c
  const [a, setA] = useState('2');
  const [op, setOp] = useState('>');
  const [b, setB] = useState('4');
  const [c, setC] = useState('10');
  
  // |ax + b| = c
  const [absA, setAbsA] = useState('1');
  const [absB, setAbsB] = useState('-3');
  const [absC, setAbsC] = useState('5');

  const [result, setResult] = useState<string | null>(null);

  const solveInequality = () => {
    const va = parseFloat(a);
    const vb = parseFloat(b);
    const vc = parseFloat(c);

    if (isNaN(va) || isNaN(vb) || isNaN(vc)) return;
    if (va === 0) {
        if (op === '>' && vb > vc) setResult("Always True (All real numbers)");
        else if (op === '<' && vb < vc) setResult("Always True (All real numbers)");
        else setResult("No Solution");
        return;
    }

    // ax > c - b
    let val = (vc - vb) / va;
    let effectiveOp = op;
    
    // If dividing by negative, flip operator
    if (va < 0) {
        if (op === '>') effectiveOp = '<';
        else if (op === '<') effectiveOp = '>';
        else if (op === '>=') effectiveOp = '<=';
        else if (op === '<=') effectiveOp = '>=';
    }

    setResult(`x ${effectiveOp} ${val.toFixed(2).replace(/\.?0+$/, '')}`);
  };

  const solveAbsValue = () => {
    const va = parseFloat(absA);
    const vb = parseFloat(absB);
    const vc = parseFloat(absC);

    if (isNaN(va) || isNaN(vb) || isNaN(vc)) return;
    if (vc < 0) {
        setResult("No Solution (Absolute value cannot be negative)");
        return;
    }

    // ax + b = c  => ax = c - b => x = (c-b)/a
    // ax + b = -c => ax = -c - b => x = (-c-b)/a
    const x1 = (vc - vb) / va;
    const x2 = (-vc - vb) / va;

    if (x1 === x2) setResult(`x = ${x1.toFixed(2).replace(/\.?0+$/, '')}`);
    else setResult(`x = ${x1.toFixed(2).replace(/\.?0+$/, '')} or x = ${x2.toFixed(2).replace(/\.?0+$/, '')}`);
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
              { id: 'inequality', label: 'Linear Inequality', icon: MoveHorizontal },
              { id: 'abs-value', label: 'Absolute Value Eq', icon: Hash }
          ].map((m) => (
              <button 
                key={m.id}
                onClick={() => { setMode(m.id as EqMode); setResult(null); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs transition-all uppercase tracking-widest ${mode === m.id ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-400 border border-slate-100'}`}
              >
                  <m.icon size={14} />
                  {m.label}
              </button>
          ))}
      </div>

      <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 mb-10 text-center">
          {mode === 'inequality' ? (
              <div className="flex flex-wrap items-center justify-center gap-4 text-2xl font-black">
                  <input type="number" value={a} onChange={e => setA(e.target.value)} className="w-20 h-16 rounded-2xl text-center border bg-white" />
                  <span className="text-slate-300">x</span>
                  <span className="text-slate-300">+</span>
                  <input type="number" value={b} onChange={e => setB(e.target.value)} className="w-20 h-16 rounded-2xl text-center border bg-white" />
                  <select value={op} onChange={e => setOp(e.target.value)} className="w-20 h-16 rounded-2xl text-center border bg-white appearance-none cursor-pointer">
                      <option value=">">{'>'}</option>
                      <option value="<">{'<'}</option>
                      <option value=">=">{'≥'}</option>
                      <option value="<=">{'≤'}</option>
                  </select>
                  <input type="number" value={c} onChange={e => setC(e.target.value)} className="w-20 h-16 rounded-2xl text-center border bg-white" />
                  <button onClick={solveInequality} className="btn-primary w-16 h-16 rounded-2xl flex items-center justify-center"><Calculator size={24} /></button>
              </div>
          ) : (
              <div className="flex flex-wrap items-center justify-center gap-4 text-2xl font-black">
                  <span className="text-slate-300 font-serif">|</span>
                  <input type="number" value={absA} onChange={e => setAbsA(e.target.value)} className="w-20 h-16 rounded-2xl text-center border bg-white" />
                  <span className="text-slate-300">x</span>
                  <span className="text-slate-300">+</span>
                  <input type="number" value={absB} onChange={e => setAbsB(e.target.value)} className="w-20 h-16 rounded-2xl text-center border bg-white" />
                  <span className="text-slate-300 font-serif">|</span>
                  <span className="text-slate-300">=</span>
                  <input type="number" value={absC} onChange={e => setAbsC(e.target.value)} className="w-20 h-16 rounded-2xl text-center border bg-white" />
                  <button onClick={solveAbsValue} className="btn-primary w-16 h-16 rounded-2xl flex items-center justify-center"><Calculator size={24} /></button>
              </div>
          )}
      </div>

      {result && (
          <div className="bg-slate-900 p-12 rounded-[4rem] text-center border-t-8 border-indigo-500 shadow-2xl animate-in slide-in-from-top-4 duration-300">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">Solution</span>
              <div className="text-5xl md:text-7xl font-black text-indigo-400 font-mono tracking-tighter">
                  {result}
              </div>
          </div>
      )}

      <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-200 flex gap-4 items-start">
        <Info className="text-slate-400 shrink-0 mt-1" />
        <p className="text-sm text-slate-500 leading-relaxed italic">
            <strong>Solver Tip:</strong> Inequalities represent a range of possible values rather than a single point. Remember that multiplying or dividing an inequality by a negative number <strong>flips the direction</strong> of the inequality sign.
        </p>
      </div>
    </div>
  );
}
