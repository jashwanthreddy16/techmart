import React from 'react';
import { SlidersHorizontal, Laptop, Shirt, Home, ShoppingBag, Grid } from 'lucide-react';

const categoryIcons = {
  All: Grid,
  Electronics: Laptop,
  Fashion: Shirt,
  Home: Home,
  Groceries: ShoppingBag,
};

export default function CategoryFilter({
  categories = [],
  selectedCategory,
  setSelectedCategory,
  sortOption,
  setSortOption,
  totalResults = 0
}) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 glass-panel p-3 sm:p-4 rounded-2xl border border-slate-800">
      
      {/* Category Chips */}
      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
        {categories.map((category) => {
          const Icon = categoryIcons[category] || Grid;
          const isSelected = selectedCategory === category;

          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 transform active:scale-95 ${
                isSelected
                  ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 shadow-glow-cyan font-bold scale-105'
                  : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 hover:text-slate-100 border border-slate-700/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'stroke-[2.5]' : ''}`} />
              <span>{category}</span>
            </button>
          );
        })}
      </div>

      {/* Sorting & Results Count */}
      <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto text-xs">
        <span className="text-slate-400 font-medium">
          Showing <strong className="text-cyan-400 font-bold">{totalResults}</strong> items
        </span>

        <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-xl">
          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="bg-transparent text-slate-200 text-xs font-semibold focus:outline-none cursor-pointer"
          >
            <option value="popular" className="bg-slate-900 text-slate-200">Sort by: Popularity</option>
            <option value="rating" className="bg-slate-900 text-slate-200">Sort by: Customer Rating</option>
            <option value="price_asc" className="bg-slate-900 text-slate-200">Price: Low to High</option>
            <option value="price_desc" className="bg-slate-900 text-slate-200">Price: High to Low</option>
          </select>
        </div>
      </div>

    </div>
  );
}
