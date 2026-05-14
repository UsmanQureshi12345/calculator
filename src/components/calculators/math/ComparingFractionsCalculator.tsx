import { useState } from 'react';
import { ChevronLeft, ChevronRight, Equal, Info } from 'lucide-react';

export default function ComparingFractionsCalculator() {
  const [num1, setNum1] = useState('2');
  const [den1, setDen1] = useState('3');
  const [num2, setNum2] = useState('3');
  const [den2, setDen2] = useState('4');
  const [comparison, setComparison] = useState<'<' | '>' | '=' | null>(null);

  const calculate = () => {
    const n1 = parseInt(num1);
    const d1 = parseInt(den1);
    const n2 = parseInt(num2);
    const d2 = parseInt(den2);

    if (isNaN(n1) || isNaN(d1) || isNaN(n2) || isNaN(d2) || d1 === 0 || d2 === 0) {
      alert('Please enter valid fractions');
      return;
    }

    // Cross-multiply: n1*d2 vs n2*d1
    const val1 = n1 * d2;
    const val2 = n2 * d1;

    if (val1 > val2) setComparison('>');
    else if (val1 < val2) setComparison('<');
    else setComparison('=');
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
        {/* Fraction 1 */}
        <div className="flex flex-col gap-2 items-center">
          <input 
            type="number" 
            value={num1} 
            onChange={(e) => setNum1(e.target.value)}
            className="input-field w-20 text-center text-2xl font-bold"
          />
          <div className="h-1 w-20 bg-slate-800 rounded-full"></div>
          <input 
            type="number" 
            value={den1} 
            onChange={(e) => setDen1(e.target.value)}
            className="input-field w-20 text-center text-2xl font-bold"
          />
        </div>

        {/* Comparison Sign */}
        <div className="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center text-white text-5xl font-black shadow-xl">
          {comparison === '>' && <ChevronRight size={48} className="text-emerald-400" />}
          {comparison === '<' && <ChevronLeft size={48} className="text-red-400" />}
          {comparison === '=' && <Equal size={48} className="text-blue-400" />}
          {!comparison && <span className="text-slate-700">?</span>}
        </div>

        {/* Fraction 2 */}
        <div className="flex flex-col gap-2 items-center">
          <input 
            type="number" 
            value={num2} 
            onChange={(e) => setNum2(e.target.value)}
            className="input-field w-20 text-center text-2xl font-bold"
          />
          <div className="h-1 w-20 bg-slate-800 rounded-full"></div>
          <input 
            type="number" 
            value={den2} 
            onChange={(e) => setDen2(e.target.value)}
            className="input-field w-20 text-center text-2xl font-bold"
          />
        </div>
      </div>

      <div className="text-center">
          <button 
            onClick={calculate}
            className="btn-primary px-12 py-4 rounded-xl font-black uppercase tracking-widest text-lg shadow-lg"
          >
            Compare Fractions
          </button>
      </div>

      {comparison && (
          <div className="mt-12 bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <h4 className="text-center font-bold text-slate-800 mb-6 uppercase tracking-widest text-sm">How we solved it:</h4>
              <div className="grid md:grid-cols-3 gap-8 items-center text-center">
                  <div>
                      <span className="block text-xs font-black text-slate-400 mb-2">Cross Product A</span>
                      <div className="text-2xl font-mono p-4 bg-white rounded-xl border border-slate-100">
                          {num1} × {den2} = <span className="font-bold text-blue-600">{parseInt(num1) * parseInt(den2)}</span>
                      </div>
                  </div>
                  <div className="text-slate-300 font-black text-xl italic">vs.</div>
                  <div>
                      <span className="block text-xs font-black text-slate-400 mb-2">Cross Product B</span>
                      <div className="text-2xl font-mono p-4 bg-white rounded-xl border border-slate-100">
                          {num2} × {den1} = <span className="font-bold text-blue-600">{parseInt(num2) * parseInt(den1)}</span>
                      </div>
                  </div>
              </div>
          </div>
      )}

      <div className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-100 flex gap-4">
        <Info className="text-blue-500 shrink-0" />
        <p className="text-sm text-blue-800 leading-relaxed italic">
            The easiest way to compare fractions is <strong>Cross-Multiplication</strong>. Multiply the first numerator by the second denominator, and the second numerator by the first denominator. The larger product indicates the larger fraction.
        </p>
      </div>
    </div>
  );
}
