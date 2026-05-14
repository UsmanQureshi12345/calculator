import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Activity } from 'lucide-react';

type InferMode = 't-test' | 'chi-square' | 'confidence-interval';

interface InferentialStatsCalculatorsProps {
  initialMode?: InferMode;
}

const InferentialStatsCalculators: React.FC<InferentialStatsCalculatorsProps> = ({ initialMode = 't-test' }) => {
  const [mode, setMode] = useState<InferMode>(initialMode);
  
  React.useEffect(() => {
    setMode(initialMode);
    setResult(null);
  }, [initialMode]);

  // Input fields
  const [data, setData] = useState('');
  const [nullHypothesis, setNullHypothesis] = useState('');
  const [confidence, setConfidence] = useState('95');
  
  // Chi-Square fields
  const [observed, setObserved] = useState('');
  const [expected, setExpected] = useState('');

  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    if (mode === 't-test') {
      const numbers = data.split(/[\s,]+/).map(parseFloat).filter(n => !isNaN(n));
      const mu = parseFloat(nullHypothesis);
      if (numbers.length < 2 || isNaN(mu)) return;

      const n = numbers.length;
      const mean = numbers.reduce((a, b) => a + b, 0) / n;
      const variance = numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (n - 1);
      const stdDev = Math.sqrt(variance);
      const tStat = (mean - mu) / (stdDev / Math.sqrt(n));

      setResult({ mean, stdDev, n, tStat, df: n - 1 });
    } else if (mode === 'chi-square') {
      const obs = observed.split(/[\s,]+/).map(parseFloat).filter(n => !isNaN(n));
      const exp = expected.split(/[\s,]+/).map(parseFloat).filter(n => !isNaN(n));
      
      if (obs.length === 0 || obs.length !== exp.length) return;

      const chiSquare = obs.reduce((acc, val, i) => acc + Math.pow(val - exp[i], 2) / exp[i], 0);
      setResult({ chiSquare, df: obs.length - 1 });
    } else if (mode === 'confidence-interval') {
      const numbers = data.split(/[\s,]+/).map(parseFloat).filter(n => !isNaN(n));
      const confLevel = parseFloat(confidence) / 100;
      if (numbers.length < 2 || isNaN(confLevel)) return;

      const n = numbers.length;
      const mean = numbers.reduce((a, b) => a + b, 0) / n;
      const stdDev = Math.sqrt(numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (n - 1));
      
      // Simplified critical value (Z-score approximation)
      // 90% -> 1.645, 95% -> 1.96, 99% -> 2.576
      let z = 1.96;
      if (confLevel >= 0.99) z = 2.576;
      else if (confLevel >= 0.95) z = 1.96;
      else if (confLevel >= 0.90) z = 1.645;
      
      const marginOfError = z * (stdDev / Math.sqrt(n));

      setResult({ 
        mean, 
        stdDev, 
        n, 
        marginOfError,
        lower: mean - marginOfError,
        upper: mean + marginOfError
      });
    }
  };

  const reset = () => {
    setData(''); setNullHypothesis(''); setConfidence('95');
    setObserved(''); setExpected('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/10 w-fit">
        {[
          { id: 't-test', label: 'T-Test (1-Sample)' },
          { id: 'chi-square', label: 'Chi-Square' },
          { id: 'confidence-interval', label: 'Conf. Interval' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id as InferMode); setResult(null); }}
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
            {(mode === 't-test' || mode === 'confidence-interval') && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Dataset (Sample)</label>
                  <textarea
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                    placeholder="e.g. 10.5, 11.2, 9.8, 10.1"
                    className="w-full h-24 bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm"
                  />
                </div>
                {mode === 't-test' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Null Hypothesis Mean (μ₀)</label>
                    <input
                      type="number"
                      value={nullHypothesis}
                      onChange={(e) => setNullHypothesis(e.target.value)}
                      className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                      placeholder="e.g. 10"
                    />
                  </div>
                )}
                {mode === 'confidence-interval' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Confidence Level (%)</label>
                    <select
                      value={confidence}
                      onChange={(e) => setConfidence(e.target.value)}
                      className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    >
                      <option value="90">90%</option>
                      <option value="95">95%</option>
                      <option value="99">99%</option>
                    </select>
                  </div>
                )}
              </>
            )}

            {mode === 'chi-square' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Observed Frequencies</label>
                  <textarea
                    value={observed}
                    onChange={(e) => setObserved(e.target.value)}
                    placeholder="e.g. 50, 45, 60"
                    className="w-full h-24 bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Expected Frequencies</label>
                  <textarea
                    value={expected}
                    onChange={(e) => setExpected(e.target.value)}
                    placeholder="e.g. 51.6, 51.6, 51.6"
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
                Analyze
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
                <h3 className="font-bold text-xl uppercase tracking-wider">Statistical Inference</h3>
              </div>

              {mode === 't-test' && (
                <div className="space-y-4">
                  <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-center">
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-1">T-Statistic</span>
                    <span className="text-4xl font-mono font-bold text-white">{result.tStat.toFixed(4)}</span>
                    <p className="mt-2 text-slate-400 text-xs">Degrees of Freedom: {result.df}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                       <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Mean</span>
                       <span className="text-xl font-mono font-bold text-white">{result.mean.toFixed(2)}</span>
                    </div>
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                       <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Std Error</span>
                       <span className="text-xl font-mono font-bold text-white">{(result.stdDev / Math.sqrt(result.n)).toFixed(4)}</span>
                    </div>
                  </div>
                </div>
              )}

              {mode === 'chi-square' && (
                <div className="p-6 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-center">
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-2">Chi-Square (χ²)</span>
                  <span className="text-5xl font-mono font-black text-white">{result.chiSquare.toFixed(4)}</span>
                  <p className="mt-4 text-slate-400 text-xs">df: {result.df}. Compare with critical value for significance.</p>
                </div>
              )}

              {mode === 'confidence-interval' && (
                <div className="space-y-4 text-center">
                  <div className="p-6 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                     <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-3">{confidence}% Confidence Interval</span>
                     <div className="flex items-center justify-center gap-4 text-2xl md:text-3xl font-mono font-bold text-white">
                        <span>{result.lower.toFixed(4)}</span>
                        <span className="text-indigo-500 text-sm italic">to</span>
                        <span>{result.upper.toFixed(4)}</span>
                     </div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Margin of Error</span>
                    <span className="text-xl font-mono font-bold text-white">±{result.marginOfError.toFixed(4)}</span>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center">
              <Activity size={48} className="mb-4 opacity-20" />
              <p>Enter your dataset parameters and click analyze to compute inferential statistics.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InferentialStatsCalculators;
