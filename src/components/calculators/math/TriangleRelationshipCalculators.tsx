import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Triangle } from 'lucide-react';

type RelationshipMode = 'congruence' | 'similarity';

const TriangleRelationshipCalculators: React.FC = () => {
  const [mode, setMode] = useState<RelationshipMode>('congruence');
  const [method, setMethod] = useState('SSS');
  
  const [s1a, setS1a] = useState('');
  const [s1b, setS1b] = useState('');
  const [s1c, setS1c] = useState('');
  const [a1a, setA1a] = useState('');
  const [a1b, setA1b] = useState('');

  const [s2a, setS2a] = useState('');
  const [s2b, setS2b] = useState('');
  const [s2c, setS2c] = useState('');
  const [a2a, setA2a] = useState('');
  const [a2b, setA2b] = useState('');

  const [result, setResult] = useState<any>(null);

  const checkRelationship = () => {
    let res: any = { status: false, reason: '' };
    const fs1a = parseFloat(s1a); const fs1b = parseFloat(s1b); const fs1c = parseFloat(s1c);
    const fa1a = parseFloat(a1a); const fa1b = parseFloat(a1b);
    const fs2a = parseFloat(s2a); const fs2b = parseFloat(s2b); const fs2c = parseFloat(s2c);
    const fa2a = parseFloat(a2a); const fa2b = parseFloat(a2b);

    if (mode === 'congruence') {
      if (method === 'SSS' && fs1a && fs1b && fs1c && fs2a && fs2b && fs2c) {
        const t1 = [fs1a, fs1b, fs1c].sort((x, y) => x - y);
        const t2 = [fs2a, fs2b, fs2c].sort((x, y) => x - y);
        res.status = t1.every((v, i) => Math.abs(v - t2[i]) < 0.0001);
        res.reason = res.status ? 'SSS Criteria met.' : 'Sides do not match.';
      } else if (method === 'SAS' && fs1a && fs1b && fa1a && fs2a && fs2b && fa2a) {
        res.status = Math.abs(fs1a - fs2a) < 0.0001 && Math.abs(fs1b - fs2b) < 0.0001 && Math.abs(fa1a - fa2a) < 0.0001;
        res.reason = res.status ? 'SAS Criteria met.' : 'Sides or angle differ.';
      } else if (method === 'ASA' && fa1a && fa1b && fs1a && fa2a && fa2b && fs2a) {
        res.status = Math.abs(fa1a - fa2a) < 0.0001 && Math.abs(fa1b - fa2b) < 0.0001 && Math.abs(fs1a - fs2a) < 0.0001;
        res.reason = res.status ? 'ASA Criteria met.' : 'Angles or side differ.';
      }
    } else {
      if (fs1a && fs1b && fs1c && fs2a && fs2b && fs2c) {
        const t1 = [fs1a, fs1b, fs1c].sort((x, y) => x - y);
        const t2 = [fs2a, fs2b, fs2c].sort((x, y) => x - y);
        const ratios = t1.map((v, i) => v / t2[i]);
        res.status = ratios.every(v => Math.abs(v - ratios[0]) < 0.0001);
        res.ratio = ratios[0].toFixed(2);
        res.reason = res.status ? `Proportional with ratio ${res.ratio}.` : 'Not proportional.';
      }
    }
    setResult(res);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
        {['congruence', 'similarity'].map((m) => (
          <button key={m} onClick={() => { setMode(m as RelationshipMode); setResult(null); }} className={`flex-1 px-4 py-2 rounded-lg text-xs font-medium transition-all ${mode === m ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}>{m.toUpperCase()}</button>
        ))}
      </div>
      {mode === 'congruence' && (
         <div className="flex gap-2 justify-center">
            {['SSS', 'SAS', 'ASA'].map(m => (
              <button key={m} onClick={() => { setMethod(m); setResult(null); }} className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-all ${method === m ? 'bg-indigo-500 border-indigo-400 text-white' : 'bg-white/5 border-white/10 text-slate-500'}`}>{m}</button>
            ))}
         </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {[1, 2].map(num => (
            <div key={num} className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
              <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Triangle {num}</h3>
              <div className="grid grid-cols-2 gap-2">
                {(method === 'SSS' || mode === 'similarity') ? (
                  <>
                    <input type="number" value={num === 1 ? s1a : s2a} onChange={e => num === 1 ? setS1a(e.target.value) : setS2a(e.target.value)} className="bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" placeholder="Side a" />
                    <input type="number" value={num === 1 ? s1b : s2b} onChange={e => num === 1 ? setS1b(e.target.value) : setS2b(e.target.value)} className="bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" placeholder="Side b" />
                    <input type="number" value={num === 1 ? s1c : s2c} onChange={e => num === 1 ? setS1c(e.target.value) : setS2c(e.target.value)} className="bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs col-span-2" placeholder="Side c" />
                  </>
                ) : method === 'SAS' ? (
                  <>
                    <input type="number" value={num === 1 ? s1a : s2a} onChange={e => num === 1 ? setS1a(e.target.value) : setS2a(e.target.value)} className="bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" placeholder="Side a" />
                    <input type="number" value={num === 1 ? s1b : s2b} onChange={e => num === 1 ? setS1b(e.target.value) : setS2b(e.target.value)} className="bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" placeholder="Side b" />
                    <input type="number" value={num === 1 ? a1a : a2a} onChange={e => num === 1 ? setA1a(e.target.value) : setA2a(e.target.value)} className="bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs col-span-2" placeholder="Included Angle θ°" />
                  </>
                ) : (
                  <>
                    <input type="number" value={num === 1 ? a1a : a2a} onChange={e => num === 1 ? setA1a(e.target.value) : setA2a(e.target.value)} className="bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" placeholder="Angle A°" />
                    <input type="number" value={num === 1 ? a1b : a2b} onChange={e => num === 1 ? setA1b(e.target.value) : setA2b(e.target.value)} className="bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" placeholder="Angle B°" />
                    <input type="number" value={num === 1 ? s1a : s2a} onChange={e => num === 1 ? setS1a(e.target.value) : setS2a(e.target.value)} className="bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs col-span-2" placeholder="Included Side c" />
                  </>
                )}
              </div>
            </div>
          ))}
          <button onClick={checkRelationship} className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2"><Calculator size={20} /> Verify</button>
        </div>
        <div className="space-y-4">
          {result ? (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="p-8 bg-white/5 rounded-2xl border border-white/10 text-center space-y-4 h-full flex flex-col justify-center">
              <div className={`text-6xl font-black ${result.status ? 'text-emerald-400' : 'text-rose-400'}`}>{result.status ? 'YES' : 'NO'}</div>
              <div className="text-slate-400 font-medium">{result.reason}</div>
              {result.ratio && <div className="p-2 bg-indigo-500/20 rounded-lg border border-indigo-500/30 text-indigo-300 font-mono text-xs">Scaling Ratio: {result.ratio}</div>}
            </motion.div>
          ) : (
            <div className="h-full min-h-[250px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center"><Triangle size={48} className="mb-4 opacity-20" /><p className="text-xs">Compare triangles based on SSS, SAS, and ASA theorems.</p></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TriangleRelationshipCalculators;
