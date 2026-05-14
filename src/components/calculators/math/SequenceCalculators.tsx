import { useState } from 'react';
import { Info, Calculator, TrendingUp, RefreshCw } from 'lucide-react';

type SeqMode = 'arithmetic' | 'geometric';

export default function SequenceCalculators({ initialMode = 'arithmetic' }: { initialMode?: SeqMode }) {
  const [mode, setMode] = useState<SeqMode>(initialMode);
  
  // Arithmetic: a (first term), d (diff), n (term number)
  const [ap, setAp] = useState({ a: '1', d: '2', n: '10' });
  
  // Geometric: a (first term), r (ratio), n (term number)
  const [gp, setGp] = useState({ a: '1', r: '2', n: '5' });

  const [result, setResult] = useState<any>(null);

  const calculateAP = () => {
    const a = parseFloat(ap.a);
    const d = parseFloat(ap.d);
    const n = Math.floor(parseFloat(ap.n));

    if (isNaN(a) || isNaN(d) || isNaN(n) || n <= 0) return;

    const termN = a + (n - 1) * d;
    const sumN = (n / 2) * (2 * a + (n - 1) * d);
    
    const seq = [a, a+d, a+2*d, a+3*d, a+4*d].map(v => v.toFixed(4).replace(/\.?0+$/, ''));
    setResult({ termN, sumN, sequence: seq });
  };

  const calculateGP = () => {
    const a = parseFloat(gp.a);
    const r = parseFloat(gp.r);
    const n = Math.floor(parseFloat(gp.n));

    if (isNaN(a) || isNaN(r) || isNaN(n) || n <= 0) return;

    const termN = a * Math.pow(r, n - 1);
    let sumN;
    if (r === 1) sumN = a * n;
    else sumN = (a * (1 - Math.pow(r, n))) / (1 - r);

    const infSum = (Math.abs(r) < 1) ? a / (1 - r) : null;
    
    setResult({ termN, sumN, infSum, sequence: [a, a*r, a*r*r, a*r*r*r, a*r*r*r*r].map(v => v.toFixed(2).replace(/\.?0+$/, '')) });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
              { id: 'arithmetic', label: 'Arithmetic Progression (AP)', icon: TrendingUp },
              { id: 'geometric', label: 'Geometric Progression (GP)', icon: RefreshCw }
          ].map((m) => (
              <button 
                key={m.id}
                onClick={() => { setMode(m.id as SeqMode); setResult(null); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all ${mode === m.id ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-400 border border-slate-100'}`}
              >
                  <m.icon size={14} />
                  {m.label}
              </button>
          ))}
      </div>

      <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 mb-10">
          {mode === 'arithmetic' ? (
              <div className="flex flex-wrap items-center justify-center gap-6">
                  <div className="flex flex-col items-center">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-2">First Term (a)</label>
                      <input type="number" value={ap.a} onChange={e => setAp({...ap, a: e.target.value})} className="w-24 h-16 rounded-2xl text-center border text-xl font-bold bg-white" />
                  </div>
                  <div className="flex flex-col items-center">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-2">Common Diff (d)</label>
                      <input type="number" value={ap.d} onChange={e => setAp({...ap, d: e.target.value})} className="w-24 h-16 rounded-2xl text-center border text-xl font-bold bg-white" />
                  </div>
                  <div className="flex flex-col items-center">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-2">Term Number (n)</label>
                      <input type="number" value={ap.n} onChange={e => setAp({...ap, n: e.target.value})} className="w-24 h-16 rounded-2xl text-center border text-xl font-bold bg-white" />
                  </div>
                  <button onClick={calculateAP} className="btn-primary w-16 h-16 rounded-2xl flex items-center justify-center mt-6"><Calculator size={24} /></button>
              </div>
          ) : (
              <div className="flex flex-wrap items-center justify-center gap-6">
                  <div className="flex flex-col items-center">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-2">First Term (a)</label>
                      <input type="number" value={gp.a} onChange={e => setGp({...gp, a: e.target.value})} className="w-24 h-16 rounded-2xl text-center border text-xl font-bold bg-white" />
                  </div>
                  <div className="flex flex-col items-center">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-2">Common Ratio (r)</label>
                      <input type="number" value={gp.r} onChange={e => setGp({...gp, r: e.target.value})} className="w-24 h-16 rounded-2xl text-center border text-xl font-bold bg-white" />
                  </div>
                  <div className="flex flex-col items-center">
                      <label className="text-[10px] font-black text-slate-400 uppercase mb-2">Term Number (n)</label>
                      <input type="number" value={gp.n} onChange={e => setGp({...gp, n: e.target.value})} className="w-24 h-16 rounded-2xl text-center border text-xl font-bold bg-white" />
                  </div>
                  <button onClick={calculateGP} className="btn-primary w-16 h-16 rounded-2xl flex items-center justify-center mt-6"><Calculator size={24} /></button>
              </div>
          )}
      </div>

      {result && (
          <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-slate-900 p-10 rounded-[3rem] text-center border-t-8 border-indigo-500">
                      <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">n-th Term (aₙ)</span>
                      <div className="text-6xl font-black text-indigo-400 font-mono tracking-tighter break-all">
                        {result.termN.toFixed(4).replace(/\.?0+$/, '')}
                      </div>
                  </div>
                  <div className="bg-slate-900 p-10 rounded-[3rem] text-center border-t-8 border-emerald-500">
                      <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-4">Sum of n Terms (Sₙ)</span>
                      <div className="text-6xl font-black text-emerald-400 font-mono tracking-tighter break-all">
                        {result.sumN.toFixed(4).replace(/\.?0+$/, '')}
                      </div>
                  </div>
              </div>

              {mode === 'geometric' && result.infSum !== null && (
                  <div className="bg-amber-500/10 p-6 rounded-3xl border border-amber-500/20 text-center">
                      <span className="text-amber-600/60 text-[10px] font-black uppercase tracking-widest block mb-2">Sum to Infinity (S∞)</span>
                      <div className="text-4xl font-black text-amber-500">{result.infSum.toFixed(4).replace(/\.?0+$/, '')}</div>
                  </div>
              )}

              <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 overflow-x-auto">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4 text-center">First 5 Terms</span>
                  <div className="flex justify-center gap-4">
                      {result.sequence.map((s: string, idx: number) => (
                          <div key={idx} className="flex flex-col items-center justify-center w-20 h-20 bg-white border border-slate-200 rounded-2xl shadow-sm">
                              <span className="text-[10px] font-bold text-slate-300">n={idx+1}</span>
                              <div className="text-lg font-black text-slate-700">{s}</div>
                          </div>
                      ))}
                      <div className="flex items-center text-slate-300 font-black text-2xl px-4">...</div>
                  </div>
              </div>
          </div>
      )}

      <div className="mt-12 p-8 bg-blue-50 rounded-3xl border border-blue-100 flex gap-4 items-start">
        <Info className="text-blue-500 shrink-0 mt-1" />
        <div className="text-sm text-blue-900/70 leading-relaxed italic">
            <strong>Sequence Info:</strong> Arithmetic progressions change by adding a constant, while geometric progressions change by multiplying by a constant ratio.
        </div>
      </div>
    </div>
  );
}
