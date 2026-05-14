import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Activity, Triangle } from 'lucide-react';

type TrigMode = 
  | 'basic'
  | 'inverse'
  | 'law-of-sines'
  | 'law-of-cosines'
  | 'angle-conversion';

interface TrigonometryCalculatorsProps {
  initialMode?: TrigMode;
}

const TrigonometryCalculators: React.FC<TrigonometryCalculatorsProps> = ({ initialMode = 'basic' }) => {
  const [mode, setMode] = useState<TrigMode>(initialMode);
  
  useEffect(() => {
    setMode(initialMode);
    setResult(null);
  }, [initialMode]);

  const [angle, setAngle] = useState('');
  const [unit, setUnit] = useState<'deg' | 'rad'>('deg');
  const [value, setValue] = useState(''); // for inverse
  const [sideA, setSideA] = useState('');
  const [angleA, setAngleA] = useState('');
  const [sideB, setSideB] = useState('');
  const [angleB, setAngleB] = useState('');
  const [sideC, setSideC] = useState('');
  const [angleC, setAngleC] = useState('');
  const [result, setResult] = useState<any>(null);

  const toRad = (d: number) => d * (Math.PI / 180);
  const toDeg = (r: number) => r * (180 / Math.PI);

  const calculate = () => {
    let res: any = null;
    const a = parseFloat(angle);
    const v = parseFloat(value);
    const sa = parseFloat(sideA);
    const aa = parseFloat(angleA);
    const sb = parseFloat(sideB);
    const ab = parseFloat(angleB);
    const sc = parseFloat(sideC);
    const ac = parseFloat(angleC);

    switch (mode) {
      case 'basic': {
        if (isNaN(a)) break;
        const rad = unit === 'deg' ? toRad(a) : a;
        res = {
          sin: Math.sin(rad),
          cos: Math.cos(rad),
          tan: Math.tan(rad),
          csc: 1 / Math.sin(rad),
          sec: 1 / Math.cos(rad),
          cot: 1 / Math.tan(rad)
        };
        break;
      }
      case 'inverse': {
        if (isNaN(v)) break;
        const asin = Math.asin(v);
        const acos = Math.acos(v);
        const atan = Math.atan(v);
        res = {
          asin: unit === 'deg' ? toDeg(asin) : asin,
          acos: unit === 'deg' ? toDeg(acos) : acos,
          atan: unit === 'deg' ? toDeg(atan) : atan,
          unit: unit === 'deg' ? '°' : 'rad'
        };
        break;
      }
      case 'law-of-sines': {
        // a/sinA = b/sinB
        if (!isNaN(sa) && !isNaN(aa) && !isNaN(ab) && isNaN(sb)) {
          const b = (sa * Math.sin(toRad(ab))) / Math.sin(toRad(aa));
          res = { sideB: b, formula: 'b = (a * sinB) / sinA' };
        } else if (!isNaN(sa) && !isNaN(aa) && !isNaN(sb) && isNaN(ab)) {
          const angleBVal = toDeg(Math.asin((sb * Math.sin(toRad(aa))) / sa));
          res = { angleB: angleBVal, formula: 'B = arcsin((b * sinA) / a)' };
        }
        break;
      }
      case 'law-of-cosines': {
        // c² = a² + b² - 2ab * cosC
        if (!isNaN(sa) && !isNaN(sb) && !isNaN(ac) && isNaN(sc)) {
          const c2 = sa * sa + sb * sb - 2 * sa * sb * Math.cos(toRad(ac));
          res = { sideC: Math.sqrt(c2), formula: 'c = √(a² + b² - 2ab*cosC)' };
        } else if (!isNaN(sa) && !isNaN(sb) && !isNaN(sc) && isNaN(ac)) {
          const cosC = (sa * sa + sb * sb - sc * sc) / (2 * sa * sb);
          res = { angleC: toDeg(Math.acos(cosC)), formula: 'C = arccos((a²+b²-c²)/(2ab))' };
        }
        break;
      }
      case 'angle-conversion': {
        if (isNaN(a)) break;
        res = {
          degrees: unit === 'rad' ? toDeg(a) : a,
          radians: unit === 'deg' ? toRad(a) : a,
          formula: unit === 'deg' ? 'rad = deg * π/180' : 'deg = rad * 180/π'
        };
        break;
      }
    }
    setResult(res);
  };

  const reset = () => {
    setAngle(''); setValue(''); setSideA(''); setAngleA(''); setSideB(''); setAngleB(''); setSideC(''); setAngleC('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
        {[
          { id: 'basic', label: 'Basic Trig' },
          { id: 'inverse', label: 'Inverse' },
          { id: 'law-of-sines', label: 'Law of Sines' },
          { id: 'law-of-cosines', label: 'Law of Cosines' },
          { id: 'angle-conversion', label: 'Convert Angle' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id as TrigMode); setResult(null); }}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              mode === m.id 
                ? 'bg-indigo-500 text-white shadow-lg' 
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
            {(mode === 'basic' || mode === 'inverse' || mode === 'angle-conversion') && (
              <div className="flex justify-center gap-4 mb-4">
                <button
                  onClick={() => setUnit('deg')}
                  className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
                    unit === 'deg' ? 'bg-indigo-500 border-indigo-400 text-white' : 'bg-white/5 border-white/10 text-slate-500'
                  }`}
                >
                  Degrees
                </button>
                <button
                  onClick={() => setUnit('rad')}
                  className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
                    unit === 'rad' ? 'bg-indigo-500 border-indigo-400 text-white' : 'bg-white/5 border-white/10 text-slate-500'
                  }`}
                >
                  Radians
                </button>
              </div>
            )}

            {(mode === 'basic' || mode === 'angle-conversion') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Angle (θ)</label>
                <input
                  type="number"
                  value={angle}
                  onChange={(e) => setAngle(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder={`e.g. ${unit === 'deg' ? '45' : '0.785'}`}
                />
              </div>
            )}

            {mode === 'inverse' && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Value (-1 to 1)</label>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder="e.g. 0.5"
                />
              </div>
            )}

            {mode === 'law-of-sines' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Side a</label>
                    <input type="number" value={sideA} onChange={e => setSideA(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-3 py-2 text-white text-sm" placeholder="a" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Angle A (°)</label>
                    <input type="number" value={angleA} onChange={e => setAngleA(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-3 py-2 text-white text-sm" placeholder="A" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Side b</label>
                    <input type="number" value={sideB} onChange={e => setSideB(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-3 py-2 text-white text-sm" placeholder="Find b..." />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Angle B (°)</label>
                    <input type="number" value={angleB} onChange={e => setAngleB(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-3 py-2 text-white text-sm" placeholder="Find B..." />
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 italic">Fill 3 to find the 4th (e.g. a, A, B to find b).</p>
              </div>
            )}

            {mode === 'law-of-cosines' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Side a</label>
                    <input type="number" value={sideA} onChange={e => setSideA(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-[10px]" placeholder="a" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Side b</label>
                    <input type="number" value={sideB} onChange={e => setSideB(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-[10px]" placeholder="b" />
                  </div>
                   <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Side c</label>
                    <input type="number" value={sideC} onChange={e => setSideC(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-[10px]" placeholder="Find c..." />
                  </div>
                </div>
                <div>
                   <label className="block text-xs font-medium text-slate-400 mb-1">Angle C (Opposite to side c) (°)</label>
                   <input type="number" value={angleC} onChange={e => setAngleC(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-3 py-2 text-white text-sm" placeholder="Find C..." />
                </div>
                <p className="text-[10px] text-slate-500 italic">Fill a, b, C to find c OR a, b, c to find angle C.</p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={calculate}
                className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                <Calculator size={20} />
                Calculate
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
              className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4"
            >
              {mode === 'basic' && (
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(result).map(([key, val]: [string, any]) => (
                    <div key={key} className="p-3 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">{key}</span>
                      <span className="text-xl font-mono text-white font-bold">{val.toFixed(4)}</span>
                    </div>
                  ))}
                </div>
              )}
              {mode === 'inverse' && (
                <div className="space-y-4">
                  {Object.entries(result).filter(([k]) => k !== 'unit').map(([key, val]: [string, any]) => (
                    <div key={key} className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{key}</span>
                      <span className="text-2xl font-mono text-white font-bold">{val.toFixed(4)}{result.unit}</span>
                    </div>
                  ))}
                </div>
              )}
               {mode === 'angle-conversion' && (
                <div className="space-y-4">
                   <div className="bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30 inline-block mb-2">
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Formula: {result.formula}</span>
                   </div>
                  {Object.entries(result).filter(([k]) => k !== 'formula').map(([key, val]: [string, any]) => (
                    <div key={key} className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{key}</span>
                      <span className="text-2xl font-mono text-white font-bold">{val.toFixed(4)}{key === 'degrees' ? '°' : ' rad'}</span>
                    </div>
                  ))}
                </div>
              )}
              {(mode === 'law-of-sines' || mode === 'law-of-cosines') && (
                <div className="text-center py-8">
                   <div className="bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30 inline-block mb-4">
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest whitespace-nowrap">Formula: {result.formula}</span>
                   </div>
                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Calculated Value</span>
                   <div className="text-5xl font-mono font-black text-white">
                      {Object.values(result).filter(v => typeof v === 'number')[0]?.toFixed(4)}
                      {(result.angleB !== undefined || result.angleC !== undefined) ? '°' : ''}
                   </div>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center">
              <Triangle size={48} className="mb-4 opacity-20 rotate-45" />
              <p>Enter the trig values above to calculate sine, cosine, tangents, and more.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrigonometryCalculators;
