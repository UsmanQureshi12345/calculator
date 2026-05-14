import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Calculator } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Implement search logic or navigate to search results
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[var(--color-border)] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[var(--color-primary)] rounded-lg flex items-center justify-center">
            <Calculator className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black text-[var(--color-primary)] hidden sm:block">CalcNova</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link to="/" className="font-medium hover:text-[var(--color-accent)] transition-colors">Home</Link>
          <div className="relative group">
            <button className="font-medium hover:text-[var(--color-accent)] transition-colors flex items-center gap-1">
              Categories
            </button>
            <div className="absolute top-full left-0 w-64 bg-white border border-[var(--color-border)] shadow-lg rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2 grid grid-cols-1">
              {CATEGORIES.slice(0, 8).map(cat => (
                <Link key={cat.id} to={`/categories/${cat.slug}`} className="px-4 py-2 hover:bg-slate-50 transition-colors">
                  {cat.name}
                </Link>
              ))}
              <Link to="/" className="px-4 py-2 text-[var(--color-accent)] font-bold border-t mt-1">View All Categories</Link>
            </div>
          </div>
          <Link to="/about" className="font-medium hover:text-[var(--color-accent)] transition-colors">About</Link>
        </nav>

        {/* Search & Actions */}
        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
            <input 
              type="text" 
              placeholder="Search 500+ calculators..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 h-10 pl-10 pr-4 rounded-full bg-slate-100 border-transparent focus:bg-white focus:border-[var(--color-accent)] focus:ring-0 transition-all text-sm"
            />
            <Search className="absolute left-3 w-4 h-4 text-slate-400" />
          </form>
          
          <button 
            className="lg:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[var(--color-border)] absolute w-full top-16 left-0 shadow-xl p-4">
          <form onSubmit={handleSearch} className="mb-6 relative">
            <input 
              type="text" 
              placeholder="Search calculators..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-lg bg-slate-100 border-transparent text-lg"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          </form>
          <div className="grid grid-cols-2 gap-4">
            {CATEGORIES.slice(0, 6).map(cat => (
              <Link 
                key={cat.id} 
                to={`/categories/${cat.slug}`}
                onClick={() => setIsMenuOpen(false)}
                className="p-4 bg-slate-50 rounded-xl font-medium text-center hover:bg-slate-100 transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t flex flex-col gap-4">
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-center font-medium">About CalcNova</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-center font-medium">Contact Us</Link>
          </div>
        </div>
      )}
    </header>
  );
}
