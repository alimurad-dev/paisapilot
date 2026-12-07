import React, { useState } from 'react';
import { Search, ArrowRight, TrendingUp, Zap } from 'lucide-react';
import { CATEGORIES } from '../constants';

interface HomePageProps {
  onSearch: (query: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center bg-slate-50 px-4 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-green-100 rounded-full blur-3xl opacity-50"></div>
        </div>

      <div className="max-w-3xl w-full text-center z-10">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-6 animate-fade-in-up">
          <Zap className="w-4 h-4 mr-2 fill-current" />
          Real-time Stock Tracking Live
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Find the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">lowest price</span> anywhere.
        </h1>
        
        <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          Compare prices across Amazon, Flipkart, and local stores instantly. 
          Get alerts when prices drop or items are back in stock.
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto mb-12 shadow-xl rounded-2xl">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-24 py-5 text-lg rounded-2xl border-0 ring-1 ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="Search for laptops, sneakers, groceries..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button
            type="submit"
            className="absolute right-2.5 top-2.5 bottom-2.5 bg-blue-600 text-white px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center"
          >
            Search
          </button>
        </form>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 max-w-4xl mx-auto text-left">
            {CATEGORIES.map((cat) => (
                <button 
                    key={cat}
                    onClick={() => onSearch(cat)}
                    className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors flex items-center justify-center"
                >
                    {cat}
                </button>
            ))}
        </div>

        <div className="mt-16 pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-center items-center gap-8 text-slate-500">
            <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span>Save avg. 20% per item</span>
            </div>
            <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-300"></div>
            <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                <span>Real-time local inventory</span>
            </div>
            <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-300"></div>
             <div className="flex items-center gap-2">
                <ArrowRight className="w-5 h-5 text-blue-500" />
                <span>Instant Price Drop Alerts</span>
            </div>
        </div>
      </div>
    </div>
  );
};