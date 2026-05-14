import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Box } from 'lucide-react';

type ProbMode = 'basic' | 'permutation' | 'combination' | 'bayes';

interface ProbabilityCalculatorsProps {
  initialMode?: ProbMode;
}

const ProbabilityCalculators: React.FC<ProbabilityCalculatorsProps> = ({ initialMode = 'basic' }) => {
  const [mode, setMode] = useState<ProbMode>(initialMode);

  React.useEffect(() => {
    setMode(initialMode);
    setResult(null);
  }, [initialMode]);

  const [n, setN] = useState('');
  const [r, setR] = useState('');
  const [favorable, setFavorable] = useState('');
  const [total, setTotal] = useState('');
  
  // Bayes fields
  const [probA, setProbA] = useState(''); // P(A)
  const [probBgivenA, setProbBgivenA] = useState(''); // P(B|A)
  const [probBgivenNotA, setProbBgivenNotA] = useState(''); // P(B|~A)

  const [result, setResult] = useState<any>(null);

  const factorial = (num: number): number => {
    if (num < 0) return 0;
    if (num === 0) return 1;
    let res = 1;
    for (let i = 1; i <= num; i++) res *= i;
    return res;
  };

  const calculate = () => {
    if (mode === 'basic') {
      const fav = parseFloat(favorable);
      const tot = parseFloat(total);
      if (isNaN(fav) || isNaN(tot) || tot === 0) return;
      setResult({
        probability: fav / tot,
        percentage: (fav / tot) * 100,
        odds: `${fav}:${tot - fav}`
      });
    } else if (mode === 'bayes') {
      const pa = parseFloat(probA);
      const pba = parseFloat(probBgivenA);
      const pbna = parseFloat(probBgivenNotA);
      if (isNaN(pa) || isNaN(pba) || isNaN(pbna)) return;

      const pNotA = 1 - pa;
      const pb = (pba * pa) + (pbna * pNotA);
      const pab = (pba * pa) / pb;

      setResult({ pab, pb });
    } else {
      const nVal = parseInt(n);
      const rVal = parseInt(r);
      if (isNaN(nVal) || isNaN(rVal) || nVal < rVal || nVal < 0 || rVal < 0) return;

      if (mode === 'permutation') {
        const p = factorial(nVal) / factorial(nVal - rVal);
        setResult({ p });
      } else {
        const c = factorial(nVal) / (factorial(rVal) * factorial(nVal - rVal));
        setResult({ c });
      }
    }
  };

  const reset = () => {
    setN('');
    setR('');
    setFavorable('');
    setTotal('');
    setProbA('');
    setProbBgivenA('');
    setProbBgivenNotA('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/10 w-fit">
        {[
          { id: 'basic', label: 'Probability' },
          { id: 'permutation', label: 'Permutation (nPr)' },
          { id: 'combination', label: 'Combination (nCr)' },
          { id: 'bayes', label: 'Bayes Theorem' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id as ProbMode); setResult(null); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              mode === m.id 
                ? 'bg-indigo-500 text-white shadow-lg' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            {mode === 'basic' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Number of Favorable Outcomes</label>
                  <input
                    type="number"
                    value={favorable}
                    onChange={(e) => setFavorable(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Total Number of Possible Outcomes</label>
                  <input
                    type="number"
                    value={total}
                    onChange={(e) => setTotal(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 6"
                  />
                </div>
              </>
            )}

            {mode === 'bayes' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Prior Probability P(A)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={probA}
                    onChange={(e) => setProbA(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 0.01"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Likelihood P(B|A)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={probBgivenA}
                    onChange={(e) => setProbBgivenA(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 0.99"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">False Positive P(B|~A)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={probBgivenNotA}
                    onChange={(e) => setProbBgivenNotA(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 0.05"
                  />
                </div>
              </>
            )}

            {(mode === 'permutation' || mode === 'combination') && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Total Number of Items (n)</label>
                  <input
                    type="number"
                    value={n}
                    onChange={(e) => setN(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Number of Items Selected (r)</label>
                  <input
                    type="number"
                    value={r}
                    onChange={(e) => setR(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 3"
                  />
                </div>
              </>
            )}

            <div className="flex gap-3">
              <button
                onClick={calculate}
                className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                <Calculator size={20} />
                Calculate
              </button>
              <button
                onClick={reset}
                className="p-3 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl transition-all border border-white/10"
              >
                <RotateCcw size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {result ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-6"
            >
              <div className="flex items-center gap-3 text-indigo-400">
                <Box size={24} />
                <h3 className="font-bold text-xl uppercase tracking-wider">Result</h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {mode === 'basic' && (
                  <>
                    <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-center">
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-1">Probability</span>
                      <span className="text-4xl font-mono font-bold text-white">{(result.probability * 100).toFixed(2)}%</span>
                      <div className="mt-2 text-slate-400 text-sm">Decimal: {result.probability.toFixed(6)}</div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Odds</span>
                      <span className="text-xl font-mono font-bold text-white">{result.odds}</span>
                    </div>
                  </>
                )}
                {mode === 'bayes' && (
                   <>
                    <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-center">
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-1">Posterior Prob P(A|B)</span>
                      <span className="text-4xl font-mono font-bold text-white">{(result.pab * 100).toFixed(4)}%</span>
                      <div className="mt-2 text-slate-400 text-sm italic">Given that B occurred, the probability of A is {result.pab.toFixed(6)}</div>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Total Prob P(B)</span>
                      <span className="text-xl font-mono font-bold text-white">{(result.pb * 100).toFixed(4)}%</span>
                    </div>
                  </>
                )}
                {(mode === 'permutation' || mode === 'combination') && (
                  <div className="p-6 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-center">
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-2">
                       {mode === 'permutation' ? 'Permutations (nPr)' : 'Combinations (nCr)'}
                    </span>
                    <span className="text-4xl md:text-5xl font-mono font-black text-white">
                      {(result.p || result.c).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center">
              <Calculator size={48} className="mb-4 opacity-20" />
              <p>Enter your inputs and click calculate to see the {mode} result.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProbabilityCalculators;
