import { useState } from 'react';
import { Equal, Info, List } from 'lucide-react';
import { simplifyFraction } from '../../../lib/mathUtils';

export default function EquivalentFractionsFinder() {
  const [num, setNum] = useState('1');
  const [den, setDen] = useState('2');
  const [equivalents, setEquivalents] = useState<string[]>([]);

  const calculate = () => {
    const n = parseInt(num);
    const d = parseInt(den);

    if (isNaN(n) || isNaN(d) || d === 0) {
      alert('Please enter a valid fraction');
      return;
    }

    const [sn, sd] = simplifyFraction(n, d);
    const list: string[] = [];
    
    // Generate some multiples of the base simplified fraction
    for (let i = 1; i <= 10; i++) {
        list.push(`${sn * i}/${sd * i}`);
    }
    
    setEquivalents(list);
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
        <div className="flex flex-col gap-2 items-center">
          <input 
            type="number" 
            value={num} 
            onChange={(e) => setNum(e.target.value)}
            className="input-field w-24 text-center text-3xl font-bold"
          />
          <div className="h-1 w-24 bg-slate-800 rounded-full"></div>
          <input 
            type="number" 
            value={den} 
            onChange={(e) => setDen(e.target.value)}
            className="input-field w-24 text-center text-3xl font-bold"
          />
        </div>

        <button 
            onClick={calculate}
            className="btn-primary px-10 py-4 rounded-xl flex items-center gap-2 font-black uppercase tracking-widest transition-transform active:scale-95"
        >
            Find Equivalents <List size={20} />
        </button>
      </div>

      {equivalents.length > 0 && (
        <div className="bg-slate-900 rounded-3xl p-10 border-b-8 border-indigo-500 overflow-hidden">
            <h3 className="text-slate-500 text-xs font-black uppercase tracking-widest mb-8 text-center italic">Sequence of Equivalence</h3>
            <div className="flex flex-wrap justify-center gap-6">
                {equivalents.map((frac, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                        <div className="flex flex-col items-center gap-1">
                            <span className="text-white text-xl font-bold">{frac.split('/')[0]}</span>
                            <div className="w-10 h-0.5 bg-white/20"></div>
                            <span className="text-white text-xl font-bold">{frac.split('/')[1]}</span>
                        </div>
                        {idx < equivalents.length - 1 && <Equal size={16} className="text-indigo-500" />}
                    </div>
                ))}
            </div>
        </div>
      )}

      <div className="mt-12 p-8 bg-indigo-50 rounded-3xl border border-indigo-100 flex gap-6 items-start">
        <Info className="text-indigo-500 shrink-0 mt-1" />
        <div>
            <h4 className="font-bold text-indigo-900 mb-2">What makes fractions equivalent?</h4>
            <p className="text-sm text-indigo-800/80 leading-relaxed">
                Fractions are <strong>Equivalent</strong> if they represent the exact same value when simplified. You can find them by multiplying or dividing both the numerator and the denominator by the same non-zero number.
            </p>
        </div>
      </div>
    </div>
  );
}
