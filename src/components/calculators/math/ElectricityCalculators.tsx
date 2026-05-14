import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Zap, Activity } from 'lucide-react';

type ElectricityMode = 'ohms-law' | 'power' | 'capacitance' | 'inductance';

interface ElectricityCalculatorsProps {
  initialMode?: ElectricityMode;
}

const ElectricityCalculators: React.FC<ElectricityCalculatorsProps> = ({ initialMode = 'ohms-law' }) => {
  const [mode, setMode] = useState<ElectricityMode>(initialMode);
  
  useEffect(() => {
    setMode(initialMode);
    setResult(null);
  }, [initialMode]);

  const [voltage, setVoltage] = useState('');
  const [current, setCurrent] = useState('');
  const [resistance, setResistance] = useState('');
  const [power, setPower] = useState('');
  const [charge, setCharge] = useState('');
  const [energy, setEnergy] = useState('');
  const [inductance, setInductance] = useState('');
  const [reactance, setReactance] = useState('');
  const [frequency, setFrequency] = useState('');
  const [capacitance, setCapacitance] = useState('');

  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    let res: any = null;
    const v = parseFloat(voltage);
    const i = parseFloat(current);
    const r = parseFloat(resistance);
    const p = parseFloat(power);
    const q = parseFloat(charge);
    const e = parseFloat(energy);
    const l = parseFloat(inductance);
    const f = parseFloat(frequency);
    const c = parseFloat(capacitance);

    switch (mode) {
      case 'ohms-law':
        if (!isNaN(i) && !isNaN(r)) res = { voltage: i * r, formula: 'V = I * R' };
        else if (!isNaN(v) && !isNaN(r) && r !== 0) res = { current: v / r, formula: 'I = V / R' };
        else if (!isNaN(v) && !isNaN(i) && i !== 0) res = { resistance: v / i, formula: 'R = V / I' };
        break;
      case 'power':
        if (!isNaN(v) && !isNaN(i)) res = { power: v * i, formula: 'P = V * I' };
        else if (!isNaN(i) && !isNaN(r)) res = { power: i * i * r, formula: 'P = I²R' };
        else if (!isNaN(v) && !isNaN(r) && r !== 0) res = { power: (v * v) / r, formula: 'P = V²/R' };
        break;
      case 'capacitance':
        if (!isNaN(q) && !isNaN(v) && v !== 0) res = { capacitance: q / v, formula: 'C = Q / V' };
        else if (!isNaN(c) && !isNaN(v)) res = { charge: c * v, formula: 'Q = C * V' };
        else if (!isNaN(c) && !isNaN(f) && f !== 0) res = { reactance: 1 / (2 * Math.PI * f * c), formula: 'Xc = 1 / (2πfC)' };
        break;
      case 'inductance':
        if (!isNaN(e) && !isNaN(i) && i !== 0) res = { inductance: (2 * e) / (i * i), formula: 'L = 2E / I²' };
        else if (!isNaN(l) && !isNaN(f)) res = { reactance: 2 * Math.PI * f * l, formula: 'Xl = 2πfL' };
        break;
    }
    setResult(res);
  };

  const reset = () => {
    setVoltage(''); setCurrent(''); setResistance(''); setPower('');
    setCharge(''); setEnergy(''); setInductance(''); setReactance('');
    setFrequency(''); setCapacitance('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
        {[
          { id: 'ohms-law', label: 'Ohm\'s Law' },
          { id: 'power', label: 'Power (W)' },
          { id: 'capacitance', label: 'Capacitance' },
          { id: 'inductance', label: 'Inductance' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id as ElectricityMode); setResult(null); }}
            className={`flex-1 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              mode === m.id 
                ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            {(mode === 'ohms-law' || mode === 'power' || mode === 'capacitance') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Voltage (V)</label>
                <input type="number" value={voltage} onChange={e => setVoltage(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 12" />
              </div>
            )}
            {(mode === 'ohms-law' || mode === 'power' || mode === 'inductance') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Current (I) Amps</label>
                <input type="number" value={current} onChange={e => setCurrent(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 2" />
              </div>
            )}
            {(mode === 'ohms-law' || mode === 'power') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Resistance (R) Ohms</label>
                <input type="number" value={resistance} onChange={e => setResistance(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 6" />
              </div>
            )}
            {mode === 'capacitance' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Charge (Q) Coulombs</label>
                  <input type="number" value={charge} onChange={e => setCharge(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 0.01" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Capacitance (C) Farads</label>
                  <input type="number" value={capacitance} onChange={e => setCapacitance(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 0.0001" />
                </div>
              </>
            )}
            {mode === 'inductance' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Energy (E) Joules</label>
                  <input type="number" value={energy} onChange={e => setEnergy(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 5" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Inductance (L) Henries</label>
                  <input type="number" value={inductance} onChange={e => setInductance(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 0.1" />
                </div>
              </>
            )}
            {(mode === 'capacitance' || mode === 'inductance') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Frequency (f) Hz</label>
                <input type="number" value={frequency} onChange={e => setFrequency(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 60" />
              </div>
            )}

            <div className="flex gap-3 pt-4 font-mono">
              <button
                onClick={calculate}
                className="flex-1 bg-yellow-600 hover:bg-yellow-500 text-black py-3 rounded-xl font-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-yellow-900/20"
              >
                <Calculator size={20} />
                SOLVE
              </button>
              <button
                onClick={reset}
                className="p-3 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl transition-all border border-white/10"
              >
                <RotateCcw size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {result ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 h-full flex flex-col justify-center"
            >
              <div className="text-center">
                 <span className="text-[10px] font-black text-yellow-500 uppercase tracking-[0.2em] mb-2 block">
                   Formula: {result.formula}
                 </span>
                 <div className="grid grid-cols-1 gap-4 mt-6">
                    {Object.entries(result).filter(([k]) => k !== 'formula').map(([key, val]: [string, any]) => (
                      <div key={key} className="p-4 bg-yellow-500/5 rounded-2xl border border-yellow-500/10">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">
                          {key.toUpperCase()}
                        </span>
                        <div className="text-4xl md:text-5xl font-mono font-black text-white">
                          {typeof val === 'number' ? val.toFixed(6).replace(/\.?0+$/, '') : val}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">
                          {key === 'reactance' ? 'Ohms' : key === 'voltage' ? 'Volts' : key === 'current' ? 'Amps' : key === 'resistance' ? 'Ohms' : key === 'power' ? 'Watts' : key === 'capacitance' ? 'Farads' : key === 'charge' ? 'Coulombs' : key === 'inductance' ? 'Henries' : ''}
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/5 rounded-2xl p-8 text-center bg-white/[0.01]">
              <Activity size={48} className="mb-4 opacity-10" />
              <p className="text-xs uppercase tracking-[0.1em] font-medium max-w-[200px]">
                Solve for Voltage, Current, Power, and specialized components
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ElectricityCalculators;
