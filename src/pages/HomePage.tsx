import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Star, TrendingUp, Zap } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import StandardCalculator from '../components/ui/StandardCalculator';
import { Icon } from '../components/ui/Icon';

const POPULAR_TOOLS = [
  { name: 'Mortgage Calculator', slug: 'mortgage-calculator', icon: 'Home' },
  { name: 'BMI Calculator', slug: 'bmi-calculator', icon: 'User' },
  { name: 'Percentage Calculator', slug: 'percentage-calculator', icon: 'Percent' },
  { name: 'Scientific Calculator', slug: 'scientific-calculator', icon: 'Calculator' },
  { name: 'Compound Interest', slug: 'compound-interest-calculator', icon: 'TrendingUp' },
  { name: 'Age Calculator', slug: 'age-calculator', icon: 'Calendar' },
  { name: 'GPA Calculator', slug: 'gpa-calculator', icon: 'GraduationCap' },
  { name: 'Unit Converter', slug: 'unit-converter', icon: 'ArrowLeftRight' },
];

export default function HomePage() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--color-accent)] rounded-full text-white text-xs font-bold mb-6">
              <Zap size={14} /> NEW: IP Subnet Calculator Now Live
            </div>
            <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-tight">
              Every Calculation. <span className="text-[var(--color-accent)]">Instantly.</span>
            </h1>
            <p className="text-xl text-slate-400 mb-8 max-w-xl">
              CalcNova is the world's most comprehensive library of precision tools. Over 500 calculators for math, finance, health, and beyond—all 100% free and easy to use.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/categories/math" className="btn-primary px-8">Explores 500+ Tools</Link>
              <Link to="/about" className="btn-secondary border-slate-700 text-white hover:bg-slate-800 px-8">Learn Our Standards</Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <StandardCalculator />
          </motion.div>
        </div>
      </section>

      {/* Ad Slot - Leaderboard */}
      <div className="ad-slot ad-leaderboard -mt-12 shadow-lg rounded-xl z-10 bg-[#F0F0F0]">
        Advertisement
      </div>

      {/* Popular Calculators */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black flex items-center gap-2">
              <Star className="text-yellow-500 fill-yellow-500" /> Popular Calculators
            </h2>
            <p className="text-slate-500 mt-2">Tools used by millions of users every month.</p>
          </div>
          <Link to="/" className="text-[var(--color-accent)] font-bold flex items-center gap-1 group">
            View Ranking <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {POPULAR_TOOLS.map((tool, idx) => (
            <Link 
              key={idx} 
              to={`/calculators/${tool.slug}`}
              className="card flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-[var(--color-primary)] mb-4 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all">
                <Icon name={tool.icon} />
              </div>
              <h3 className="font-bold">{tool.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Recently Added Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black flex items-center gap-2">
                <Zap className="text-emerald-500 fill-emerald-500" /> Recently Added
              </h2>
              <p className="text-slate-500 mt-2">The latest precision tools added to our library.</p>
            </div>
            <Link to="/recently-added" className="text-emerald-600 font-bold flex items-center gap-1 group">
              View All New <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/calculators/standard-notation-calculator" className="p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:border-emerald-500 transition-all group">
               <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase rounded mb-4">Math</span>
               <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-600">Standard Notation</h3>
               <p className="text-slate-500 text-sm mb-4">Convert scientific form and words to digits instantly.</p>
               <div className="flex items-center gap-2 text-[var(--color-accent)] font-bold text-sm">
                 Launch Tool <ChevronRight size={16} />
               </div>
            </Link>
            <Link to="/calculators/check-writing-calculator" className="p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:border-emerald-500 transition-all group">
               <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase rounded mb-4">Finance</span>
               <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-600">Check Writing Tool</h3>
               <p className="text-slate-500 text-sm mb-4">Generate accurate legal language for bank checks.</p>
               <div className="flex items-center gap-2 text-[var(--color-accent)] font-bold text-sm">
                 Launch Tool <ChevronRight size={16} />
               </div>
            </Link>
            <Link to="/calculators/math-equation-solver" className="p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:border-emerald-500 transition-all group">
               <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase rounded mb-4">Algebra</span>
               <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-600">Equation Solver</h3>
               <p className="text-slate-500 text-sm mb-4">Solve linear equations with step-by-step guidance.</p>
               <div className="flex items-center gap-2 text-[var(--color-accent)] font-bold text-sm">
                 Launch Tool <ChevronRight size={16} />
               </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="bg-slate-50 py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-black mb-4">Browse by Category</h2>
            <p className="text-slate-500">Find exactly what you need with our organized directory of precision tools.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CATEGORIES.map((cat, idx) => (
              <Link key={idx} to={`/categories/${cat.slug}`} className="card flex gap-6 items-start group">
                <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all transform group-hover:scale-110">
                  <Icon name={cat.icon} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--color-primary)]">{cat.name}</h3>
                  <p className="text-slate-500 text-sm mb-3">{cat.description}</p>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-[var(--color-accent)]">
                    {cat.count} TOOLS AVAILABLE
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Content */}
      <section className="max-w-7xl mx-auto px-4 py-24 grid lg:grid-cols-3 gap-16 items-start">
        <div className="lg:col-span-2">
          <h2 className="text-4xl font-black mb-8">Empowering Precision with CalcNova</h2>
          <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
            <p>
              In a world driven by data, accuracy isn't just a luxury—it's a necessity. CalcNova was founded on the simple premise that everyone, regardless of their background or location, should have immediate access to world-class calculation tools without barriers. We believe that whether you're a mortgage officer finalizing a loan, a student solving complex algebra, or a home gardener measuring mulch volume, your results should be reliable, instant, and transparent.
            </p>
            <p>
              Our library of over 500 calculators is the result of years of collaborative effort between subject-matter experts, mathematicians, and experienced developers. Every tool on CalcNova is built using verified methodologies—from standard GAAP accounting rules to peer-reviewed scientific formulas. We pride ourselves on maintaining 100% original content and code, ensuring that our site remains faster, cleaner, and more helpful than any generic alternative.
            </p>
            <p>
              What sets CalcNova apart is our commitment to user privacy and accessibility. We don't require registration, we don't track your personal calculations, and we ensure our site works perfectly on any device. Every calculator page is designed to be a complete resource, providing not just the answer, but the "how" and "why" behind it through detailed methodology sections and FAQs. Join the millions of users who trust CalcNova for their daily calculations.
            </p>
          </div>
        </div>
        
        <div className="space-y-8">
          <div className="card bg-[var(--color-primary)] text-white border-none shadow-xl relative overflow-hidden">
            <TrendingUp className="absolute -bottom-8 -right-8 w-40 h-40 text-white/5 rotate-12" />
            <h3 className="text-2xl font-bold mb-4 relative">Why Choose Us?</h3>
            <ul className="space-y-4 relative">
              <li className="flex gap-3">
                <Zap className="text-[var(--color-accent)] shrink-0" size={20} />
                <span>Verified accuracy standards</span>
              </li>
              <li className="flex gap-3">
                <Zap className="text-[var(--color-accent)] shrink-0" size={20} />
                <span>Fast, lightweight performance</span>
              </li>
              <li className="flex gap-3">
                <Zap className="text-[var(--color-accent)] shrink-0" size={20} />
                <span>Professional design system</span>
              </li>
              <li className="flex gap-3">
                <Zap className="text-[var(--color-accent)] shrink-0" size={20} />
                <span>Privacy-first, no tracking</span>
              </li>
            </ul>
          </div>
          
          <div className="ad-slot ad-rectangle">
            Advertisement
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="bg-slate-900 overflow-hidden py-24 relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
            <h2 className="text-4xl font-black text-white">Featured High-Precision Tools</h2>
            <Link to="/categories/financial" className="btn-secondary text-white border-white/20 hover:bg-white/10">Browse Financial Hub</Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl group hover:bg-white/10 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[var(--color-accent)] rounded-2xl flex items-center justify-center shadow-lg transform group-hover:-rotate-6 transition-all">
                  <TrendingUp className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Amortization Master</h3>
                  <p className="text-slate-400">Generate professional debt repayment schedules</p>
                </div>
              </div>
              <Link to="/calculators/amortization-schedule-calculator" className="text-white font-bold flex items-center gap-2 group-hover:text-[var(--color-accent)]">
                Launch Tool <ChevronRight size={18} />
              </Link>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl group hover:bg-white/10 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-all">
                  <Activity className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Precision TDEE</h3>
                  <p className="text-slate-400">Calculate total daily energy expenditure accurately</p>
                </div>
              </div>
              <Link to="/calculators/bmi-calculator" className="text-white font-bold flex items-center gap-2 group-hover:text-emerald-400">
                Launch Tool <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[var(--color-accent)]/10 to-transparent"></div>
      </section>
    </div>
  );
}

function Activity(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
