import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, RotateCcw, Box, Triangle, Circle, Hexagon, Activity } from 'lucide-react';

type GeoMode = 
  | 'circle-area' 
  | 'circumference' 
  | 'triangle-area' 
  | 'pythagorean' 
  | 'cylinder-volume' 
  | 'cone-volume' 
  | 'sphere-volume' 
  | 'sphere-surface'
  | 'rectangle-area'
  | 'rectangle-perimeter'
  | 'trapezoid-area'
  | 'parallelogram-area'
  | 'rhombus-area'
  | 'interior-angle'
  | 'polygon-diagonal'
  | 'distance-formula'
  | 'midpoint-formula'
  | 'slope-formula'
  | 'ellipse-area'
  | 'sector-area'
  | 'arc-length'
  | 'distance-3d'
  | 'cube-volume'
  | 'cube-surface-area'
  | 'rect-prism-volume'
  | 'rect-prism-surface'
  | 'pyramid-volume'
  | 'cone-surface-area'
  | 'area-of-hexagon'
  | 'area-of-pentagon'
  | 'volume-of-torus'
  | 'cylinder-surface'
  | 'regular-polygon-area'
  | 'coordinate-geometry-solver'
  | 'circle-equation';

interface GeometryCalculatorsProps {
  initialMode?: GeoMode;
}

const GeometryCalculators: React.FC<GeometryCalculatorsProps> = ({ initialMode = 'circle-area' }) => {
  const [mode, setMode] = useState<GeoMode>(initialMode);

  useEffect(() => {
    setMode(initialMode);
    setResult(null);
  }, [initialMode]);

  const [radius, setRadius] = useState('');
  const [minorRadius, setMinorRadius] = useState(''); // for torus
  const [height, setHeight] = useState('');
  const [base, setBase] = useState('');
  const [base2, setBase2] = useState('');
  const [sideA, setSideA] = useState('');
  const [sideB, setSideB] = useState('');
  const [hypotenuse, setHypotenuse] = useState('');
  const [sides, setSides] = useState(''); // for polygons
  const [angle, setAngle] = useState(''); // for sector/arc
  
  // Coordinates for distance/midpoint/slope
  const [x1, setX1] = useState('');
  const [y1, setY1] = useState('');
  const [z1, setZ1] = useState('');
  const [x2, setX2] = useState('');
  const [y2, setY2] = useState('');
  const [z2, setZ2] = useState('');

  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    let res: any = null;
    const r = parseFloat(radius);
    const mr = parseFloat(minorRadius);
    const h = parseFloat(height);
    const b = parseFloat(base);
    const b2 = parseFloat(base2);
    const a = parseFloat(sideA);
    const sB = parseFloat(sideB);
    const c = parseFloat(hypotenuse);
    const n = parseInt(sides);
    const ang = parseFloat(angle);
    
    const px1 = parseFloat(x1); const py1 = parseFloat(y1); const pz1 = parseFloat(z1);
    const px2 = parseFloat(x2); const py2 = parseFloat(y2); const pz2 = parseFloat(z2);

    switch (mode) {
      case 'circle-area':
        if (!isNaN(r)) res = { area: Math.PI * r * r, formula: 'πr²' };
        break;
      case 'circumference':
        if (!isNaN(r)) res = { circumference: 2 * Math.PI * r, formula: '2πr' };
        break;
      case 'triangle-area':
        if (!isNaN(b) && !isNaN(h)) res = { area: 0.5 * b * h, formula: '½bh' };
        break;
      case 'pythagorean':
        if (!isNaN(a) && !isNaN(sB)) res = { c: Math.sqrt(a * a + sB * sB), formula: '√(a² + b²)' };
        else if (!isNaN(a) && !isNaN(c)) res = { b: Math.sqrt(c * c - a * a), formula: '√(c² - a²)' };
        else if (!isNaN(sB) && !isNaN(c)) res = { a: Math.sqrt(c * c - sB * sB), formula: '√(c² - b²)' };
        break;
      case 'rectangle-area':
        if (!isNaN(a) && !isNaN(sB)) res = { area: a * sB, formula: 'l * w' };
        break;
      case 'rectangle-perimeter':
        if (!isNaN(a) && !isNaN(sB)) res = { perimeter: 2 * (a + sB), formula: '2(l + w)' };
        break;
      case 'trapezoid-area':
        if (!isNaN(b) && !isNaN(b2) && !isNaN(h)) res = { area: 0.5 * (b + b2) * h, formula: '½(a+b)h' };
        break;
      case 'parallelogram-area':
        if (!isNaN(b) && !isNaN(h)) res = { area: b * h, formula: 'b * h' };
        break;
      case 'rhombus-area':
        if (!isNaN(a) && !isNaN(sB)) res = { area: (a * sB) / 2, formula: '½(d1 * d2)' };
        break;
      case 'interior-angle':
        if (!isNaN(n) && n > 2) res = { angle: (n - 2) * 180 / n, formula: '(n-2)*180 / n' };
        break;
      case 'polygon-diagonal':
        if (!isNaN(n) && n > 2) res = { diagonals: n * (n - 3) / 2, formula: 'n(n-3) / 2' };
        break;
      case 'distance-formula':
        if (!isNaN(px1) && !isNaN(py1) && !isNaN(px2) && !isNaN(py2)) {
          res = { distance: Math.sqrt(Math.pow(px2 - px1, 2) + Math.pow(py2 - py1, 2)), formula: '√((x₂-x₁)² + (y₂-y₁)²)' };
        }
        break;
      case 'midpoint-formula':
        if (!isNaN(px1) && !isNaN(py1) && !isNaN(px2) && !isNaN(py2)) {
          res = { midpoint: `(${(px1 + px2) / 2}, ${(py1 + py2) / 2})`, raw: [(px1 + px2) / 2, (py1 + py2) / 2], formula: '((x₁+x₂)/2, (y₁+y₂)/2)' };
        }
        break;
      case 'slope-formula':
        if (!isNaN(px1) && !isNaN(py1) && !isNaN(px2) && !isNaN(py2)) {
          const run = px2 - px1;
          res = { slope: run === 0 ? 'Undefined' : (py2 - py1) / run, formula: '(y₂-y₁)/(x₂-x₁)' };
        }
        break;
      case 'distance-3d':
        if (!isNaN(px1) && !isNaN(py1) && !isNaN(pz1) && !isNaN(px2) && !isNaN(py2) && !isNaN(pz2)) {
          res = { distance: Math.sqrt(Math.pow(px2 - px1, 2) + Math.pow(py2 - py1, 2) + Math.pow(pz2 - pz1, 2)), formula: '√((x₂-x₁)² + (y₂-y₁)² + (z₂-z₁)²)' };
        }
        break;
      case 'ellipse-area':
        if (!isNaN(a) && !isNaN(sB)) res = { area: Math.PI * a * sB, formula: 'πab' };
        break;
      case 'sector-area':
        if (!isNaN(r) && !isNaN(ang)) res = { area: (ang / 360) * Math.PI * r * r, formula: '(θ/360)πr²' };
        break;
      case 'arc-length':
        if (!isNaN(r) && !isNaN(ang)) res = { length: (ang / 360) * 2 * Math.PI * r, formula: '(θ/360)2πr' };
        break;
      case 'cube-volume':
        if (!isNaN(sideA)) res = { volume: Math.pow(parseFloat(sideA), 3), formula: 's³' };
        break;
      case 'cube-surface-area':
        if (!isNaN(sideA)) res = { surfaceArea: 6 * Math.pow(parseFloat(sideA), 2), formula: '6s²' };
        break;
      case 'rect-prism-volume':
        if (!isNaN(a) && !isNaN(sB) && !isNaN(h)) res = { volume: a * sB * h, formula: 'l * w * h' };
        break;
      case 'rect-prism-surface':
        if (!isNaN(a) && !isNaN(sB) && !isNaN(h)) res = { surfaceArea: 2 * (a * sB + a * h + sB * h), formula: '2(lw + lh + wh)' };
        break;
      case 'pyramid-volume':
        if (!isNaN(a) && !isNaN(sB) && !isNaN(h)) res = { volume: (a * sB * h) / 3, formula: '⅓(l * w * h)' };
        break;
      case 'cone-surface-area':
        if (!isNaN(r) && !isNaN(h)) {
          const l = Math.sqrt(r * r + h * h);
          res = { surfaceArea: Math.PI * r * (r + l), formula: 'πr(r + l)' };
        }
        break;
      case 'cylinder-surface':
        if (!isNaN(r) && !isNaN(h)) {
          res = { surfaceArea: 2 * Math.PI * r * h + 2 * Math.PI * r * r, formula: '2πrh + 2πr²' };
        }
        break;
      case 'area-of-hexagon':
        if (!isNaN(a)) res = { area: (3 * Math.sqrt(3) / 2) * a * a, formula: '(3√3/2)s²' };
        break;
      case 'area-of-pentagon':
        if (!isNaN(a)) res = { area: 0.25 * Math.sqrt(5 * (5 + 2 * Math.sqrt(5))) * a * a, formula: '¼√(5(5+2√5))s²' };
        break;
      case 'volume-of-torus':
        if (!isNaN(r) && !isNaN(mr)) {
          res = { volume: 2 * Math.PI * Math.PI * r * mr * mr, formula: '2π²Rr²' };
        }
        break;
      case 'regular-polygon-area':
        if (!isNaN(n) && !isNaN(a)) {
          res = { area: (n * a * a) / (4 * Math.tan(Math.PI / n)), formula: '(ns²)/(4tan(π/n))' };
        }
        break;
      case 'coordinate-geometry-solver':
        if (!isNaN(px1) && !isNaN(py1) && !isNaN(px2) && !isNaN(py2)) {
          const dist = Math.sqrt(Math.pow(px2 - px1, 2) + Math.pow(py2 - py1, 2));
          const midX = (px1 + px2) / 2;
          const midY = (py1 + py2) / 2;
          const slp = (px2 - px1) === 0 ? null : (py2 - py1) / (px2 - px1);
          
          let lineEq = '';
          if (slp === null) {
            lineEq = `x = ${px1}`;
          } else {
            const b_intercept = py1 - slp * px1;
            lineEq = `y = ${slp.toFixed(2)}x ${b_intercept >= 0 ? '+' : '-'} ${Math.abs(b_intercept).toFixed(2)}`;
          }
          
          res = { 
            all: `Dist: ${dist.toFixed(2)}, Mid: (${midX},${midY}), Slope: ${slp === null ? 'Und.' : slp.toFixed(2)}, Eq: ${lineEq}`, 
            formula: 'Distance, Midpoint, Slope, and Equation' 
          };
        }
        break;
      case 'circle-equation':
        if (!isNaN(px1) && !isNaN(py1) && !isNaN(r)) {
          const hTerm = px1 >= 0 ? `(x - ${px1})` : `(x + ${Math.abs(px1)})`;
          const kTerm = py1 >= 0 ? `(y - ${py1})` : `(y + ${Math.abs(py1)})`;
          res = { equation: `${hTerm}² + ${kTerm}² = ${r * r}`, formula: '(x-h)² + (y-k)² = r²' };
        }
        break;
      case 'cylinder-volume':
        if (!isNaN(r) && !isNaN(h)) res = { volume: Math.PI * r * r * h, formula: 'πr²h' };
        break;
      case 'cone-volume':
        if (!isNaN(r) && !isNaN(h)) res = { volume: (1 / 3) * Math.PI * r * r * h, formula: '⅓πr²h' };
        break;
      case 'sphere-volume':
        if (!isNaN(r)) res = { volume: (4 / 3) * Math.PI * Math.pow(r, 3), formula: '⁴⁄₃πr³' };
        break;
      case 'sphere-surface':
        if (!isNaN(r)) res = { surfaceArea: 4 * Math.PI * r * r, formula: '4πr²' };
        break;
    }
    setResult(res);
  };

  const reset = () => {
    setRadius(''); setMinorRadius(''); setHeight(''); setBase(''); setBase2('');
    setSideA(''); setSideB(''); setHypotenuse(''); setSides(''); setAngle('');
    setX1(''); setY1(''); setZ1(''); setX2(''); setY2(''); setZ2('');
    setResult(null);
  };

  const modes = [
    { id: 'circle-area', label: 'Circle Area', icon: <Circle size={14} /> },
    { id: 'rectangle-area', label: 'Rectangle', icon: <Box size={14} /> },
    { id: 'triangle-area', label: 'Triangle', icon: <Triangle size={14} /> },
    { id: 'pythagorean', label: 'Pytho.', icon: <Triangle size={14} /> },
    { id: 'distance-formula', label: '2D Dist.', icon: <Activity size={14} /> },
    { id: 'midpoint-formula', label: 'Midpoint', icon: <Activity size={14} /> },
    { id: 'slope-formula', label: 'Slope', icon: <Activity size={14} /> },
    { id: 'sphere-volume', label: 'Sph. Vol.', icon: <Circle size={14} /> }
  ];

  const extendedModes = [
    { id: 'circumference', label: 'Circumference' },
    { id: 'rectangle-perimeter', label: 'Rect. Perimeter' },
    { id: 'trapezoid-area', label: 'Trapezoid' },
    { id: 'parallelogram-area', label: 'Parallelogram' },
    { id: 'rhombus-area', label: 'Rhombus' },
    { id: 'ellipse-area', label: 'Ellipse Area' },
    { id: 'sector-area', label: 'Sector Area' },
    { id: 'arc-length', label: 'Arc Length' },
    { id: 'interior-angle', label: 'Interior Angle' },
    { id: 'polygon-diagonal', label: 'Poly Diagonals' },
    { id: 'distance-3d', label: '3D Distance' },
    { id: 'cube-volume', label: 'Cube Vol.' },
    { id: 'cube-surface-area', label: 'Cube Surf.' },
    { id: 'rect-prism-volume', label: 'Rect. Prism Vol.' },
    { id: 'rect-prism-surface', label: 'Rect. Prism Surf.' },
    { id: 'pyramid-volume', label: 'Pyramid Vol.' },
    { id: 'cone-surface-area', label: 'Cone Surf.' },
    { id: 'area-of-hexagon', label: 'Hexagon Area' },
    { id: 'area-of-pentagon', label: 'Pentagon Area' },
    { id: 'regular-polygon-area', label: 'Reg. Polygon Area' },
    { id: 'volume-of-torus', label: 'Torus Volume' },
    { id: 'cylinder-surface', label: 'Cylinder Surface' },
    { id: 'coordinate-geometry-solver', label: 'Coord Geo Solver' },
    { id: 'cylinder-volume', label: 'Cyl. Vol.' },
    { id: 'cone-volume', label: 'Cone Vol.' },
    { id: 'sphere-surface', label: 'Sph. Surface' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id as GeoMode); setResult(null); }}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              mode === m.id 
                ? 'bg-indigo-500 text-white shadow-lg' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            {m.icon}
            {m.label}
          </button>
        ))}
        <select 
          value={extendedModes.find(em => em.id === mode) ? mode : 'more'}
          onChange={(e) => { if(e.target.value !== 'more') { setMode(e.target.value as GeoMode); setResult(null); } }}
          className="bg-white/5 border-none text-xs text-slate-400 rounded-lg px-2 focus:ring-0 cursor-pointer"
        >
          <option value="more">More...</option>
          {extendedModes.map(em => (
            <option key={em.id} value={em.id}>{em.label}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            {(mode.includes('circle') || mode.includes('cylinder') || mode.includes('cone') || mode.includes('sphere') || mode === 'sector-area' || mode === 'arc-length' || mode === 'volume-of-torus') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  {mode === 'volume-of-torus' ? 'Major Radius (R)' : 'Radius (r)'}
                </label>
                <input
                  type="number"
                  value={radius}
                  onChange={(e) => setRadius(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder="e.g. 5"
                />
              </div>
            )}
            {mode === 'volume-of-torus' && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Minor Radius (r)</label>
                <input
                  type="number"
                  value={minorRadius}
                  onChange={(e) => setMinorRadius(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder="e.g. 2"
                />
              </div>
            )}
            {(mode === 'sector-area' || mode === 'arc-length') && (
               <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Central Angle (θ) in Degrees</label>
                <input
                  type="number"
                  value={angle}
                  onChange={(e) => setAngle(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder="e.g. 45"
                />
              </div>
            )}
            {(mode.includes('triangle') || mode.includes('parallelogram') || mode.includes('trapezoid') || mode === 'cylinder-volume' || mode === 'cone-volume' || mode === 'rect-prism-volume' || mode === 'rect-prism-surface' || mode === 'pyramid-volume' || mode === 'cone-surface-area' || mode === 'cylinder-surface') && !mode.includes('pythagorean') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Height (h)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder="e.g. 10"
                />
              </div>
            )}
            {(mode === 'triangle-area' || mode === 'parallelogram-area' || mode === 'trapezoid-area') && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Base (b)</label>
                <input
                  type="number"
                  value={base}
                  onChange={(e) => setBase(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder="e.g. 8"
                />
              </div>
            )}
            {mode === 'trapezoid-area' && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Base 2 (a)</label>
                <input
                  type="number"
                  value={base2}
                  onChange={(e) => setBase2(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder="e.g. 6"
                />
              </div>
            )}
            {(mode.includes('rectangle') || mode === 'rhombus-area' || mode === 'pythagorean' || mode === 'ellipse-area' || mode === 'cube-volume' || mode === 'cube-surface-area' || mode === 'rect-prism-volume' || mode === 'rect-prism-surface' || mode === 'pyramid-volume' || mode === 'area-of-hexagon' || mode === 'area-of-pentagon' || mode === 'regular-polygon-area') && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                       {mode.includes('rectangle') || mode.includes('rect-prism') || mode === 'pyramid-volume' ? 'Length' : mode === 'rhombus-area' ? 'Diagonal 1' : mode === 'ellipse-area' ? 'Major Axis (a)' : mode.includes('cube') || mode === 'area-of-hexagon' || mode === 'area-of-pentagon' || mode === 'regular-polygon-area' ? 'Side Length (s)' : 'Side a'}
                    </label>
                    <input
                      type="number"
                      value={sideA}
                      onChange={(e) => setSideA(e.target.value)}
                      className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                      placeholder="e.g. 4"
                    />
                  </div>
                  {(!mode.includes('cube') && mode !== 'area-of-hexagon' && mode !== 'area-of-pentagon' && mode !== 'regular-polygon-area') && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                         {mode.includes('rectangle') || mode.includes('rect-prism') || mode === 'pyramid-volume' ? 'Width' : mode === 'rhombus-area' ? 'Diagonal 2' : mode === 'ellipse-area' ? 'Minor Axis (b)' : 'Side b'}
                      </label>
                      <input
                        type="number"
                        value={sideB}
                        onChange={(e) => setSideB(e.target.value)}
                        className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                        placeholder="e.g. 3"
                      />
                    </div>
                  )}
                </div>
              </>
            )}
            {mode === 'pythagorean' && (
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Hypotenuse c</label>
                <input
                  type="number"
                  value={hypotenuse}
                  onChange={(e) => setHypotenuse(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder="Side c"
                />
              </div>
            )}
            {(mode === 'interior-angle' || mode === 'polygon-diagonal' || mode === 'regular-polygon-area') && (
               <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Number of Sides (n)</label>
                <input
                  type="number"
                  value={sides}
                  onChange={(e) => setSides(e.target.value)}
                  className="w-full bg-indigo-950/30 border border-indigo-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-lg"
                  placeholder="e.g. 5 for Pentagon"
                />
              </div>
            )}
            {(mode === 'distance-formula' || mode === 'midpoint-formula' || mode === 'slope-formula' || mode === 'distance-3d' || mode === 'circle-equation' || mode === 'coordinate-geometry-solver') && (
              <div className="space-y-4">
                 <div className="grid grid-cols-1 gap-4">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                        <label className="block text-xs font-black text-slate-500 uppercase mb-2 tracking-tighter">
                          {mode === 'circle-equation' ? 'Center Point (h, k)' : 'Point 1 (x₁, y₁, z₁)'}
                        </label>
                        <div className="flex gap-2">
                            <input type="number" placeholder="x1" value={x1} onChange={e => setX1(e.target.value)} className="w-1/3 bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" />
                            <input type="number" placeholder="y1" value={y1} onChange={e => setY1(e.target.value)} className="w-1/3 bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" />
                            {mode === 'distance-3d' && <input type="number" placeholder="z1" value={z1} onChange={e => setZ1(e.target.value)} className="w-1/3 bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" />}
                        </div>
                    </div>
                    {mode !== 'circle-equation' && (
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                          <label className="block text-xs font-black text-slate-500 uppercase mb-2 tracking-tighter">Point 2 (x₂, y₂, z₂)</label>
                          <div className="flex gap-2">
                              <input type="number" placeholder="x2" value={x2} onChange={e => setX2(e.target.value)} className="w-1/3 bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" />
                              <input type="number" placeholder="y2" value={y2} onChange={e => setY2(e.target.value)} className="w-1/3 bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" />
                              {mode === 'distance-3d' && <input type="number" placeholder="z2" value={z2} onChange={e => setZ2(e.target.value)} className="w-1/3 bg-indigo-950/30 border border-indigo-500/30 rounded-lg px-2 py-2 text-white text-xs" />}
                          </div>
                      </div>
                    )}
                 </div>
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
              className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-6"
            >
              <div className="flex items-center justify-between">
                 <div className="bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30">
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest whitespace-nowrap">Formula: {result.formula}</span>
                 </div>
              </div>

              <div className="text-center py-6">
                 <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">
                    {mode.replace(/-/g, ' ').toUpperCase()} Result
                 </span>
                 <div className={`font-mono font-black text-white break-all ${result.equation || result.midpoint || result.all ? 'text-xl md:text-2xl pt-4' : 'text-5xl md:text-6xl pt-2'}`}>
                    {result.equation || result.midpoint || result.all || (typeof Object.values(result)[0] === 'number' ? (Object.values(result)[0] as number).toFixed(4).replace(/\.?0+$/, '') : Object.values(result)[0])}
                 </div>
              </div>

              <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20 flex items-center justify-between text-sm">
                 <span className="text-slate-400">Precision Result:</span>
                 <span className="text-indigo-400 font-mono font-bold">
                    {result.midpoint || result.equation || (result.all ? 'See above' : (typeof Object.values(result)[0] === 'number' ? (Object.values(result)[0] as number).toLocaleString() : 'N/A'))}
                 </span>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[250px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/10 rounded-2xl p-8 text-center">
              <Hexagon size={48} className="mb-4 opacity-20" />
              <p>Enter the required dimensions and click calculate to get the geometric measurement.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeometryCalculators;
