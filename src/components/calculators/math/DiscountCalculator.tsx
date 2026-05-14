import { useState } from 'react';
import { Info, Tag, Calculator, TrendingDown, Percent } from 'lucide-react';

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState('100');
  const [discountPct, setDiscountPct] = useState('20');
  const [taxPct, setTaxPct] = useState('0');
  
  const [result, setResult] = useState<{ savings: string; finalPrice: string; taxAmount?: string } | null>(null);

  const calculate = () => {
    const p = parseFloat(originalPrice);
    const d = parseFloat(discountPct);
    const t = parseFloat(taxPct);

    if (isNaN(p) || isNaN(d)) return;

    const savings = p * (d / 100);
    const discounted = p - savings;
    const tax = discounted * (t / 100);
    const final = discounted + tax;

    setResult({
      savings: savings.toFixed(2),
      finalPrice: final.toFixed(2),
      taxAmount: t > 0 ? tax.toFixed(2) : undefined
    });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-3 gap-6 mb-10 bg-slate-50 p-10 rounded-[3rem] border border-slate-100 font-mono">
          <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Original Price</label>
              <div className="relative">
                <input 
                    type="number" 
                    value={originalPrice} 
                    onChange={(e) => setOriginalPrice(e.target.value)} 
                    className="input-field text-2xl font-black bg-white" 
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300">$</span>
              </div>
          </div>

          <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Discount (%)</label>
              <div className="relative">
                <input 
                    type="number" 
                    value={discountPct} 
                    onChange={(e) => setDiscountPct(e.target.value)} 
                    className="input-field text-2xl font-black bg-white" 
                />
                <Tag size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-rose-300" />
              </div>
          </div>

          <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sales Tax (%)</label>
              <div className="relative">
                <input 
                    type="number" 
                    value={taxPct} 
                    onChange={(e) => setTaxPct(e.target.value)} 
                    className="input-field text-2xl font-black bg-white" 
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">%</span>
              </div>
          </div>
      </div>

      <div className="flex justify-center mb-10">
        <button 
            onClick={calculate} 
            className="btn-primary px-12 py-6 rounded-3xl flex items-center gap-3 bg-rose-600 hover:bg-rose-700 shadow-rose-500/20"
        >
            <TrendingDown size={24} />
            Calculate Final Price
        </button>
      </div>

      {result && (
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900 p-10 rounded-[3rem] text-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <TrendingDown size={120} />
                </div>
                <span className="text-slate-500 text-xs font-black uppercase tracking-widest block mb-4">Total Savings</span>
                <div className="text-7xl font-black text-rose-400 mb-2">${result.savings}</div>
                <div className="text-slate-500 text-sm italic font-medium">Money kept in your wallet!</div>
            </div>

            <div className="bg-slate-900 p-10 rounded-[3rem] text-center border-t-8 border-emerald-500">
                <span className="text-slate-500 text-xs font-black uppercase tracking-widest block mb-4">Sale Price</span>
                <div className="text-7xl font-black text-emerald-400 mb-2">${result.finalPrice}</div>
                {result.taxAmount && (
                    <div className="inline-block px-4 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-widest">
                        Incl. ${result.taxAmount} tax
                    </div>
                )}
            </div>
        </div>
      )}

      <div className="mt-12 p-8 bg-rose-50 rounded-3xl border border-rose-100 flex gap-4 items-start">
        <Percent className="text-rose-500 shrink-0 mt-1" />
        <div className="text-sm text-rose-900/70 leading-relaxed italic">
            <strong>Shopping Pro Tip:</strong> Combining multiple discounts? Usually, stores apply them one after another (multiplicative) rather than adding the percentages together (additive). This tool calculates a single flat discount plus optional tax.
        </div>
      </div>
    </div>
  );
}
