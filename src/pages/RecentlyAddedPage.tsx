import { Link } from 'react-router-dom';
import { CATEGORIES, TOOL_NAMES } from '../data/categories';
import { Icon } from '../components/ui/Icon';
import { ChevronRight, Calendar, Zap, Star } from 'lucide-react';
import { motion } from 'motion/react';

// For demonstration, let's pick some "recent" tools from our data
const RECENT_TOOLS = [
  { name: 'Significant Figures Rounding', category: 'math', date: '2024-05-10', desc: 'Precision tools for scientific data processing.' },
  { name: 'Standard Notation Calculator', category: 'math', date: '2024-05-09', desc: 'Convert words and scientific form to standard digits.' },
  { name: 'Check Writing Calculator', category: 'math', date: '2024-05-08', desc: 'Generate precise legal language for physical checks.' },
  { name: 'Lattice Multiplication', category: 'math', date: '2024-05-07', desc: 'Visual grid method for multi-digit multiplication.' },
  { name: 'Math Equation Solver', category: 'math', date: '2024-05-06', desc: 'Step-by-step linear equation processing.' },
  { name: 'Absolute Difference Calculator', category: 'math', date: '2024-05-05', desc: 'Calculate the Euclidean distance between points.' },
];

export default function RecentlyAddedPage() {
  return (
    <div className="pb-20">
      <div className="bg-slate-900 py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-500/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Zap className="text-white" />
            </div>
            <h1 className="text-5xl font-black">Recently Added</h1>
          </div>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
            Our library expands weekly. Explore the latest high-precision tools added to the CalcNova ecosystem.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-10 relative">
        <div className="flex flex-col gap-6">
          {RECENT_TOOLS.map((tool, idx) => {
            const cat = CATEGORIES.find(c => c.id === tool.category);
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="card flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-8 hover:border-emerald-500 transition-all group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-[var(--color-primary)] group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-sm">
                    <Icon name={cat?.icon || 'Calculator'} className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-2xl font-black text-slate-800">{tool.name}</h3>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase rounded tracking-widest">New</span>
                    </div>
                    <p className="text-slate-500 mb-2">{tool.desc}</p>
                    <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                       <span className="flex items-center gap-1"><Calendar size={14} /> Added {tool.date}</span>
                       <span className="flex items-center gap-1 uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded text-[var(--color-accent)]">{cat?.name}</span>
                    </div>
                  </div>
                </div>

                <Link 
                  to={`/calculators/${tool.name.toLowerCase().replace(/ /g, '-')}`}
                  className="btn-primary whitespace-nowrap flex items-center gap-2 group-hover:px-10 transition-all"
                >
                  Launch Tool <ChevronRight size={18} />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
            <div className="inline-flex flex-col items-center p-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                <Star className="text-yellow-500 mb-4" size={32} />
                <h4 className="text-xl font-bold mb-2">Need a specific tool?</h4>
                <p className="text-slate-500 mb-6 max-w-sm">We build custom precision calculators based on user requests. Tell us what you're working on.</p>
                <Link to="/contact" className="text-[var(--color-accent)] font-black uppercase tracking-widest border-b-2 border-[var(--color-accent)] pb-1 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all">Request a Calculator</Link>
            </div>
        </div>
      </div>
    </div>
  );
}
