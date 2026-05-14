import { useState } from 'react';
import { CreditCard, RefreshCcw, DollarSign } from 'lucide-react';
import { numberToWords } from '../../../lib/mathUtils';

export default function CheckWritingCalculator() {
  const [amount, setAmount] = useState('1234.56');
  const [payee, setPayee] = useState('John Doe');
  
  const dollars = Math.floor(parseFloat(amount) || 0);
  const cents = Math.round((parseFloat(amount) - dollars) * 100) || 0;
  
  const words = `${numberToWords(dollars)} and ${cents}/100`;

  return (
    <div className="card shadow-xl border-t-8 border-t-emerald-500 p-0 overflow-hidden bg-white">
      <div className="p-8">
        <div className="flex justify-between items-start mb-12">
          <div>
            <h3 className="text-2xl font-black text-slate-800">CHECK WRITING TOOL</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Legalline Converter</p>
          </div>
          <div className="text-right">
            <div className="text-slate-400 text-xs font-bold uppercase mb-1">Date</div>
            <div className="border-b-2 border-slate-200 px-4 py-1 font-mono text-lg">{new Date().toLocaleDateString()}</div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center gap-4">
               <label className="text-sm font-bold text-slate-400 uppercase w-24">Pay to </label>
               <input 
                 type="text" 
                 value={payee} 
                 onChange={(e) => setPayee(e.target.value)}
                 className="flex-grow border-b-2 border-slate-200 focus:border-emerald-500 outline-none px-2 py-1 text-xl font-serif italic text-slate-700" 
               />
               <div className="flex items-center gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                    <DollarSign size={18} className="text-slate-400" />
                    <input 
                      type="number" 
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-transparent outline-none w-24 font-mono font-bold text-lg"
                    />
               </div>
          </div>

          <div className="flex items-center gap-4 border-b-2 border-slate-200 pb-2">
               <label className="text-sm font-bold text-slate-400 uppercase w-24">Sum of</label>
               <div className="flex-grow text-xl font-serif italic text-slate-800 capitalize leading-tight">
                    {words} ——————————————————
               </div>
          </div>

          <div className="flex justify-between items-end pt-8">
               <div className="w-1/2 border-t-2 border-slate-200 pt-2">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Memo</span>
                    <input className="w-full bg-transparent outline-none text-sm font-serif italic" placeholder="Description..." />
               </div>
               <div className="w-1/3 border-t-2 border-slate-200 pt-2 text-right">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Signature</span>
                    <div className="h-6"></div>
               </div>
          </div>
        </div>
      </div>
      
      <div className="bg-slate-50 p-6 border-t border-slate-100 flex justify-between items-center text-slate-400">
          <div className="font-mono text-sm tracking-widest flex gap-4">
              <span>⑆ 123456789 ⑆</span>
              <span>000123456789 ⑈</span>
              <span>101</span>
          </div>
          <button onClick={() => setAmount('0')} className="hover:text-red-500 transition-colors"><RefreshCcw size={16} /></button>
      </div>
    </div>
  );
}
