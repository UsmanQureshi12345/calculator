import { useState } from 'react';
import { Info, RefreshCcw } from 'lucide-react';

export default function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState('');

  const calculate = () => {
    if (!height || !weight) return;
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    const score = w / (h * h);
    setBmi(score);

    if (score < 18.5) setCategory('Underweight');
    else if (score < 25) setCategory('Healthy Weight');
    else if (score < 30) setCategory('Overweight');
    else setCategory('Obesity');
  };

  const reset = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setCategory('');
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Height (cm)</label>
          <div className="relative">
            <input 
              type="number" 
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="e.g. 180" 
              className="input-field pl-4 pr-12 text-lg font-bold"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">cm</span>
          </div>
          <p className="text-xs text-slate-400 mt-2 flex items-center gap-1"><Info size={12} /> Enter your height in centimeters.</p>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Weight (kg)</label>
          <div className="relative">
            <input 
              type="number" 
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 75" 
              className="input-field pl-4 pr-12 text-lg font-bold"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">kg</span>
          </div>
          <p className="text-xs text-slate-400 mt-2 flex items-center gap-1"><Info size={12} /> Enter your weight in kilograms.</p>
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <button onClick={calculate} className="btn-primary flex-grow text-lg h-14">Calculate BMI</button>
        <button onClick={reset} className="p-4 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors text-slate-600"><RefreshCcw size={20} /></button>
      </div>

      {bmi && (
        <div className="result-box text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h4 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-2">Your Results</h4>
          <div className="text-5xl font-black text-[var(--color-primary)] mb-2">{bmi.toFixed(1)}</div>
          <div className={`text-xl font-bold ${category === 'Healthy Weight' ? 'text-emerald-600' : 'text-[var(--color-accent)]'}`}>
            Category: {category}
          </div>
          <div className="mt-6 pt-6 border-t border-green-200 grid grid-cols-4 gap-2 text-[10px] sm:text-xs">
            <div className={`p-2 rounded ${category === 'Underweight' ? 'bg-orange-200 font-bold' : 'bg-white/50'}`}>Under<br/>18.5</div>
            <div className={`p-2 rounded ${category === 'Healthy Weight' ? 'bg-emerald-200 font-bold' : 'bg-white/50'}`}>Normal<br/>18.5-25</div>
            <div className={`p-2 rounded ${category === 'Overweight' ? 'bg-yellow-200 font-bold' : 'bg-white/50'}`}>Over<br/>25-30</div>
            <div className={`p-2 rounded ${category === 'Obesity' ? 'bg-red-200 font-bold' : 'bg-white/50'}`}>Obese<br/>30+</div>
          </div>
        </div>
      )}

      {/* Reference Table */}
      <div className="mt-12">
        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 underline decoration-[var(--color-accent)] decoration-2 underline-offset-4">
          BMI Categories Reference
        </h4>
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 text-right">BMI Range (kg/m²)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr><td className="px-4 py-3">Severe Thinness</td><td className="px-4 py-3 text-right">&lt; 16.0</td></tr>
              <tr><td className="px-4 py-3">Moderate Thinness</td><td className="px-4 py-3 text-right">16.0 – 16.9</td></tr>
              <tr><td className="px-4 py-3">Mild Thinness</td><td className="px-4 py-3 text-right">17.0 – 18.4</td></tr>
              <tr className="bg-emerald-50 text-emerald-700 font-bold"><td className="px-4 py-3">Normal Range</td><td className="px-4 py-3 text-right">18.5 – 24.9</td></tr>
              <tr><td className="px-4 py-3">Overweight</td><td className="px-4 py-3 text-right">25.0 – 29.9</td></tr>
              <tr><td className="px-4 py-3">Obese Class I</td><td className="px-4 py-3 text-right">30.0 – 34.9</td></tr>
              <tr><td className="px-4 py-3">Obese Class II</td><td className="px-4 py-3 text-right">35.0 – 39.9</td></tr>
              <tr><td className="px-4 py-3">Obese Class III</td><td className="px-4 py-3 text-right">≥ 40.0</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
