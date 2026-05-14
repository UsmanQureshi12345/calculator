import { useState } from 'react';
import { Info, Calculator, Grid3X3, ArrowRight } from 'lucide-react';

type MatrixMode = 'determinant' | 'inverse' | 'multiply';

export default function MatrixCalculators({ initialMode = 'determinant' }: { initialMode?: MatrixMode }) {
  const [mode, setMode] = useState<MatrixMode>(initialMode);
  const [size, setSize] = useState<2 | 3>(2);
  
  // Matrix A
  const [a, setA] = useState<string[][]>(Array(3).fill(0).map(() => Array(3).fill('0')));
  // Matrix B (for multiplication)
  const [b, setB] = useState<string[][]>(Array(3).fill(0).map(() => Array(3).fill('0')));
  
  const [result, setResult] = useState<any>(null);

  const updateA = (r: number, c: number, val: string) => {
    const newA = [...a];
    newA[r][c] = val;
    setA(newA);
  };

  const updateB = (r: number, c: number, val: string) => {
    const newB = [...b];
    newB[r][c] = val;
    setB(newB);
  };

  const calculate = () => {
    const mA = a.slice(0, size).map(row => row.slice(0, size).map(v => parseFloat(v) || 0));
    const mB = b.slice(0, size).map(row => row.slice(0, size).map(v => parseFloat(v) || 0));

    if (mode === 'determinant') {
      const d = determinant(mA);
      setResult(d.toString());
    } else if (mode === 'inverse') {
      const d = determinant(mA);
      if (d === 0) {
        setResult('Matrix is singular (no inverse).');
      } else {
        const inv = inverse(mA, d);
        setResult(inv);
      }
    } else if (mode === 'multiply') {
      const res = multiply(mA, mB);
      setResult(res);
    }
  };

  const determinant = (m: number[][]): number => {
    if (m.length === 2) {
      return m[0][0] * m[1][1] - m[0][1] * m[1][0];
    }
    // 3x3 rule of Sarrus or Expansion
    return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
           m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
           m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  };

  const inverse = (m: number[][], det: number): number[][] | string => {
    if (m.length === 2) {
      return [
        [m[1][1] / det, -m[0][1] / det],
        [-m[1][0] / det, m[0][0] / det]
      ];
    }
    // 3x3 Adjunct method
    const adj: number[][] = Array(3).fill(0).map(() => Array(3).fill(0));
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const sub = m.filter((_, r) => r !== i).map(row => row.filter((_, c) => c !== j));
        const sign = (i + j) % 2 === 0 ? 1 : -1;
        adj[j][i] = sign * (sub[0][0] * sub[1][1] - sub[0][1] * sub[1][0]); 
      }
    }
    return adj.map(row => row.map(v => v / det));
  };

  const multiply = (m1: number[][], m2: number[][]): number[][] => {
    const res = Array(size).fill(0).map(() => Array(size).fill(0));
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            for (let k = 0; k < size; k++) {
                res[i][j] += m1[i][k] * m2[k][j];
            }
        }
    }
    return res;
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-wrap justify-center gap-2 mb-8">
          {['determinant', 'inverse', 'multiply'].map((m) => (
              <button 
                key={m}
                onClick={() => { setMode(m as MatrixMode); setResult(null); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs transition-all uppercase tracking-widest ${mode === m ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-400 border border-slate-100'}`}
              >
                  {m === 'determinant' && <Calculator size={14} />}
                  {m === 'inverse' && <Grid3X3 size={14} />}
                  {m === 'multiply' && <ArrowRight size={14} />}
                  {m}
              </button>
          ))}
      </div>

      <div className="flex justify-center gap-4 mb-10">
          {[2, 3].map(s => (
              <button 
                key={s}
                onClick={() => { setSize(s as 2|3); setResult(null); }}
                className={`px-4 py-2 rounded-xl text-xs font-black border-2 transition-all ${size === s ? 'border-indigo-500 bg-indigo-50 text-indigo-600' : 'border-slate-100 text-slate-300'}`}
              >
                  {s}x{s}
              </button>
          ))}
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 mb-12">
          {/* Matrix A */}
          <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-200">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4 text-center">Matrix A</span>
              <div className={`grid gap-2 mb-4`} style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
                  {a.slice(0, size).map((row, r) => row.slice(0, size).map((val, c) => (
                      <input 
                        key={`a-${r}-${c}`}
                        type="number"
                        value={val}
                        onChange={(e) => updateA(r, c, e.target.value)}
                        className="w-16 h-16 bg-white border border-slate-200 rounded-xl text-center font-bold focus:ring-4 focus:ring-indigo-500/20 outline-none"
                      />
                  )))}
              </div>
          </div>

          {mode === 'multiply' && (
              <>
                <div className="text-4xl font-black text-slate-300">×</div>
                <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-200">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4 text-center">Matrix B</span>
                    <div className={`grid gap-2 mb-4`} style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
                        {b.slice(0, size).map((row, r) => row.slice(0, size).map((val, c) => (
                            <input 
                                key={`b-${r}-${c}`}
                                type="number"
                                value={val}
                                onChange={(e) => updateB(r, c, e.target.value)}
                                className="w-16 h-16 bg-white border border-slate-200 rounded-xl text-center font-bold focus:ring-4 focus:ring-indigo-500/20 outline-none"
                            />
                        )))}
                    </div>
                </div>
              </>
          )}

          <button 
            onClick={calculate} 
            className="btn-primary w-20 h-20 rounded-[1.5rem] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/20"
          >
              <Calculator size={32} />
          </button>
      </div>

      {result !== null && (
        <div className="bg-slate-900 p-12 rounded-[4rem] text-center border-t-8 border-indigo-500 shadow-2xl animate-in zoom-in duration-300">
            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-6">Matrix Result</span>
            {typeof result === 'string' ? (
                <div className="text-5xl font-black text-indigo-400 tracking-tighter">{result}</div>
            ) : (
                <div className="flex justify-center">
                    <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10">
                        <div className={`grid gap-4`} style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
                            {result.map((row: any, r: number) => row.map((val: number, c: number) => (
                                <div key={`res-${r}-${c}`} className="w-20 h-20 flex items-center justify-center text-indigo-300 font-mono text-xl font-bold bg-slate-800 rounded-2xl border border-indigo-500/20 shadow-inner">
                                    {val.toFixed(2).replace(/\.?0+$/, '')}
                                </div>
                            )))}
                        </div>
                    </div>
                </div>
            )}
        </div>
      )}

      <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-200 flex gap-4 items-start">
        <Info className="text-slate-400 shrink-0 mt-1" />
        <p className="text-sm text-slate-500 leading-relaxed italic">
            <strong>Matrix Operations:</strong> The <strong>Determinant</strong> is a scalar value that describes the "volume" scaling of the linear transformation. The <strong>Inverse</strong> is a matrix that, when multiplied by the original, yields the identity matrix. 
        </p>
      </div>
    </div>
  );
}
