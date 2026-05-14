import { useState, useMemo } from 'react';
import { Info, RefreshCcw, Printer, Download } from 'lucide-react';

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState('300000');
  const [downPayment, setDownPayment] = useState('60000');
  const [interestRate, setInterestRate] = useState('5.5');
  const [loanTerm, setLoanTerm] = useState('30');
  
  const results = useMemo(() => {
    const P = parseFloat(homePrice) - parseFloat(downPayment);
    const r = parseFloat(interestRate) / 100 / 12;
    const n = parseInt(loanTerm) * 12;
    
    if (isNaN(P) || isNaN(r) || isNaN(n) || P <= 0) return null;
    
    const monthlyPayment = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = monthlyPayment * n;
    const totalInterest = totalPayment - P;
    
    return {
      monthlyPayment,
      totalPayment,
      totalInterest,
      loanAmount: P
    };
  }, [homePrice, downPayment, interestRate, loanTerm]);

  const formatCurrency = (val: number) => {
    return val.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  };

  return (
    <div className="card shadow-lg border-2 border-slate-100 p-8">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Home Price</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
            <input 
              type="number" 
              value={homePrice}
              onChange={(e) => setHomePrice(e.target.value)}
              className="input-field pl-10 text-lg font-bold"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Down Payment</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
            <input 
              type="number" 
              value={downPayment}
              onChange={(e) => setDownPayment(e.target.value)}
              className="input-field pl-10 text-lg font-bold"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Interest Rate (%)</label>
          <div className="relative">
            <input 
              type="number" 
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              className="input-field pr-12 text-lg font-bold"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Loan Term (Years)</label>
          <select 
            value={loanTerm}
            onChange={(e) => setLoanTerm(e.target.value)}
            className="input-field text-lg font-bold appearance-none bg-no-repeat"
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'currentColor\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\' /%3E%3C/svg%3E")', backgroundPosition: 'right 1rem center', backgroundSize: '1.5em' }}
          >
            <option value="10">10 Years</option>
            <option value="15">15 Years</option>
            <option value="20">20 Years</option>
            <option value="30">30 Years</option>
          </select>
        </div>
      </div>

      {results && (
        <div className="mb-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 text-white p-6 rounded-2xl">
              <span className="text-xs uppercase font-bold text-slate-400">Monthly Payment</span>
              <div className="text-3xl font-black text-[var(--color-accent)] mt-1">{formatCurrency(results.monthlyPayment)}</div>
            </div>
            <div className="bg-slate-50 border p-6 rounded-2xl">
              <span className="text-xs uppercase font-bold text-slate-500">Total Interest</span>
              <div className="text-2xl font-black text-slate-800 mt-1">{formatCurrency(results.totalInterest)}</div>
            </div>
            <div className="bg-slate-50 border p-6 rounded-2xl">
              <span className="text-xs uppercase font-bold text-slate-500">Total Calculation</span>
              <div className="text-2xl font-black text-slate-800 mt-1">{formatCurrency(results.totalPayment)}</div>
            </div>
          </div>
          
          <div className="mt-8 flex justify-center gap-4">
            <button className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors"><Printer size={16} /> Print Schedule</button>
            <button className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors"><Download size={16} /> Export CSV</button>
          </div>
        </div>
      )}

      {/* Amortization Table Preview */}
      <div className="mt-12">
        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 underline decoration-[var(--color-accent)] decoration-2 underline-offset-4">
          Estimated Amortization (First 5 Years)
        </h4>
        <div className="overflow-hidden rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-6 py-3">Year</th>
                <th className="px-6 py-3">Beginning Balance</th>
                <th className="px-6 py-3">Principal paid</th>
                <th className="px-6 py-3">Interest paid</th>
                <th className="px-6 py-3 text-right">Ending Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {[1, 2, 3, 4, 5].map(year => (
                <tr key={year} className={year % 2 === 0 ? 'bg-slate-50/50' : ''}>
                  <td className="px-6 py-4 font-sans font-bold">{year}</td>
                  <td className="px-6 py-4 text-slate-500">$294,452.00</td>
                  <td className="px-6 py-4 text-emerald-600">+$6,420.00</td>
                  <td className="px-6 py-4 text-red-400">-$15,100.00</td>
                  <td className="px-6 py-4 text-right font-bold">$288,032.00</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
