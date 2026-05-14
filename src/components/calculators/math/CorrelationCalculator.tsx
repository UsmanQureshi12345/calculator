import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, LineChart } from 'lucide-react';

const CorrelationCalculator: React.FC = () => {
  const [dataX, setDataX] = useState('');
  const [dataY, setDataY] = useState('');
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const x = dataX.split(/[\s,]+/).map(parseFloat).filter(n => !isNaN(n));
    const y = dataY.split(/[\s,]+/).map(parseFloat).filter(n => !isNaN(n));

    if (x.length < 2 || x.length !== y.length) {
      alert(x.length !== y.length ? "X and Y must have the same number of items!" : "Need at least 2 points.");
      return;
    }

    const n = x.length;
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((acc, val, i) => acc + (val * y[i]), 0);
    const sumX2 = x.reduce((acc, val) => acc + (val * val), 0);
    const sumY2 = y.reduce((acc, val) => acc + (val * val), 0);

    const numerator = (n * sumXY) - (sumX * sumY);
    const denominator = Math.sqrt(((n * sumX2) - (sumX * sumX)) * ((n * sumY2) - (sumY * sumY)));

    if (denominator === 0) {
       setResult({ corr: 0, description: "No variation in data" });
       return;
    }

    const corr = numerator / denominator;
    
    let description = "";
    const absCorr = Math.abs(corr);
    if (absCorr > 0.9) description = "Very strong " + (corr > 0 ? "positive" : "negative") + " correlation";
    else if (absCorr > 0.7) description = "Strong " + (corr > 0 ? "positive" : "negative") + " correlation";
    else if (absCorr > 0.5) description = "Moderate " + (corr > 0 ? "positive" : "negative") + " correlation";
    else if (absCorr > 0.3) description = "Weak " + (corr > 0 ? "positive" : "negative") + " correlation";
    else description = "Little to no linear correlation";

    setResult({ corr, description });
  };

  const reset = () => {
    setDataX('');
    setDataY('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Data Set X (Predictor)</label>
              <textarea
                value={dataX}
                onChange={(e) => setDataX(e.target.value)}
                placeholder="e.g. 1, 2, 3, 4, 5"
                className="w-full h-24 bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Data Set Y (Response)</label>
              <textarea
                value={dataY}
                onChange={(e) => setDataY(e.target.value)}
                placeholder="e.g. 2, 4, 1, 3, 5"
                className="w-full h-24 bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={calculate}
                className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                <Calculator size={20} />
                Calculate r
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
              className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-6 text-center"
            >
              <div className="flex items-center justify-center gap-3 text-indigo-400">
                <LineChart size={24} />
                <h3 className="font-bold text-xl uppercase tracking-wider">Correlation Coefficient</h3>
              </div>

              <div className="p-8 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-2">Pearson's r</span>
                <span className="text-6xl font-mono font-black text-white">{result.corr.toFixed(4)}</span>
                <p className="mt-4 text-indigo-300 font-medium italic">{result.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">R-Squared (r²)</span>
                   <span className="text-xl font-mono font-bold text-white">{(result.corr ** 2).toFixed(4)}</span>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Relationship</span>
                   <span className="text-xs font-bold text-white uppercase tracking-tighter">
                      {Math.abs(result.corr) > 0.5 ? 'Strong' : 'Weak'}
                   </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center">
              <LineChart size={48} className="mb-4 opacity-20" />
              <p>Enter two data sets of equal length to find their Pearson correlation coefficient.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CorrelationCalculator;
