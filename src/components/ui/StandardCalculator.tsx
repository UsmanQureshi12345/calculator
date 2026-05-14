import { useState, useEffect, useCallback } from 'react';
import { Delete, Divide, Minus, Plus, X, Percent, Square } from 'lucide-react';

export default function StandardCalculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [history, setHistory] = useState<string[]>([]);

  const handleNumber = useCallback((num: string) => {
    setDisplay(prev => {
      if (prev === '0' || prev === 'Error') return num;
      return prev + num;
    });
  }, []);

  const handleOperator = useCallback((op: string) => {
    if (display === 'Error') return;
    setEquation(prev => {
      if (display === '0' && prev) {
        // Change operator if one was already set
        return prev.slice(0, -3) + ' ' + op + ' ';
      }
      return prev + display + ' ' + op + ' ';
    });
    setDisplay('0');
  }, [display]);

  const calculate = useCallback(() => {
    if (!equation && display === '0') return;
    try {
      const finalEquation = equation + display;
      const cleanEquation = finalEquation.replace(/×/g, '*').replace(/÷/g, '/');
      
      // Use Function constructor instead of eval for slightly better safety
      // and use Math.round to fix floating point issues
      const result = new Function(`return ${cleanEquation}`)();
      
      // Handle floating point precision errors (e.g. 0.1 + 0.2)
      const formattedResult = Number(Math.round(Number(result + 'e+10')) + 'e-10').toString();
      
      setHistory(prev => [finalEquation + ' = ' + formattedResult, ...prev].slice(0, 5));
      setDisplay(formattedResult);
      setEquation('');
    } catch (e) {
      setDisplay('Error');
    }
  }, [display, equation]);

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (/[0-9]/.test(e.key)) handleNumber(e.key);
      if (['+', '-', '*', '/'].includes(e.key)) handleOperator(e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key);
      if (e.key === 'Enter') calculate();
      if (e.key === 'Escape') clear();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNumber, handleOperator, calculate]);

  return (
    <div className="bg-slate-900 p-6 rounded-2xl shadow-2xl w-full max-w-sm mx-auto border-4 border-slate-800">
      <div className="mb-4">
        <div className="text-slate-500 text-right h-6 text-sm font-mono">{equation}</div>
        <div className="text-white text-right text-4xl font-mono font-bold truncate overflow-hidden">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <button onClick={clear} className="h-14 bg-slate-700 text-slate-300 rounded-xl hover:bg-slate-600 transition-all font-bold">AC</button>
        <button onClick={() => setDisplay(prev => String(parseFloat(prev) * -1))} className="h-14 bg-slate-700 text-slate-300 rounded-xl hover:bg-slate-600 transition-all font-bold">+/-</button>
        <button onClick={() => setDisplay(prev => String(parseFloat(prev) / 100))} className="h-14 bg-slate-700 text-slate-300 rounded-xl hover:bg-slate-600 transition-all"><Percent size={20} className="mx-auto" /></button>
        <button onClick={() => handleOperator('÷')} className="h-14 bg-[var(--color-accent)] text-white rounded-xl hover:brightness-110 transition-all text-xl"><Divide size={24} className="mx-auto" /></button>

        {[7, 8, 9].map(n => (
          <button key={n} onClick={() => handleNumber(String(n))} className="h-14 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-all text-xl font-bold">{n}</button>
        ))}
        <button onClick={() => handleOperator('×')} className="h-14 bg-[var(--color-accent)] text-white rounded-xl hover:brightness-110 transition-all text-xl"><X size={24} className="mx-auto" /></button>

        {[4, 5, 6].map(n => (
          <button key={n} onClick={() => handleNumber(String(n))} className="h-14 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-all text-xl font-bold">{n}</button>
        ))}
        <button onClick={() => handleOperator('-')} className="h-14 bg-[var(--color-accent)] text-white rounded-xl hover:brightness-110 transition-all text-xl"><Minus size={24} className="mx-auto" /></button>

        {[1, 2, 3].map(n => (
          <button key={n} onClick={() => handleNumber(String(n))} className="h-14 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-all text-xl font-bold">{n}</button>
        ))}
        <button onClick={() => handleOperator('+')} className="h-14 bg-[var(--color-accent)] text-white rounded-xl hover:brightness-110 transition-all text-xl"><Plus size={24} className="mx-auto" /></button>

        <button onClick={() => handleNumber('0')} className="h-14 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-all text-xl font-bold col-span-2">0</button>
        <button onClick={() => !display.includes('.') && setDisplay(prev => prev + '.')} className="h-14 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-all text-xl font-bold">.</button>
        <button onClick={calculate} className="h-14 bg-[var(--color-success)] text-white rounded-xl hover:brightness-110 transition-all text-xl font-bold">=</button>
      </div>
    </div>
  );
}
