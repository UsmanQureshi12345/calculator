import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CATEGORIES, getToolsForCategory } from '../data/categories';
import { Icon } from '../components/ui/Icon';
import { ChevronRight, Search } from 'lucide-react';
import { useState, useMemo } from 'react';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = CATEGORIES.find(c => c.slug === slug);
  const [searchQuery, setSearchQuery] = useState('');

  const tools = useMemo(() => {
    if (!category) return [];
    return getToolsForCategory(category.id);
  }, [category]);

  const filteredTools = tools.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()));

  if (!category) return <div>Category not found</div>;

  return (
    <div className="pb-20">
      <div className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-[var(--color-accent)] rounded-2xl flex items-center justify-center shadow-lg">
                <Icon name={category.icon} className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-4xl font-black mb-2">{category.name}</h1>
                <p className="text-slate-400 max-w-xl">{category.description}</p>
              </div>
            </div>
            <div className="breadcrumb text-sm text-slate-500">
              <Link to="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-slate-300">Categories</span>
              <span className="mx-2">/</span>
              <span className="text-white font-bold">{category.name}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12 relative max-w-xl">
          <input 
            type="text" 
            placeholder={`Search ${category.name} tools...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-14 pl-12 pr-4 rounded-xl border border-[var(--color-border)] shadow-sm focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTools.map((tool, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link 
                to={`/calculators/${tool.slug}`}
                className="card group flex items-center justify-between p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all">
                    <Icon name={tool.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-bold">{tool.name}</span>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-[var(--color-accent)] transition-colors" />
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <Search className="mx-auto w-12 h-12 text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-400">No calculators found matching your search.</h3>
            <button onClick={() => setSearchQuery('')} className="mt-4 text-[var(--color-accent)] font-bold underline">Clear search</button>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 border-t mt-12 bg-slate-50 rounded-3xl">
        <h2 className="text-2xl font-black mb-6">Explore Other Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.filter(c => c.id !== category.id).slice(0, 6).map(c => (
            <Link key={c.id} to={`/categories/${c.slug}`} className="p-4 bg-white border border-slate-200 rounded-xl text-center hover:shadow-md transition-all group">
              <Icon name={c.icon} className="mx-auto mb-2 text-[var(--color-accent)] group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold block">{c.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
