import { useState } from 'react';
import { Info, Calculator, Users, DollarSign } from 'lucide-react';

export default function TipCalculator() {
  const [bill, setBill] = useState('50');
  const [tipPct, setTipPct] = useState('15');
  const [people, setPeople] = useState('1');
  
  const [result, setResult] = useState<{ tipAmount: string; totalWithTip: string; perPerson: string } | null>(null);

  const calculate = () => {
    const b = parseFloat(bill);
    const t = parseFloat(tipPct);
    const p = parseInt(people);

    if (isNaN(b) || isNaN(t) || isNaN(p) || p <= 0) return;

    const totalTip = b * (t / 100);
    const total = b + totalTip;
    const share = total / p;

    setResult({
      tipAmount: totalTip.toFixed(2),
      totalWithTip: total.toFixed(2),
      perPerson: share.toFixed(2)
    });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-3 gap-6 mb-10 bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
          <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  <DollarSign size={10} /> Bill Amount
              </label>
              <input 
                type="number" 
                value={bill} 
                onChange={(e) => setBill(e.target.value)} 
                className="input-field text-2xl font-black bg-white" 
              />
          </div>

          <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  Tip Percentage
              </label>
              <div className="relative">
                <input 
                    type="number" 
                    value={tipPct} 
                    onChange={(e) => setTipPct(e.target.value)} 
                    className="input-field text-2xl font-black bg-white" 
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-black">%</span>
              </div>
          </div>

          <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  <Users size={10} /> People
              </label>
              <input 
                type="number" 
                value={people} 
                onChange={(e) => setPeople(e.target.value)} 
                className="input-field text-2xl font-black bg-white" 
              />
          </div>
      </div>

      <div className="flex justify-center mb-10">
        <button 
            onClick={calculate} 
            className="btn-primary px-12 py-6 rounded-3xl flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20"
        >
            <Calculator size={24} />
            Calculate Gratuity
        </button>
      </div>

      {result && (
        <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-900 p-8 rounded-[2rem] text-center border-t-4 border-amber-500">
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-2">Total Tip</span>
                <div className="text-4xl font-black text-amber-400">${result.tipAmount}</div>
            </div>
            <div className="bg-slate-900 p-8 rounded-[2rem] text-center border-t-4 border-indigo-500">
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-2">Total Bill</span>
                <div className="text-4xl font-black text-indigo-400">${result.totalWithTip}</div>
            </div>
            <div className="bg-slate-900 p-8 rounded-[2rem] text-center border-t-4 border-emerald-500 scale-105 shadow-xl shadow-emerald-500/5 ring-2 ring-emerald-500/20">
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest block mb-2 text-emerald-500">Each Person Pays</span>
                <div className="text-5xl font-black text-emerald-400">${result.perPerson}</div>
            </div>
        </div>
      )}

      <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-200 flex gap-4">
        <Info className="text-slate-400 shrink-0 mt-1" />
        <p className="text-xs text-slate-500 leading-relaxed italic">
          Standard gratuity in many regions is 15-20% for good service. If you are splitting the bill, ensure the rounding at the end doesn't leave the server short!
        </p>
      </div>
    </div>
  );
}
