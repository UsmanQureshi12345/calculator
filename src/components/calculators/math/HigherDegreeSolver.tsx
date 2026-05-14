import { useState } from 'react';
import { Info, Calculator, Sigma, Divide, Hash } from 'lucide-react';

type DegreeMode = 'cubic' | 'complete-square' | 'synthetic-div';

export default function HigherDegreeSolver({ initialMode = 'cubic' }: { initialMode?: DegreeMode }) {
  const [mode, setMode] = useState<DegreeMode>(initialMode);
  
  // Coefficients for Cubic ax^3 + bx^2 + cx + d = 0
  const [coeffs, setCoeffs] = useState({ a: '1', b: '-6', c: '11', d: '-6' });
  
  // For Completing the Square ax^2 + bx + c
  const [quad, setQuad] = useState({ a: '1', b: '4', c: '1' });
  
  // For Synthetic Division (P(x) / (x-k))
  const [poly, setPoly] = useState('1,-4,4'); // x^2 - 4x + 4
  const [divisor, setDivisor] = useState('2'); // k (for x-2)

  const [result, setResult] = useState<any>(null);

  const solveCubic = () => {
    const a = parseFloat(coeffs.a);
    const b = parseFloat(coeffs.b);
    const c = parseFloat(coeffs.c);
    const d = parseFloat(coeffs.d);

    if (isNaN(a) || isNaN(b) || isNaN(c) || isNaN(d)) return;
    if (a === 0) {
        setResult("Coefficient 'a' cannot be zero. This is a quadratic equation.");
        return;
    }

    // Normalized: x^3 + Ax^2 + Bx + C = 0
    const A = b / a;
    const B = c / a;
    const C = d / a;

    // Substitution x = y - A/3 -> y^3 + py + q = 0
    const p = B - (A * A) / 3;
    const q = (2 * A * A * A) / 27 - (A * B) / 3 + C;

    const discriminant = (q * q) / 4 + (p * p * p) / 27;
    
    let roots = [];
    if (discriminant > 0) {
        const u = Math.cbrt(-q / 2 + Math.sqrt(discriminant));
        const v = Math.cbrt(-q / 2 - Math.sqrt(discriminant));
        roots.push((u + v - A / 3).toFixed(4).replace(/\.?0+$/, ''));
        // Complex roots... for simplicity show the real one for now or full complex
        const realPart = (-(u + v) / 2 - A / 3).toFixed(4).replace(/\.?0+$/, '');
        const imagPart = ((Math.sqrt(3) / 2) * (u - v)).toFixed(4).replace(/\.?0+$/, '');
        roots.push(`${realPart} + ${imagPart}i`);
        roots.push(`${realPart} - ${imagPart}i`);
    } else if (discriminant === 0) {
        const u = Math.cbrt(-q / 2);
        roots.push((2 * u - A / 3).toFixed(4).replace(/\.?0+$/, ''));
        roots.push((-u - A / 3).toFixed(4).replace(/\.?0+$/, ''));
        roots.push((-u - A / 3).toFixed(4).replace(/\.?0+$/, ''));
    } else {
        const r = Math.sqrt(-(p * p * p) / 27);
        const phi = Math.acos(-q / (2 * r));
        const r2 = 2 * Math.cbrt(r);
        roots.push((r2 * Math.cos(phi / 3) - A / 3).toFixed(4).replace(/\.?0+$/, ''));
        roots.push((r2 * Math.cos((phi + 2 * Math.PI) / 3) - A / 3).toFixed(4).replace(/\.?0+$/, ''));
        roots.push((r2 * Math.cos((phi + 4 * Math.PI) / 3) - A / 3).toFixed(4).replace(/\.?0+$/, ''));
    }
    setResult({ roots, disc: discriminant });
  };

  const completeSquare = () => {
    const a = parseFloat(quad.a);
    const b = parseFloat(quad.b);
    const c = parseFloat(quad.c);
    if (isNaN(a) || isNaN(b) || isNaN(c)) return;

    // y = a(x + b/2a)^2 + (c - b^2/4a)
    const h = b / (2 * a);
    const k = c - (b * b) / (4 * a);
    const hStr = h >= 0 ? `+ ${h.toFixed(4).replace(/\.?0+$/, '')}` : `- ${Math.abs(h).toFixed(4).replace(/\.?0+$/, '')}`;
    const kStr = k >= 0 ? `+ ${k.toFixed(4).replace(/\.?0+$/, '')}` : `- ${Math.abs(k).toFixed(4).replace(/\.?0+$/, '')}`;
    
    setResult({
        expression: `${a}(x ${hStr})² ${kStr}`,
        steps: [
            `Factor out a: ${a}(x² + ${b/a}x) + ${c}`,
            `Half of the coefficient of x: (${b/a}) / 2 = ${b/(2*a)}`,
            `Square it: (${b/(2*a)})² = ${(b/(2*a))**2}`,
            `Vertex form: ${a}(x ${hStr})² ${kStr}`
        ]
    });
  };

  const syntheticDiv = () => {
    const cList = poly.split(',').map(s => parseFloat(s.trim()));
    const k = parseFloat(divisor);
    if (cList.some(isNaN) || isNaN(k)) return;

    const res = [cList[0]];
    for (let i = 1; i < cList.length; i++) {
        res.push((res[i - 1] * k) + cList[i]);
    }
    
    const remainder = res.pop();
    const quotient = res;
    setResult({ quotient, remainder });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
              { id: 'cubic', label: 'Cubic Solver', icon: Hash },
              { id: 'complete-square', label: 'Complete Square', icon: Sigma },
              { id: 'synthetic-div', label: 'Synthetic Division', icon: Divide }
          ].map((m) => (
              <button 
                key={m.id}
                onClick={() => { setMode(m.id as DegreeMode); setResult(null); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs transition-all tracking-wider ${mode === m.id ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-400 border border-slate-100'}`}
              >
                  <m.icon size={14} />
                  {m.label}
              </button>
          ))}
      </div>

      <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 mb-10">
          {mode === 'cubic' && (
              <div className="flex flex-wrap items-center justify-center gap-4">
                  {['a','b','c','d'].map(key => (
                      <div key={key} className="flex flex-col items-center">
                          <label className="text-[10px] font-black text-slate-400 uppercase">{key}</label>
                          <input 
                            type="number" 
                            value={(coeffs as any)[key]} 
                            onChange={(e) => setCoeffs({...coeffs, [key]: e.target.value})}
                            className="w-20 h-16 bg-white border border-slate-200 rounded-2xl text-center text-xl font-bold outline-none focus:ring-4 focus:ring-blue-500/10"
                          />
                      </div>
                  ))}
                  <button onClick={solveCubic} className="btn-primary w-16 h-16 rounded-2xl flex items-center justify-center"><Calculator size={24} /></button>
              </div>
          )}

          {mode === 'complete-square' && (
              <div className="flex flex-wrap items-center justify-center gap-4">
                  {['a','b','c'].map(key => (
                      <div key={key} className="flex flex-col items-center">
                          <label className="text-[10px] font-black text-slate-400 uppercase">{key}</label>
                          <input 
                            type="number" 
                            value={(quad as any)[key]} 
                            onChange={(e) => setQuad({...quad, [key]: e.target.value})}
                            className="w-20 h-16 bg-white border border-slate-200 rounded-2xl text-center text-xl font-bold outline-none focus:ring-4 focus:ring-blue-500/10"
                          />
                      </div>
                  ))}
                  <button onClick={completeSquare} className="btn-primary w-16 h-16 rounded-2xl flex items-center justify-center"><Sigma size={24} /></button>
              </div>
          )}

          {mode === 'synthetic-div' && (
              <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
                  <div className="flex flex-col gap-1 flex-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Polynomial Coeffs (e.g. 1,-4,4)</label>
                      <input 
                        type="text" 
                        value={poly} 
                        onChange={(e) => setPoly(e.target.value)}
                        className="w-full h-16 bg-white border border-slate-200 rounded-2xl px-6 text-xl font-bold outline-none focus:ring-4 focus:ring-blue-500/10"
                        placeholder="a, b, c, ..."
                      />
                  </div>
                  <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Divisor (k for x-k)</label>
                      <input 
                        type="number" 
                        value={divisor} 
                        onChange={(e) => setDivisor(e.target.value)}
                        className="w-24 h-16 bg-white border border-slate-200 rounded-2xl text-center text-xl font-bold outline-none focus:ring-4 focus:ring-blue-500/10"
                      />
                  </div>
                  <button onClick={syntheticDiv} className="btn-primary w-16 h-16 rounded-2xl flex items-center justify-center mt-4 md:mt-0"><Divide size={24} /></button>
              </div>
          )}
      </div>

      {result && (
          <div className="bg-slate-900 p-12 rounded-[4rem] border-t-8 border-indigo-500 shadow-2xl animate-in fade-in duration-500">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-8 text-center">Calculated Solution</span>
              {mode === 'cubic' && (
                  <div className="flex flex-col gap-6 text-center">
                      {result.roots.map((r: string, i: number) => (
                          <div key={i} className="flex flex-col items-center">
                              <span className="text-[10px] font-black text-slate-600 mb-1">X{i+1}</span>
                              <div className="text-5xl font-black text-indigo-400 break-all">{r}</div>
                          </div>
                      ))}
                  </div>
              )}
              {mode === 'complete-square' && (
                  <div className="text-center space-y-8">
                      <div className="text-4xl md:text-6xl font-black text-indigo-400 break-words font-mono">
                          {result.expression}
                      </div>
                      <div className="max-w-md mx-auto space-y-3">
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Step-by-Step</span>
                          {result.steps.map((step: string, i: number) => (
                              <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/10 text-slate-300 text-sm font-mono text-left">
                                  <span className="text-indigo-500 mr-2">{i+1}.</span>
                                  {step}
                              </div>
                          ))}
                      </div>
                  </div>
              )}
              {mode === 'synthetic-div' && (
                  <div className="text-center">
                      <div className="mb-8">
                          <span className="text-[10px] font-black text-slate-500 uppercase block mb-2">Quotient Coefficients</span>
                          <div className="text-4xl md:text-6xl font-black text-indigo-400 flex flex-wrap justify-center gap-4">
                              {result.quotient.map((q: number, idx: number) => <div key={idx}>{q}</div>)}
                          </div>
                      </div>
                      <div>
                          <span className="text-[10px] font-black text-slate-500 uppercase block mb-2">Remainder</span>
                          <div className="text-6xl font-black text-rose-500">{result.remainder}</div>
                      </div>
                  </div>
              )}
          </div>
      )}

      <div className="mt-12 p-8 bg-blue-50 rounded-3xl border border-blue-100 flex gap-4 items-start">
        <Info className="text-blue-500 shrink-0 mt-1" />
        <div className="text-sm text-blue-900/70 leading-relaxed italic">
            <strong>Equation Insight:</strong> {
                mode === 'cubic' ? "Cubic equations can have 1-3 real roots. We use Cardano's method to find all solutions including complex numbers." :
                mode === 'complete-square' ? "Completing the square converts a quadratic into vertex form, which is useful for finding maximums/minimums or solving via roots." :
                "Synthetic division is a shorthand method for dividing polynomials when the divisor is a first-degree linear factor."
            }
        </div>
      </div>
    </div>
  );
}
