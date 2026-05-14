import { Link } from 'react-router-dom';
import { Calculator, Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[var(--color-accent)] rounded-lg flex items-center justify-center">
                <Calculator className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-white">CalcNova</span>
            </Link>
            <p className="mb-6 text-slate-400 max-w-xs">
              Every Calculation. Instantly. CalcNova provides accurate, easy-to-use precision tools for professionals, students, and everyone in between.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[var(--color-accent)] hover:text-white transition-all"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[var(--color-accent)] hover:text-white transition-all"><Twitter size={20} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[var(--color-accent)] hover:text-white transition-all"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-[var(--color-accent)] hover:text-white transition-all"><Mail size={20} /></a>
            </div>
            <div className="mt-8">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                ● No Registration Required
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg uppercase tracking-wider">Top Categories</h4>
            <ul className="grid grid-cols-1 gap-3">
              {CATEGORIES.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <Link to={`/categories/${cat.slug}`} className="hover:text-[var(--color-accent)] transition-colors">{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg uppercase tracking-wider">Resources</h4>
            <ul className="grid grid-cols-1 gap-3">
              <li><Link to="/about" className="hover:text-[var(--color-accent)] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--color-accent)] transition-colors">Contact Support</Link></li>
              <li><Link to="/sitemap" className="hover:text-[var(--color-accent)] transition-colors">Visual Sitemap</Link></li>
              <li><Link to="/" className="hover:text-[var(--color-accent)] transition-colors">Popular Tools</Link></li>
              <li><Link to="/recently-added" className="hover:text-[var(--color-accent)] transition-colors">Recently Added</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg uppercase tracking-wider">Legal</h4>
            <ul className="grid grid-cols-1 gap-3">
              <li><Link to="/privacy" className="hover:text-[var(--color-accent)] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[var(--color-accent)] transition-colors">Terms of Use</Link></li>
              <li><Link to="/privacy" className="hover:text-[var(--color-accent)] transition-colors">Cookie Policy</Link></li>
              <li className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-xs italic leading-relaxed text-slate-500">
                  Disclaimer: CalcNova results are for informational purposes only. Consult professionals for major financial or medical decisions.
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} CalcNova. Built with precision for the global community.
          </p>
          <div className="flex gap-8 text-sm text-slate-500">
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> System Status: Operational</span>
            <span className="flex items-center gap-1">AdChoice Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
