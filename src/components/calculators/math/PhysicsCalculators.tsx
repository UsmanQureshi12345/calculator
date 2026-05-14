import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Zap, Target } from 'lucide-react';

type PhysicsMode = 
  | 'force'
  | 'momentum'
  | 'kinetic-energy'
  | 'potential-energy'
  | 'work-power'
  | 'free-fall'
  | 'projectile-motion'
  | 'centripetal-force'
  | 'density'
  | 'pressure'
  | 'buoyancy'
  | 'gas-laws'
  | 'wavelength-frequency'
  | 'snells-law'
  | 'doppler-effect'
  | 'heat-transfer'
  | 'specific-heat'
  | 'torque'
  | 'friction'
  | 'angular-velocity'
  | 'hookes-law'
  | 'mass-energy'
  | 'half-life'
  | 'escape-velocity';

interface PhysicsCalculatorsProps {
  initialMode?: PhysicsMode;
}

const PhysicsCalculators: React.FC<PhysicsCalculatorsProps> = ({ initialMode = 'force' }) => {
  const [mode, setMode] = useState<PhysicsMode>(initialMode);

  useEffect(() => {
    setMode(initialMode);
    setResult(null);
  }, [initialMode]);
  
  // Universal inputs
  const [mass, setMass] = useState('');
  const [acceleration, setAcceleration] = useState('');
  const [velocity, setVelocity] = useState('');
  const [height, setHeight] = useState('');
  const [distance, setDistance] = useState('');
  const [time, setTime] = useState('');
  const [force, setForce] = useState('');
  const [angle, setAngle] = useState('');
  const [radius, setRadius] = useState('');
  const [volume, setVolume] = useState('');
  const [area, setArea] = useState('');
  const [pressure, setPressure] = useState('');
  const [temperature, setTemperature] = useState('');
  const [moles, setMoles] = useState('');
  const [frequency, setFrequency] = useState('');
  const [wavelength, setWavelength] = useState('');
  const [heat, setHeat] = useState('');
  const [specificHeat, setSpecificHeat] = useState('');
  const [coefficient, setCoefficient] = useState('');
  const [angularVelocity, setAngularVelocity] = useState('');
  const [springConstant, setSpringConstant] = useState('');
  const [halfLifeTime, setHalfLifeTime] = useState('');
  const [initialAmount, setInitialAmount] = useState('');
  
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    let res: any = null;
    const m = parseFloat(mass);
    const a = parseFloat(acceleration);
    const v = parseFloat(velocity);
    const h = parseFloat(height);
    const d = parseFloat(distance);
    const t = parseFloat(time);
    const f = parseFloat(force);
    const ang = parseFloat(angle);
    const r = parseFloat(radius);
    const vol = parseFloat(volume);
    const ar = parseFloat(area);
    const pres = parseFloat(pressure);
    const temp = parseFloat(temperature);
    const n_moles = parseFloat(moles);
    const freq = parseFloat(frequency);
    const wave = parseFloat(wavelength);
    const Q = parseFloat(heat);
    const c_heat = parseFloat(specificHeat);
    const mu = parseFloat(coefficient);
    const omega = parseFloat(angularVelocity);
    const k_spring = parseFloat(springConstant);
    const h_life = parseFloat(halfLifeTime);
    const n_0 = parseFloat(initialAmount);

    const g = 9.80665; // gravity
    const R_GAS = 8.314; // Ideal gas constant (J/mol·K)
    const SPEED_OF_LIGHT = 299792458; // m/s
    const SPEED_OF_SOUND = 343; // m/s (standard)
    const G_CONSTANT = 6.67430e-11; // Gravitational constant (m³ kg⁻¹ s⁻²)

    switch (mode) {
      case 'force':
        if (!isNaN(m) && !isNaN(a)) res = { force: m * a, formula: 'F = m * a' };
        break;
      case 'momentum':
        if (!isNaN(m) && !isNaN(v)) res = { momentum: m * v, formula: 'p = m * v' };
        break;
      case 'kinetic-energy':
        if (!isNaN(m) && !isNaN(v)) res = { energy: 0.5 * m * v * v, formula: 'KE = ½mv²' };
        break;
      case 'potential-energy':
        if (!isNaN(m) && !isNaN(h)) res = { energy: m * g * h, formula: 'PE = m * g * h' };
        break;
      case 'work-power':
        if (!isNaN(f) && !isNaN(d)) {
          const work = f * d;
          let power = null;
          if (!isNaN(t) && t > 0) power = work / t;
          res = { work, power, formula: 'W = Fd, P = W/t' };
        }
        break;
      case 'free-fall':
        if (!isNaN(t)) {
          res = { 
            distance: 0.5 * g * t * t, 
            finalVelocity: g * t, 
            formula: 'd = ½gt², v = gt' 
          };
        }
        break;
      case 'projectile-motion':
        if (!isNaN(v) && !isNaN(ang)) {
          const rad = ang * (Math.PI / 180);
          const range = (v * v * Math.sin(2 * rad)) / g;
          const maxH = (v * v * Math.pow(Math.sin(rad), 2)) / (2 * g);
          const flightTime = (2 * v * Math.sin(rad)) / g;
          res = { range, maxHeight: maxH, flightTime, formula: 'R = (v²sin2θ)/g' };
        }
        break;
      case 'centripetal-force':
        if (!isNaN(m) && !isNaN(v) && !isNaN(r) && r > 0) {
          res = { force: (m * v * v) / r, formula: 'Fc = mv²/r' };
        }
        break;
      case 'density':
        if (!isNaN(m) && !isNaN(vol) && vol > 0) {
          res = { density: m / vol, formula: 'ρ = m / V' };
        }
        break;
      case 'pressure':
        if (!isNaN(f) && !isNaN(ar) && ar > 0) {
          res = { pressure: f / ar, formula: 'P = F / A' };
        }
        break;
      case 'buoyancy':
        if (!isNaN(vol) && !isNaN(m)) {
          res = { buoyantForce: m * g * vol, formula: 'Fb = ρgV' };
        }
        break;
      case 'gas-laws':
        // PV = nRT. Solve for whichever is missing
        if (!isNaN(pres) && !isNaN(vol) && !isNaN(n_moles)) {
          res = { temperature: (pres * vol) / (n_moles * R_GAS), formula: 'T = PV/nR' };
        } else if (!isNaN(n_moles) && !isNaN(temp) && !isNaN(vol)) {
          res = { pressure: (n_moles * R_GAS * temp) / vol, formula: 'P = nRT/V' };
        } else if (!isNaN(pres) && !isNaN(temp) && !isNaN(n_moles)) {
          res = { volume: (n_moles * R_GAS * temp) / pres, formula: 'V = nRT/P' };
        }
        break;
      case 'wavelength-frequency':
        if (!isNaN(freq) && freq > 0 && isNaN(wave)) {
          res = { wavelength: SPEED_OF_LIGHT / freq, frequency: freq, formula: 'λ = c/f' };
        } else if (!isNaN(wave) && wave > 0 && isNaN(freq)) {
          res = { frequency: SPEED_OF_LIGHT / wave, wavelength: wave, formula: 'f = c/λ' };
        } else if (!isNaN(freq) && !isNaN(wave)) {
          res = { speed: freq * wave, formula: 'v = fλ' };
        }
        break;
      case 'snells-law':
        // n1*sin(θ1) = n2*sin(θ2). n1=m, n2=vol, θ1=ang, θ2=ar
        if (!isNaN(m) && !isNaN(ang) && !isNaN(vol) && isNaN(ar)) {
          const theta1Rad = ang * (Math.PI / 180);
          const sinTheta2 = (m * Math.sin(theta1Rad)) / vol;
          if (Math.abs(sinTheta2) <= 1) {
            const theta2Rad = Math.asin(sinTheta2);
            res = { refractedAngle: theta2Rad * (180 / Math.PI), formula: 'θ2 = arcsin(n1 sinθ1 / n2)' };
          } else {
            res = { error: 'Total internal reflection', formula: 'n1 sinθ1 = n2 sinθ2' };
          }
        } else if (!isNaN(m) && !isNaN(ang) && !isNaN(ar) && isNaN(vol)) {
          const t1Rad = ang * (Math.PI / 180);
          const t2Rad = ar * (Math.PI / 180);
          if (Math.sin(t2Rad) !== 0) {
            res = { targetRefractiveIndex: (m * Math.sin(t1Rad)) / Math.sin(t2Rad), formula: 'n2 = (n1 sinθ1)/sinθ2' };
          }
        } else if (!isNaN(vol) && !isNaN(ang) && !isNaN(ar) && isNaN(m)) {
          const t1Rad = ang * (Math.PI / 180);
          const t2Rad = ar * (Math.PI / 180);
          if (Math.sin(t1Rad) !== 0) {
            res = { sourceRefractiveIndex: (vol * Math.sin(t2Rad)) / Math.sin(t1Rad), formula: 'n1 = (n2 sinθ2)/sinθ1' };
          }
        } else if (!isNaN(m) && !isNaN(vol) && !isNaN(ar) && isNaN(ang)) {
          const t2Rad = ar * (Math.PI / 180);
          const sinT1 = (vol * Math.sin(t2Rad)) / m;
          if (Math.abs(sinT1) <= 1) {
            res = { incidentAngle: Math.asin(sinT1) * (180 / Math.PI), formula: 'θ1 = arcsin(n2 sinθ2 / n1)' };
          }
        }
        break;
      case 'doppler-effect':
        // f_obs = f_s * (v_sound + v_obs) / (v_sound - v_s). mass for source freq, velocity for source vel, acceleration for obs vel
        if (!isNaN(m) && !isNaN(v) && !isNaN(a)) {
          const f_obs = m * (SPEED_OF_SOUND + a) / (SPEED_OF_SOUND - v);
          res = { observedFrequency: f_obs, formula: 'f_obs = f_s(v+v_o)/(v-v_s)' };
        }
        break;
      case 'heat-transfer':
        // Q = m * c * ΔT. temperature for ΔT
        if (!isNaN(m) && !isNaN(c_heat) && !isNaN(temp)) {
          res = { heatEnergy: m * c_heat * temp, formula: 'Q = mcΔT' };
        }
        break;
      case 'specific-heat':
        if (!isNaN(Q) && !isNaN(m) && !isNaN(temp) && isNaN(c_heat)) {
          res = { specificHeat: Q / (m * temp), formula: 'c = Q/(mΔT)' };
        } else if (!isNaN(c_heat) && !isNaN(m) && !isNaN(temp) && isNaN(Q)) {
          res = { heatEnergy: m * c_heat * temp, formula: 'Q = mcΔT' };
        } else if (!isNaN(Q) && !isNaN(c_heat) && !isNaN(temp) && isNaN(m)) {
          res = { mass: Q / (c_heat * temp), formula: 'm = Q/(cΔT)' };
        } else if (!isNaN(Q) && !isNaN(m) && !isNaN(c_heat) && isNaN(temp)) {
          res = { temperatureChange: Q / (m * c_heat), formula: 'ΔT = Q/(mc)' };
        }
        break;
      case 'torque':
        // τ = r * F * sinθ
        if (!isNaN(r) && !isNaN(f) && !isNaN(ang)) {
          const rad = ang * (Math.PI / 180);
          res = { torque: r * f * Math.sin(rad), formula: 'τ = rFsinθ' };
        }
        break;
      case 'friction':
        // Ff = μ * Fn. mass for normal force Fn, force for frictional force
        if (!isNaN(mu) && !isNaN(m) && isNaN(f)) {
          res = { frictionForce: mu * m, formula: 'Ff = μFn' };
        } else if (!isNaN(f) && !isNaN(m) && m !== 0 && isNaN(mu)) {
          res = { staticFrictionCoefficient: f / m, formula: 'μ = Ff/Fn' };
        } else if (!isNaN(f) && !isNaN(mu) && mu !== 0 && (isNaN(m) || m === 0)) {
          res = { normalForce: f / mu, formula: 'Fn = Ff/μ' };
        }
        break;
      case 'angular-velocity':
        // ω = v/r or v = ωr
        if (!isNaN(v) && !isNaN(r) && r !== 0) {
          res = { angularVelocity: v / r, formula: 'ω = v/r' };
        } else if (!isNaN(omega) && !isNaN(r)) {
          res = { linearVelocity: omega * r, formula: 'v = ωr' };
        }
        break;
      case 'hookes-law':
        // F = kx
        if (!isNaN(k_spring) && !isNaN(d)) {
          res = { springForce: k_spring * d, potentialEnergy: 0.5 * k_spring * d * d, formula: 'F = kx, PE = ½kx²' };
        } else if (!isNaN(f) && !isNaN(k_spring) && k_spring !== 0) {
          res = { displacement: f / k_spring, formula: 'x = F/k' };
        } else if (!isNaN(f) && !isNaN(d) && d !== 0) {
          res = { springConstant: f / d, formula: 'k = F/x' };
        }
        break;
      case 'mass-energy':
        // E = mc^2
        if (!isNaN(m)) {
          res = { energy: m * SPEED_OF_LIGHT * SPEED_OF_LIGHT, formula: 'E = mc²' };
        } else if (!isNaN(Q) && Q > 0) {
          res = { massEquivalent: Q / (SPEED_OF_LIGHT * SPEED_OF_LIGHT), formula: 'm = E/c²' };
        }
        break;
      case 'half-life':
        // N(t) = N0 * (1/2)^(t / t1/2)
        if (!isNaN(n_0) && !isNaN(t) && !isNaN(h_life) && h_life > 0) {
          res = { remainingAmount: n_0 * Math.pow(0.5, t / h_life), formula: 'N(t) = N₀(½)^(t/t½)' };
        }
        break;
      case 'escape-velocity':
        // ve = sqrt(2GM/R)
        if (!isNaN(m) && !isNaN(r) && r > 0) {
          res = { escapeVelocity: Math.sqrt((2 * G_CONSTANT * m) / r), formula: 'vₑ = √(2GM/R)' };
        }
        break;
    }
    setResult(res);
  };

  const reset = () => {
    setMass(''); setAcceleration(''); setVelocity(''); setHeight('');
    setDistance(''); setTime(''); setForce(''); setAngle(''); setRadius('');
    setVolume(''); setArea(''); setPressure(''); setTemperature(''); setMoles('');
    setFrequency(''); setWavelength(''); setHeat(''); setSpecificHeat('');
    setCoefficient(''); setAngularVelocity('');
    setSpringConstant(''); setHalfLifeTime(''); setInitialAmount('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
        {[
          { id: 'force', label: 'Force' },
          { id: 'momentum', label: 'Momentum' },
          { id: 'kinetic-energy', label: 'KE' },
          { id: 'potential-energy', label: 'PE' },
          { id: 'work-power', label: 'Work/Power' },
          { id: 'free-fall', label: 'Free Fall' },
          { id: 'projectile-motion', label: 'Projectile' },
          { id: 'centripetal-force', label: 'Centripetal' },
          { id: 'density', label: 'Density' },
          { id: 'pressure', label: 'Pressure' },
          { id: 'buoyancy', label: 'Buoyancy' },
          { id: 'gas-laws', label: 'Gas Laws' },
          { id: 'wavelength-frequency', label: 'Wave/Freq' },
          { id: 'snells-law', label: 'Snell\'s Law' },
          { id: 'doppler-effect', label: 'Doppler' },
          { id: 'heat-transfer', label: 'Heat' },
          { id: 'specific-heat', label: 'Spec Heat' },
          { id: 'torque', label: 'Torque' },
          { id: 'friction', label: 'Friction' },
          { id: 'angular-velocity', label: 'Ang Velocity' },
          { id: 'hookes-law', label: 'Hooke\'s Law' },
          { id: 'mass-energy', label: 'E = mc²' },
          { id: 'half-life', label: 'Half-Life' },
          { id: 'escape-velocity', label: 'Escape Velocity' }
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id as PhysicsMode); setResult(null); }}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              mode === m.id 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' 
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
            {(mode === 'force' || mode === 'momentum' || mode === 'kinetic-energy' || mode === 'potential-energy' || mode === 'centripetal-force' || mode === 'density' || mode === 'heat-transfer' || mode === 'specific-heat' || mode === 'friction' || mode === 'mass-energy' || mode === 'escape-velocity' || mode === 'hookes-law') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'friction' ? 'Normal Force (F_n in N)' : mode === 'escape-velocity' ? 'Celestial Body Mass (kg)' : mode === 'hookes-law' ? 'Spring Force (F in N)' : 'Mass (kg)'}
                </label>
                <input
                  type="number"
                  value={mode === 'hookes-law' ? force : mass}
                  onChange={(e) => mode === 'hookes-law' ? setForce(e.target.value) : setMass(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-mono"
                  placeholder={mode === 'mass-energy' ? 'e.g. 1' : mode === 'escape-velocity' ? 'e.g. 5.97e24' : 'e.g. 10'}
                />
              </div>
            )}

            {(mode === 'density' || mode === 'buoyancy' || mode === 'gas-laws' || mode === 'snells-law' || mode === 'hookes-law') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'snells-law' ? 'Refractive Index n1 (Source)' : mode === 'hookes-law' ? 'Spring Constant (k in N/m)' : 'Volume (V in m³)'}
                </label>
                <input
                  type="number"
                  value={mode === 'snells-law' ? mass : mode === 'hookes-law' ? springConstant : volume}
                  onChange={(e) => mode === 'snells-law' ? setMass(e.target.value) : mode === 'hookes-law' ? setSpringConstant(e.target.value) : setVolume(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-mono"
                  placeholder={mode === 'snells-law' ? 'e.g. 1.0' : mode === 'hookes-law' ? 'e.g. 500' : 'e.g. 0.5'}
                />
              </div>
            )}

            {(mode === 'buoyancy' || mode === 'snells-law') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'snells-law' ? 'Refractive Index n2 (Target)' : 'Fluid Density (ρ in kg/m³)'}
                </label>
                <input
                  type="number"
                  value={mode === 'snells-law' ? volume : mass}
                  onChange={(e) => mode === 'snells-law' ? setVolume(e.target.value) : setMass(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-mono"
                  placeholder={mode === 'snells-law' ? 'Leave empty to solve' : 'e.g. 1000'}
                />
              </div>
            )}

            {(mode === 'pressure' || mode === 'gas-laws') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Pressure (P in Pa)</label>
                <input
                  type="number"
                  value={pressure}
                  onChange={(e) => setPressure(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-mono"
                  placeholder="e.g. 101325"
                />
              </div>
            )}

            {(mode === 'pressure' || mode === 'snells-law') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'snells-law' ? 'Refracted Angle θ2 (°)' : 'Surface Area (A in m²)'}
                </label>
                <input
                  type="number"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono"
                  placeholder={mode === 'snells-law' ? 'Leave empty to solve' : 'e.g. 2'}
                />
              </div>
            )}

            {mode === 'gas-laws' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Amount (n in moles)</label>
                  <input type="number" value={moles} onChange={e => setMoles(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 1" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Temperature (T in K)</label>
                  <input type="number" value={temperature} onChange={e => setTemperature(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 298" />
                </div>
              </>
            )}

            {(mode === 'heat-transfer' || mode === 'specific-heat') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Temperature Change (ΔT in K)</label>
                <input type="number" value={temperature} onChange={e => setTemperature(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 10" />
              </div>
            )}

            {(mode === 'force' || mode === 'pressure' || mode === 'doppler-effect' || mode === 'friction' || mode === 'hookes-law') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'pressure' ? 'Total Applied Force (F in N)' : mode === 'doppler-effect' ? 'Observer Velocity (v_o in m/s)' : mode === 'friction' ? 'Frictional Force (F_f in N)' : mode === 'hookes-law' ? 'Spring Force (F in N)' : 'Acceleration (a in m/s²)'}
                </label>
                <input
                  type="number"
                  value={force}
                  onChange={(e) => setForce(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-mono"
                  placeholder={mode === 'friction' || mode === 'hookes-law' ? 'Leave empty to solve' : 'e.g. 10'}
                />
              </div>
            )}

            {(mode === 'momentum' || mode === 'kinetic-energy' || mode === 'projectile-motion' || mode === 'centripetal-force' || mode === 'doppler-effect' || mode === 'angular-velocity') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'projectile-motion' ? 'Initial Velocity (v_0 in m/s)' : mode === 'doppler-effect' ? 'Source Velocity (v_s in m/s)' : 'Velocity (v in m/s)'}
                </label>
                <input
                  type="number"
                  value={velocity}
                  onChange={(e) => setVelocity(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-mono"
                  placeholder="e.g. 25"
                />
              </div>
            )}

            {mode === 'doppler-effect' && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Source Frequency (f_s in Hz)</label>
                <input type="number" value={mass} onChange={e => setMass(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 440" />
              </div>
            )}

            {(mode === 'wavelength-frequency') && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Frequency (f in Hz)</label>
                  <input type="number" value={frequency} onChange={e => setFrequency(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 5e14" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Wavelength (λ in m)</label>
                  <input type="number" value={wavelength} onChange={e => setWavelength(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 6e-7" />
                </div>
              </>
            )}

            {(mode === 'specific-heat' || mode === 'mass-energy') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'mass-energy' ? 'Total Energy (E in J)' : 'Heat Energy (Q in J)'}
                </label>
                <input type="number" value={heat} onChange={e => setHeat(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder={mode === 'mass-energy' ? 'Leave empty for E=mc²' : 'e.g. 1000'} />
              </div>
            )}

            {(mode === 'heat-transfer' || mode === 'specific-heat') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Specific Heat Capacity (c in J/kg·K)</label>
                <input type="number" value={specificHeat} onChange={e => setSpecificHeat(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 4184" />
              </div>
            )}

            {mode === 'friction' && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Friction Coefficient (μ)</label>
                <input type="number" value={coefficient} onChange={e => setCoefficient(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="Leave empty to solve" />
              </div>
            )}

            {mode === 'angular-velocity' && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Angular Velocity (ω in rad/s)</label>
                <input type="number" value={angularVelocity} onChange={e => setAngularVelocity(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 3.14" />
              </div>
            )}

            {mode === 'half-life' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Initial Amount (N₀)</label>
                  <input type="number" value={initialAmount} onChange={e => setInitialAmount(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Half-Life Period (t½)</label>
                  <input type="number" value={halfLifeTime} onChange={e => setHalfLifeTime(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 5730" />
                </div>
              </>
            )}

            {mode === 'potential-energy' && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Height (h in m)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-mono"
                  placeholder="e.g. 5"
                />
              </div>
            )}

            {(mode === 'work-power' || mode === 'torque' || mode === 'hookes-law') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'torque' ? 'Lever Arm Distance (r in m)' : mode === 'hookes-law' ? 'Displacement (x in m)' : 'Distance (d in m)'}
                </label>
                <input 
                  type="number" 
                  value={mode === 'torque' ? radius : mode === 'hookes-law' ? distance : distance} 
                  onChange={e => mode === 'torque' ? setRadius(e.target.value) : mode === 'hookes-law' ? setDistance(e.target.value) : setDistance(e.target.value)} 
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" 
                  placeholder={mode === 'hookes-law' ? 'Leave empty to solve' : 'e.g. 10'} 
                />
              </div>
            )}

            {(mode === 'work-power' || mode === 'free-fall' || mode === 'half-life') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">{mode === 'half-life' ? 'Total Time Elapsed (t)' : 'Time (t in s)'}</label>
                <input
                  type="number"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-mono"
                  placeholder={mode === 'half-life' ? 'e.g. 1000' : 'e.g. 2'}
                />
              </div>
            )}

            {(mode === 'projectile-motion' || mode === 'torque' || mode === 'snells-law') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'torque' ? 'Angle between Force and Lever Arm θ (°)' : mode === 'snells-law' ? 'Angle of Incidence θ1 (°)' : 'Launch Angle θ (°)'}
                </label>
                <input type="number" value={angle} onChange={e => setAngle(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder="e.g. 45" />
              </div>
            )}

            {(mode === 'centripetal-force' || mode === 'angular-velocity' || mode === 'escape-velocity') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">{mode === 'escape-velocity' ? 'Celestial Body Radius (R in m)' : 'Radius (r in m)'}</label>
                <input type="number" value={radius} onChange={e => setRadius(e.target.value)} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono" placeholder={mode === 'escape-velocity' ? 'e.g. 6.37e6' : 'e.g. 2'} />
              </div>
            )}

            <div className="flex gap-3 pt-4 font-mono">
              <button
                onClick={calculate}
                className="flex-1 bg-orange-600 hover:bg-orange-500 text-white py-3 rounded-xl font-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-900/20"
              >
                <Calculator size={20} />
                CALC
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
                 <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em] mb-2 block">
                   Formula: {result.formula}
                 </span>
                 <div className="grid grid-cols-1 gap-4 mt-6">
                    {Object.entries(result).filter(([k]) => k !== 'formula').map(([key, val]: [string, any]) => (
                      <div key={key} className="p-4 bg-orange-500/5 rounded-2xl border border-orange-500/10">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <div className="text-4xl md:text-5xl font-mono font-black text-white">
                          {typeof val === 'number' ? 
                            (Math.abs(val) < 0.0001 || Math.abs(val) > 1e10 ? val.toExponential(4) : val.toFixed(4).replace(/\.?0+$/, '')) 
                            : val}
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/5 rounded-2xl p-8 text-center bg-white/[0.01]">
              <Zap size={48} className="mb-4 opacity-10" />
              <p className="text-xs uppercase tracking-[0.1em] font-medium max-w-[200px]">
                Input physical quantities to solve for Force, Energy, or Motion
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhysicsCalculators;
