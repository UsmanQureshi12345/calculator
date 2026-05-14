import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Info, BarChart3 } from 'lucide-react';

type StatsMode = 'descriptive' | 'standard-deviation' | 'variance' | 'quartiles' | 'outliers';

interface StatisticsCalculatorsProps {
  initialMode?: StatsMode;
}

const StatisticsCalculators: React.FC<StatisticsCalculatorsProps> = ({ initialMode = 'descriptive' }) => {
  const [mode, setMode] = useState<StatsMode>(initialMode);

  React.useEffect(() => {
    setMode(initialMode);
    setResult(null);
  }, [initialMode]);

  const [input, setInput] = useState('');
  const [isSample, setIsSample] = useState(true);
  const [useInclusive, setUseInclusive] = useState(true);
  const [result, setResult] = useState<any>(null);

  const getQuartile = (sorted: number[], q: 0.25 | 0.5 | 0.75) => {
    if (useInclusive) {
      // Excel QUARTILE.INC / R Type 7
      const pos = (sorted.length - 1) * q;
      const base = Math.floor(pos);
      const rest = pos - base;
      if (sorted[base + 1] !== undefined) {
        return sorted[base] + rest * (sorted[base + 1] - sorted[base]);
      }
      return sorted[base];
    } else {
      // Moore & McCabe (Method 1) - Often used in TI calculators
      const n = sorted.length;
      const findMedian = (arr: number[]) => {
        const mid = Math.floor(arr.length / 2);
        return arr.length % 2 === 0 
          ? (arr[mid-1] + arr[mid]) / 2 
          : arr[mid];
      };

      if (q === 0.5) return findMedian(sorted);
      
      const mid = Math.floor(n / 2);
      let lowerHalf = sorted.slice(0, mid);
      let upperHalf = n % 2 === 0 ? sorted.slice(mid) : sorted.slice(mid + 1);
      
      if (q === 0.25) return findMedian(lowerHalf);
      if (q === 0.75) return findMedian(upperHalf);
      return 0;
    }
  };

  const calculate = () => {
    const numbers = input
      .split(/[\s,]+/)
      .map(n => parseFloat(n))
      .filter(n => !isNaN(n));

    if (numbers.length === 0) return;

    const sum = numbers.reduce((a, b) => a + b, 0);
    const mean = sum / numbers.length;

    // Median & Quartiles
    const sorted = [...numbers].sort((a, b) => a - b);
    
    const q1 = getQuartile(sorted, 0.25);
    const median = getQuartile(sorted, 0.5);
    const q3 = getQuartile(sorted, 0.75);
    const iqr = q3 - q1;

    // Outliers (Tukey's Fences)
    const lowerFence = q1 - 1.5 * iqr;
    const upperFence = q3 + 1.5 * iqr;
    const outliers = numbers.filter(n => n < lowerFence || n > upperFence);

    // Mode
    const counts: Record<number, number> = {};
    let maxCount = 0;
    numbers.forEach(n => {
      counts[n] = (counts[n] || 0) + 1;
      maxCount = Math.max(maxCount, counts[n]);
    });
    const modes = Object.keys(counts)
      .filter(n => counts[Number(n)] === maxCount)
      .map(Number);
    const modeResult = maxCount > 1 ? modes : 'No mode';

    // Variance & Std Dev
    const sqDiffs = numbers.map(n => Math.pow(n - mean, 2));
    const sqSum = sqDiffs.reduce((a, b) => a + b, 0);
    const variance = isSample 
      ? (numbers.length > 1 ? sqSum / (numbers.length - 1) : 0)
      : sqSum / numbers.length;
    const stdDev = Math.sqrt(variance);

    setResult({
      mean,
      median,
      q1,
      q3,
      iqr,
      lowerFence,
      upperFence,
      outliers,
      mode: modeResult,
      variance,
      stdDev,
      min: Math.min(...numbers),
      max: Math.max(...numbers),
      range: Math.max(...numbers) - Math.min(...numbers),
      count: numbers.length,
      sum,
      sorted
    });
  };

  const reset = () => {
    setInput('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/10 w-fit">
        {[
          { id: 'descriptive', label: 'Mean/Median/Mode' },
          { id: 'standard-deviation', label: 'Std Deviation' },
          { id: 'variance', label: 'Variance' },
          { id: 'quartiles', label: 'Quartiles/IQR' },
          { id: 'outliers', label: 'Outliers' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id as StatsMode)}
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
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Enter Data (comma or space separated)
              </label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. 10, 20, 30, 40, 50"
                className="w-full h-32 bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
              />
            </div>

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSample}
                  onChange={(e) => setIsSample(e.target.checked)}
                  className="w-4 h-4 rounded border-indigo-500/30 bg-indigo-950/30 text-indigo-500 focus:ring-indigo-500"
                />
                <span className="text-sm text-slate-300">Sample Data</span>
              </label>

              {(mode === 'quartiles' || mode === 'outliers') && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useInclusive}
                    onChange={(e) => setUseInclusive(e.target.checked)}
                    className="w-4 h-4 rounded border-indigo-500/30 bg-indigo-950/30 text-indigo-500 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-slate-300">Inclusive Method (Excel)</span>
                </label>
              )}

              <div className="group relative">
                <Info size={14} className="text-slate-500 cursor-help" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-[10px] text-slate-300 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 border border-white/10">
                  {mode === 'quartiles' ? 'Inclusive matches Excel. Exclusive matches TI-84/textbooks.' : 'Sample uses n-1 for variance; Population uses n.'}
                </div>
              </div>
            </div>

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
                <BarChart3 size={24} />
                <h3 className="font-bold text-xl uppercase tracking-wider">Results</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Mean', value: result.mean.toFixed(4) },
                  { label: 'Median', value: result.median.toFixed(4) },
                  { label: 'Q1 (25th)', value: result.q1.toFixed(4), highlight: mode === 'quartiles' },
                  { label: 'Q3 (75th)', value: result.q3.toFixed(4), highlight: mode === 'quartiles' },
                  { label: 'IQR', value: result.iqr.toFixed(4), highlight: mode === 'quartiles', isSpecial: true },
                  { label: 'Min', value: result.min.toFixed(4), highlight: mode === 'quartiles' },
                  { label: 'Max', value: result.max.toFixed(4), highlight: mode === 'quartiles' },
                  { label: 'Variance', value: result.variance.toFixed(4), highlight: mode === 'variance' },
                  { label: 'Std Deviation', value: result.stdDev.toFixed(4), highlight: mode === 'standard-deviation' },
                  { label: 'Outliers', value: result.outliers.length > 0 ? result.outliers.join(', ') : 'None', highlight: mode === 'outliers', fullWidth: true }
                ].filter(item => {
                  if (mode === 'standard-deviation') return ['Mean', 'Std Deviation', 'Variance'].includes(item.label);
                  if (mode === 'variance') return ['Mean', 'Variance'].includes(item.label);
                  if (mode === 'quartiles') return ['Min', 'Q1 (25th)', 'Median', 'Q3 (75th)', 'Max', 'IQR'].includes(item.label);
                  if (mode === 'outliers') return ['Mean', 'Median', 'Outliers'].includes(item.label);
                  return ['Mean', 'Median', 'Std Deviation', 'Variance'].includes(item.label);
                }).map((res, i) => (
                  <div 
                    key={i} 
                    className={`p-3 rounded-xl border ${
                      res.fullWidth ? 'col-span-2' : ''
                    } ${
                      res.highlight ? 'bg-indigo-500/20 border-indigo-500/50' : 'bg-white/5 border-white/10'
                    } ${res.isSpecial ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900' : ''}`}
                  >
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">
                      {res.label}
                    </span>
                    <span className={`text-xl font-mono font-bold ${res.highlight ? 'text-indigo-400' : 'text-white'}`}>
                      {res.value}
                    </span>
                  </div>
                ))}
              </div>

              {mode === 'outliers' && (
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Tukey Fences</span>
                   <div className="flex justify-between text-xs font-mono text-slate-400">
                      <span>Low: {result.lowerFence.toFixed(2)}</span>
                      <span>High: {result.upperFence.toFixed(2)}</span>
                   </div>
                </div>
              )}

              <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                 <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-2">Dataset Overview</span>
                 <p className="text-xs text-slate-400 leading-relaxed font-mono truncate">
                    Sorted: {result.sorted.join(', ')}
                 </p>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center">
              <BarChart3 size={48} className="mb-4 opacity-20" />
              <p>Enter a dataset and click calculate to see statistical values like mean, median, mode, and standard deviation.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatisticsCalculators;
