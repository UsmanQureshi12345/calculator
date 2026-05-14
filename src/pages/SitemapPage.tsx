import { Link } from 'react-router-dom';
import { CATEGORIES, getToolsForCategory } from '../data/categories';
import { Icon } from '../components/ui/Icon';
import { ChevronRight, Map, Calculator } from 'lucide-react';
import { motion } from 'motion/react';

export default function SitemapPage() {
  return (
    <div className="pb-20">
      <div className="bg-slate-900 py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,var(--color-accent),transparent)]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-[var(--color-accent)] rounded-xl flex items-center justify-center">
              <Map className="text-white" />
            </div>
            <h1 className="text-5xl font-black">Visual Sitemap</h1>
          </div>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
            Navigate through our comprehensive directory of over 500 precision tools. Organized by domain to help you find the exact calculator you need.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, idx) => {
            const tools = getToolsForCategory(cat.id);
            return (
              <motion.div 
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="card border-t-4 border-t-[var(--color-accent)]"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-slate-50 rounded-xl text-[var(--color-primary)]">
                    <Icon name={cat.icon} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-800">{cat.name}</h2>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{cat.count} total tools</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {tools.slice(0, 8).map((tool, tIdx) => (
                    <li key={tIdx}>
                      <Link 
                        to={`/calculators/${tool.slug}`}
                        className="flex items-center gap-2 text-slate-600 hover:text-[var(--color-accent)] transition-colors group"
                      >
                        <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                        <span className="text-sm font-medium">{tool.name}</span>
                      </Link>
                    </li>
                  ))}
                  {tools.length > 8 && (
                    <li className="pt-2">
                       <Link to={`/categories/${cat.slug}`} className="text-sm font-black text-[var(--color-primary)] hover:underline">
                         + View all {tools.length} {cat.name} tools
                       </Link>
                    </li>
                  )}
                  {tools.length === 0 && (
                    <li className="text-slate-400 text-sm italic">New tools coming soon to this category.</li>
                  )}
                </ul>

                <Link 
                  to={`/categories/${cat.slug}`}
                  className="btn-secondary w-full text-center py-3 flex items-center justify-center gap-2 group"
                >
                  Enter Section <div className="p-1 bg-slate-100 rounded group-hover:bg-white transition-colors"><ChevronRight size={14} /></div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 py-24 border-t mt-24">
        <div className="grid md:grid-cols-4 gap-12 text-center">
            <div>
                <div className="text-5xl font-black text-slate-900 mb-2">500+</div>
                <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Total Tools</div>
            </div>
            <div>
                <div className="text-5xl font-black text-slate-900 mb-2">18</div>
                <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Major Categories</div>
            </div>
            <div>
                <div className="text-5xl font-black text-slate-900 mb-2">100%</div>
                <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Original Code</div>
            </div>
            <div>
                <div className="text-5xl font-black text-slate-900 mb-2">Free</div>
                <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">No Registration</div>
            </div>
        </div>
      </section>
    </div>
  );
}
