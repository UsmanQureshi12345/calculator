import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Map } from 'lucide-react';

type CoordMode = 
  | 'cartesian-to-cylindrical'
  | 'cylindrical-to-cartesian'
  | 'cartesian-to-spherical'
  | 'spherical-to-cartesian';

interface CoordinateCalculatorsProps {
  initialMode?: CoordMode;
}

const CoordinateCalculators: React.FC<CoordinateCalculatorsProps> = ({ initialMode = 'cartesian-to-cylindrical' }) => {
  const [mode, setMode] = useState<CoordMode>(initialMode);
  
  React.useEffect(() => {
    setMode(initialMode);
    setResult(null);
  }, [initialMode]);
  
  // Cartesian
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const [z, setZ] = useState('');
  
  // Cylindrical (ρ, φ, z) -> (r, theta, z)
  const [rho, setRho] = useState('');
  const [theta, setTheta] = useState('');
  
  // Spherical (r, θ, φ)
  const [rSph, setRSph] = useState('');
  const [phi, setPhi] = useState('');

  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    let res: any = null;
    const px = parseFloat(x);
    const py = parseFloat(y);
    const pz = parseFloat(z);
    const prho = parseFloat(rho);
    const ptheta = (parseFloat(theta) * Math.PI) / 180; // keep as rad for calculation
    const prSph = parseFloat(rSph);
    const pphi = (parseFloat(phi) * Math.PI) / 180;

    switch (mode) {
      case 'cartesian-to-cylindrical':
        if (!isNaN(px) && !isNaN(py) && !isNaN(pz)) {
          const r = Math.sqrt(px * px + py * py);
          const th = Math.atan2(py, px) * (180 / Math.PI);
          res = { r, theta: th, z: pz, labels: ['r', 'θ (°)', 'z'] };
        }
        break;
      case 'cylindrical-to-cartesian':
        if (!isNaN(prho) && !isNaN(parseFloat(theta)) && !isNaN(pz)) {
          res = { x: prho * Math.cos(ptheta), y: prho * Math.sin(ptheta), z: pz, labels: ['x', 'y', 'z'] };
        }
        break;
      case 'cartesian-to-spherical':
        if (!isNaN(px) && !isNaN(py) && !isNaN(pz)) {
          const r = Math.sqrt(px * px + py * py + pz * pz);
          const th = Math.atan2(py, px) * (180 / Math.PI);
          const ph = Math.acos(pz / r) * (180 / Math.PI);
          res = { r, theta: th, phi: ph, labels: ['r', 'θ (°)', 'φ (°)'] };
        }
        break;
      case 'spherical-to-cartesian':
        if (!isNaN(prSph) && !isNaN(parseFloat(theta)) && !isNaN(parseFloat(phi))) {
          const thRad = (parseFloat(theta) * Math.PI) / 180;
          const phRad = (parseFloat(phi) * Math.PI) / 180;
          res = {
            x: prSph * Math.sin(phRad) * Math.cos(thRad),
            y: prSph * Math.sin(phRad) * Math.sin(thRad),
            z: prSph * Math.cos(phRad),
            labels: ['x', 'y', 'z']
          };
        }
        break;
    }
    setResult(res);
  };

  const reset = () => {
    setX(''); setY(''); setZ(''); setRho(''); setTheta(''); setRSph(''); setPhi('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
        {[
          { id: 'cartesian-to-cylindrical', label: 'Cart → Cyl' },
          { id: 'cylindrical-to-cartesian', label: 'Cyl → Cart' },
          { id: 'cartesian-to-spherical', label: 'Cart → Sph' },
          { id: 'spherical-to-cartesian', label: 'Sph → Cart' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id as CoordMode); setResult(null); }}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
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
            {(mode === 'cartesian-to-cylindrical' || mode === 'cartesian-to-spherical') && (
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">x</label>
                  <input type="number" value={x} onChange={e => setX(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-sm" placeholder="x" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">y</label>
                  <input type="number" value={y} onChange={e => setY(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-sm" placeholder="y" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">z</label>
                  <input type="number" value={z} onChange={e => setZ(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-sm" placeholder="z" />
                </div>
              </div>
            )}

            {mode === 'cylindrical-to-cartesian' && (
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Radius (ρ)</label>
                  <input type="number" value={rho} onChange={e => setRho(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-sm" placeholder="r" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Angle (θ°)</label>
                  <input type="number" value={theta} onChange={e => setTheta(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-sm" placeholder="θ" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Height (z)</label>
                  <input type="number" value={z} onChange={e => setZ(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-sm" placeholder="z" />
                </div>
              </div>
            )}

            {mode === 'spherical-to-cartesian' && (
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Radius (r)</label>
                  <input type="number" value={rSph} onChange={e => setRSph(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-sm" placeholder="r" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Azimuth (θ°)</label>
                  <input type="number" value={theta} onChange={e => setTheta(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-sm" placeholder="θ" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Polar (φ°)</label>
                  <input type="number" value={phi} onChange={e => setPhi(e.target.value)} className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-sm" placeholder="φ" />
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button onClick={calculate} className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20">
                <Calculator size={20} /> Calculate
              </button>
              <button onClick={reset} className="p-3 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl transition-all border border-white/10">
                <RotateCcw size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {result ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
               <div className="grid grid-cols-1 gap-3">
                  {Object.entries(result).filter(([k]) => k !== 'labels').map(([key, val]: [string, any], idx) => (
                    <div key={key} className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{result.labels[idx]}</span>
                      <span className="text-2xl font-mono text-white font-bold">{val.toFixed(4).replace(/\.?0+$/, '')}</span>
                    </div>
                  ))}
               </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[250px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center">
              <Map size={48} className="mb-4 opacity-20" />
              <p>Convert coordinates between Cartesian, Cylindrical, and Spherical systems.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoordinateCalculators;
