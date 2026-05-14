import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Activity } from 'lucide-react';

type DistMode = 'normal' | 'z-score' | 'binomial' | 'expected-value';

interface DistributionCalculatorsProps {
  initialMode?: DistMode;
}

const DistributionCalculators: React.FC<DistributionCalculatorsProps> = ({ initialMode = 'normal' }) => {
  const [mode, setMode] = useState<DistMode>(initialMode);
  
  React.useEffect(() => {
    setMode(initialMode);
    setResult(null);
  }, [initialMode]);

  // Existing fields
  const [x, setX] = useState('');
  const [mean, setMean] = useState('');
  const [stdDev, setStdDev] = useState('');
  
  // Binomial fields
  const [trials, setTrials] = useState(''); // n
  const [successProb, setSuccessProb] = useState(''); // p
  const [successes, setSuccesses] = useState(''); // k
  
  // Expected Value fields
  const [outcomes, setOutcomes] = useState(''); // comma separated values
  const [probabilities, setProbabilities] = useState(''); // comma separated probs

  const [result, setResult] = useState<any>(null);

  // Helper for nCr
  const combinations = (n: number, k: number): number => {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    if (k > n / 2) k = n - k;
    
    let res = 1;
    for (let i = 1; i <= k; i++) {
        res = res * (n - i + 1) / i;
    }
    return res;
  };

  // Standard Normal Cumulative Distribution Function (Φ)
  const normalCDF = (t: number) => {
    const b1 = 0.319381530;
    const b2 = -0.356563782;
    const b3 = 1.781477937;
    const b4 = -1.821255978;
    const b5 = 1.330274429;
    const p = 0.2316419;
    const c = 0.39894228;

    if (t >= 0) {
      const k = 1.0 / (1.0 + p * t);
      return 1.0 - c * Math.exp(-t * t / 2.0) * k * (k * (k * (k * (k * b5 + b4) + b3) + b2) + b1);
    } else {
      const k = 1.0 / (1.0 - p * t);
      return c * Math.exp(-t * t / 2.0) * k * (k * (k * (k * (k * b5 + b4) + b3) + b2) + b1);
    }
  };

  const calculate = () => {
    if (mode === 'normal' || mode === 'z-score') {
      const xVal = parseFloat(x);
      const mVal = parseFloat(mean);
      const sVal = parseFloat(stdDev);

      if (isNaN(xVal) || isNaN(mVal) || isNaN(sVal) || sVal <= 0) return;

      const zVal = (xVal - mVal) / sVal;
      
      if (mode === 'normal') {
        const probLess = normalCDF(zVal);
        const probGreater = 1 - probLess;
        setResult({ zValue: zVal, probLess, probGreater });
      } else {
        setResult({ zValue: zVal });
      }
    } else if (mode === 'binomial') {
      const n = parseInt(trials);
      const p = parseFloat(successProb);
      const k = parseInt(successes);

      if (isNaN(n) || isNaN(p) || isNaN(k) || p < 0 || p > 1 || k > n || k < 0) return;

      // P(X = k) = (n choose k) * p^k * (1-p)^(n-k)
      const prob = combinations(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
      const mean = n * p;
      const variance = n * p * (1 - p);
      
      setResult({ prob, mean, stdDev: Math.sqrt(variance) });
    } else if (mode === 'expected-value') {
      const vals = outcomes.split(/[\s,]+/).map(parseFloat).filter(n => !isNaN(n));
      const probs = probabilities.split(/[\s,]+/).map(parseFloat).filter(n => !isNaN(n));

      if (vals.length === 0 || vals.length !== probs.length) return;

      const expectedValue = vals.reduce((acc, val, i) => acc + (val * probs[i]), 0);
      setResult({ expectedValue });
    }
  };

  const reset = () => {
    setX(''); setMean(''); setStdDev('');
    setTrials(''); setSuccessProb(''); setSuccesses('');
    setOutcomes(''); setProbabilities('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/10 w-fit">
        {[
          { id: 'normal', label: 'Normal' },
          { id: 'z-score', label: 'Z-Score' },
          { id: 'binomial', label: 'Binomial' },
          { id: 'expected-value', label: 'Expected Value' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id as DistMode); setResult(null); }}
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
            {(mode === 'normal' || mode === 'z-score') && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Value (X)</label>
                  <input
                    type="number"
                    value={x}
                    onChange={(e) => setX(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 110"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Mean (μ)</label>
                  <input
                    type="number"
                    value={mean}
                    onChange={(e) => setMean(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Standard Deviation (σ)</label>
                  <input
                    type="number"
                    value={stdDev}
                    onChange={(e) => setStdDev(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 15"
                  />
                </div>
              </>
            )}

            {mode === 'binomial' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Number of Trials (n)</label>
                  <input
                    type="number"
                    value={trials}
                    onChange={(e) => setTrials(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Prob. of Success (p)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={successProb}
                    onChange={(e) => setSuccessProb(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 0.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Number of Successes (k)</label>
                  <input
                    type="number"
                    value={successes}
                    onChange={(e) => setSuccesses(e.target.value)}
                    className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                    placeholder="e.g. 5"
                  />
                </div>
              </>
            )}

            {mode === 'expected-value' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Outcomes / Values</label>
                  <textarea
                    value={outcomes}
                    onChange={(e) => setOutcomes(e.target.value)}
                    placeholder="e.g. 10, 20, 30"
                    className="w-full h-24 bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Probabilities</label>
                  <textarea
                    value={probabilities}
                    onChange={(e) => setProbabilities(e.target.value)}
                    placeholder="e.g. 0.2, 0.5, 0.3"
                    className="w-full h-24 bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm"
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
                <Activity size={24} />
                <h3 className="font-bold text-xl uppercase tracking-wider">Result</h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {(mode === 'normal' || mode === 'z-score') && result.zValue !== undefined && (
                   <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-center">
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-1">Z-Score</span>
                    <span className="text-4xl font-mono font-bold text-white">{result.zValue.toFixed(4)}</span>
                  </div>
                )}

                {mode === 'normal' && (
                  <div className="space-y-3">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                      <span className="text-sm text-slate-400 font-medium">P(X &lt; {x || 'X'})</span>
                      <span className="text-xl font-mono font-bold text-indigo-400">{(result.probLess * 100).toFixed(4)}%</span>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex justify-between items-center">
                      <span className="text-sm text-slate-400 font-medium">P(X &gt; {x || 'X'})</span>
                      <span className="text-xl font-mono font-bold text-indigo-400">{(result.probGreater * 100).toFixed(4)}%</span>
                    </div>
                  </div>
                )}

                {mode === 'binomial' && (
                  <>
                    <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-center">
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-1">P(X = {successes})</span>
                      <span className="text-4xl font-mono font-bold text-white">{(result.prob * 100).toFixed(4)}%</span>
                      <div className="mt-2 text-slate-400 text-xs">Prob (decimal): {result.prob.toFixed(8)}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                         <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Expected (Mean)</span>
                         <span className="text-xl font-mono font-bold text-white">{result.mean.toFixed(2)}</span>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                         <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Std Dev</span>
                         <span className="text-xl font-mono font-bold text-white">{result.stdDev.toFixed(4)}</span>
                      </div>
                    </div>
                  </>
                )}

                {mode === 'expected-value' && (
                   <div className="p-8 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 text-center">
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-2">Expected Value E(X)</span>
                    <span className="text-5xl font-mono font-black text-white">{result.expectedValue.toFixed(4)}</span>
                    <p className="mt-4 text-slate-400 text-sm">Weighted average of all possible outcomes.</p>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center">
              <Calculator size={48} className="mb-4 opacity-20" />
              <p>Enter mean, standard deviation, and a value to see its probability and Z-score mapping.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DistributionCalculators;
