import { useState, useRef, useEffect } from 'react';
import { RefreshCcw, Printer, Plus, Minus, Equal, ArrowDown } from 'lucide-react';

export default function AddingMachine() {
  const [input, setInput] = useState('0');
  const [total, setTotal] = useState(0);
  const [tape, setTape] = useState<{ value: number; type: '+' | '-' | 'Total' }[]>([]);
  const tapeEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    tapeEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [tape]);

  const handleAction = (type: '+' | '-') => {
    const val = parseFloat(input) || 0;
    if (val === 0) return;

    if (type === '+') setTotal(prev => prev + val);
    else setTotal(prev => prev - val);

    setTape(prev => [...prev, { value: val, type }]);
    setInput('0');
  };

  const handleTotal = () => {
    if (tape.length === 0) return;
    setTape(prev => [...prev, { value: total, type: 'Total' }]);
    // Reset for next batch but keeps total in state if needed?
    // Usually adding machines clear current total after "Total" key
    setTotal(0);
  };

  const clear = () => {
    setTotal(0);
    setTape([]);
    setInput('0');
  };

  return (
    <div className="bg-slate-50 p-6 rounded-3xl border-4 border-slate-200 shadow-xl max-w-md mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-inner border border-slate-100 mb-6 h-64 overflow-y-auto font-mono text-xl flex flex-col gap-2">
        {tape.length === 0 && (
          <div className="flex-grow flex items-center justify-center text-slate-300 italic text-sm">
            Ready for entry...
          </div>
        )}
        {tape.map((entry, i) => (
          <div key={i} className={`flex justify-between items-center ${entry.type === 'Total' ? 'border-t-2 border-slate-200 pt-4 mt-2 font-black text-blue-600' : 'text-slate-600'}`}>
            <span className="text-xs uppercase font-bold opacity-50">{entry.type}</span>
            <span>{entry.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
        ))}
        <div ref={tapeEndRef} />
      </div>

      <div className="mb-6">
        <input 
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full bg-slate-900 text-white text-right text-4xl p-4 rounded-xl font-mono font-bold focus:ring-4 focus:ring-blue-500/20 outline-none"
          onKeyDown={(e) => {
            if (e.key === '+') { e.preventDefault(); handleAction('+'); }
            if (e.key === '-') { e.preventDefault(); handleAction('-'); }
            if (e.key === 'Enter') { e.preventDefault(); handleTotal(); }
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button onClick={() => handleAction('+')} className="h-16 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-black text-2xl flex items-center justify-center gap-2">
          <Plus size={24} /> ADD
        </button>
        <button onClick={() => handleAction('-')} className="h-16 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all font-black text-2xl flex items-center justify-center gap-2">
          <Minus size={24} /> SUB
        </button>
        <button onClick={handleTotal} className="h-16 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all font-black text-2xl flex items-center justify-center gap-2 col-span-2">
          <Equal size={24} /> TOTAL
        </button>
        <button onClick={clear} className="h-12 bg-slate-200 text-slate-500 rounded-xl hover:bg-slate-300 transition-all font-bold flex items-center justify-center gap-2">
          <RefreshCcw size={18} /> CLEAR TAPE
        </button>
        <button className="h-12 bg-slate-200 text-slate-500 rounded-xl hover:bg-slate-300 transition-all font-bold flex items-center justify-center gap-2 opacity-50 cursor-not-allowed">
          <Printer size={18} /> PRINT
        </button>
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3 text-xs text-blue-800 italic">
        <ArrowDown size={16} className="shrink-0" />
        Enter numbers and use (+) or (-) to add to the tape. Press TOTAL to see the sum and clear the register.
      </div>
    </div>
  );
}
