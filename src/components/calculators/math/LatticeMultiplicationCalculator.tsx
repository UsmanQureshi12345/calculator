import { useState } from 'react';
import { Grid3X3, RefreshCcw } from 'lucide-react';

export default function LatticeMultiplicationCalculator() {
  const [num1, setNum1] = useState('45');
  const [num2, setNum2] = useState('32');
  const [show, setShow] = useState(false);

  const n1Arr = num1.split('');
  const n2Arr = num2.split('');
  
  const getProduct = (d1: string, d2: string) => {
    const p = parseInt(d1) * parseInt(d2);
    return {
        tens: Math.floor(p / 10),
        ones: p % 10
    };
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number 1 (Top)</label>
          <input 
            type="number" 
            value={num1}
            onChange={(e) => {setNum1(e.target.value); setShow(false);}}
            className="input-field text-lg font-bold"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number 2 (Side)</label>
          <input 
            type="number" 
            value={num2}
            onChange={(e) => {setNum2(e.target.value); setShow(false);}}
            className="input-field text-lg font-bold"
          />
        </div>
      </div>

      <button onClick={() => setShow(true)} className="btn-primary w-full h-14 mb-8">Visualize Lattice Multiplication</button>

      {show && (
        <div className="overflow-x-auto pb-8">
            <div className="min-w-[400px] flex flex-col items-center">
                <div className="flex gap-4 mb-4 ml-12">
                    {n1Arr.map((d, i) => <div key={i} className="w-24 text-center text-2xl font-black text-slate-400">{d}</div>)}
                </div>
                <div className="flex gap-4">
                    <div className="space-y-4">
                        {n2Arr.map((d, j) => (
                            <div key={j} className="flex gap-4 items-center">
                                {n1Arr.map((d1, i) => {
                                    const {tens, ones} = getProduct(d1, d);
                                    return (
                                        <div key={i} className="w-24 h-24 bg-white border-2 border-slate-200 relative overflow-hidden group hover:border-[var(--color-accent)] transition-all">
                                            <div className="absolute top-0 right-0 w-full h-full border-t border-r border-slate-100 pointer-events-none"></div>
                                            {/* Diagonal line */}
                                            <div className="absolute top-0 left-0 w-[142%] h-[1px] bg-slate-200 origin-top-left rotate-45"></div>
                                            <div className="absolute top-2 right-4 text-xl font-bold text-slate-500">{tens}</div>
                                            <div className="absolute bottom-2 left-4 text-xl font-bold text-slate-500">{ones}</div>
                                        </div>
                                    );
                                })}
                                <div className="w-6 text-2xl font-black text-slate-400">{d}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-8 p-6 bg-slate-900 rounded-2xl text-center text-white w-full">
                    <span className="text-slate-500 text-xs uppercase font-bold block mb-1">Final Product</span>
                    <div className="text-4xl font-black text-[var(--color-accent)]">{(parseInt(num1) * parseInt(num2)).toLocaleString()}</div>
                </div>
            </div>
        </div>
      )}

      <div className="mt-8 p-6 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4">
          <Grid3X3 className="text-amber-500 shrink-0" />
          <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Lattice Method:</strong> This alternative multiplication approach uses a grid to break down large tasks into single-digit facts. It was famously introduced to Europe by Fibonacci in 1202.
          </p>
      </div>
    </div>
  );
}
