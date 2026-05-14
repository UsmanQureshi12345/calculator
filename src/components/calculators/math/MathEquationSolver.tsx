import { useState } from 'react';
import { RefreshCcw, Search, Lightbulb } from 'lucide-react';

export default function MathEquationSolver() {
  const [equation, setEquation] = useState('2x + 5 = 15');
  const [solution, setSolution] = useState<{x: number, step1: string, step2: string} | null>(null);

  const solve = () => {
    // Very simple linear solver for ax + b = c
    try {
        const parts = equation.replace(/\s/g, '').split('=');
        if (parts.length !== 2) return;
        
        const left = parts[0];
        const c = parseFloat(parts[1]);
        
        const xIndex = left.indexOf('x');
        if (xIndex === -1) return;
        
        const aStr = left.substring(0, xIndex) || '1';
        const a = aStr === '-' ? -1 : parseFloat(aStr);
        
        const bStr = left.substring(xIndex + 1) || '0';
        const b = parseFloat(bStr);
        
        // ax + b = c => ax = c - b => x = (c - b) / a
        const step1 = `${a}x = ${c} - ${b}`;
        const step2 = `${a}x = ${c - b}`;
        const x = (c - b) / a;
        
        setSolution({ x, step1, step2 });
    } catch (e) {
        setSolution(null);
    }
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="mb-8">
        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Linear Equation (ax + b = c)</label>
        <div className="flex gap-4">
            <input 
                type="text" 
                value={equation}
                onChange={(e) => setEquation(e.target.value)}
                className="input-field text-xl font-bold flex-grow"
                placeholder="e.g. 2x + 5 = 15"
            />
            <button onClick={solve} className="btn-primary px-8">Solve</button>
        </div>
      </div>

      {solution && (
        <div className="space-y-6">
            <div className="bg-slate-900 p-10 rounded-2xl text-white text-center">
                <span className="text-slate-400 text-xs uppercase font-bold block mb-4">Final Solution</span>
                <div className="text-6xl font-black text-emerald-400 font-mono">x = {solution.x}</div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <h4 className="font-bold flex items-center gap-2 mb-6 uppercase tracking-widest text-sm text-slate-500">
                    <Search size={16} /> Step-by-Step Breakdown
                </h4>
                <div className="space-y-4 font-mono text-xl">
                    <div className="flex gap-4 items-center">
                        <span className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-xs">1</span>
                        <div className="text-slate-400 font-bold italic line-through opacity-50">{equation}</div>
                    </div>
                    <div className="flex gap-4 items-center">
                        <span className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">2</span>
                        <div className="text-slate-600">{solution.step1}</div>
                    </div>
                    <div className="flex gap-4 items-center">
                        <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">3</span>
                        <div className="text-slate-700 font-bold">{solution.step2}</div>
                    </div>
                    <div className="flex gap-4 items-center pt-4 border-t">
                        <span className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs">4</span>
                        <div className="text-emerald-600 font-black">x = {solution.x}</div>
                    </div>
                </div>
            </div>
        </div>
      )}

      <div className="mt-12 flex gap-4 p-6 bg-slate-50 rounded-2xl border border-dashed text-slate-500">
          <Lightbulb size={24} className="text-amber-500 shrink-0" />
          <p className="text-sm italic">
            Currently supports basic linear equations in the format <strong>ax + b = c</strong>. More complex quadratic and polynomial solvers are coming soon to CalcNova!
          </p>
      </div>
    </div>
  );
}
