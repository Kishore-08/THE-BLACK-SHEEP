import React from 'react';
import { SlidersHorizontal, RotateCcw, Check, Star } from 'lucide-react';

interface FilterSidebarProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedFit: string;
  onSelectFit: (fit: string) => void;
  selectedDiscount: number;
  onSelectDiscount: (discount: number) => void;
  selectedPriceRange: string;
  onSelectPriceRange: (range: string) => void;
  selectedOccasion: string;
  onSelectOccasion: (occ: string) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedFit,
  onSelectFit,
  selectedDiscount,
  onSelectDiscount,
  selectedPriceRange,
  onSelectPriceRange,
  selectedOccasion,
  onSelectOccasion,
  onResetFilters,
  hasActiveFilters,
}) => {
  const categories = [
    { id: '', label: 'All Categories' },
    { id: 'cat_tees', label: 'Oversized T-Shirts' },
    { id: 'cat_shirts', label: 'Casual & Resort Shirts' },
    { id: 'cat_hoodies', label: 'Hoodies & Sweatshirts' },
    { id: 'cat_cargos', label: 'Cargo Pants & Chinos' },
    { id: 'cat_denim', label: 'Selvedge Denim Jeans' },
    { id: 'cat_jackets', label: 'Jackets & Shackets' },
  ];

  const fits = ['All', 'Oversized', 'Boxy', 'Relaxed', 'Slim', 'Regular'];
  const occasions = ['All', 'Streetwear', 'Casual', 'Partywear', 'Smart Casual'];
  const discounts = [
    { label: 'All Discounts', value: 0 },
    { label: '30% and above', value: 30 },
    { label: '50% and above', value: 50 },
    { label: '55% and above', value: 55 },
  ];
  const priceRanges = [
    { id: 'all', label: 'All Prices' },
    { id: 'under_999', label: 'Under ₹999' },
    { id: '1000_1999', label: '₹1,000 - ₹1,999' },
    { id: '2000_plus', label: '₹2,000 & Above' },
  ];

  return (
    <aside className="w-full bg-white rounded-2xl border border-stone-200 p-5 space-y-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-stone-900" />
          <h3 className="font-serif font-bold text-sm text-stone-900 uppercase tracking-wider">Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="flex items-center gap-1 text-[11px] font-mono text-amber-700 hover:text-amber-900 font-bold transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* 1. Category */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono">Category</h4>
        <div className="space-y-1 text-xs">
          {categories.map(c => (
            <label
              key={c.id}
              onClick={() => onSelectCategory(c.id)}
              className="flex items-center gap-2.5 p-1 rounded hover:bg-stone-50 cursor-pointer select-none"
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === c.id}
                onChange={() => onSelectCategory(c.id)}
                className="w-3.5 h-3.5 text-amber-600 focus:ring-amber-500 rounded"
              />
              <span className={`text-xs ${selectedCategory === c.id ? 'font-bold text-stone-900' : 'text-stone-600'}`}>
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 2. Fit (Men's Fashion Benchmark) */}
      <div className="space-y-2.5 border-t border-stone-100 pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono">Fit Style</h4>
        <div className="flex flex-wrap gap-1.5">
          {fits.map(f => {
            const isSelected = (f === 'All' && !selectedFit) || selectedFit.toLowerCase() === f.toLowerCase();
            return (
              <button
                key={f}
                onClick={() => onSelectFit(f === 'All' ? '' : f)}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                  isSelected
                    ? 'bg-stone-900 text-white font-bold shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Price Range */}
      <div className="space-y-2.5 border-t border-stone-100 pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono">Price Bracket</h4>
        <div className="space-y-1 text-xs">
          {priceRanges.map(pr => (
            <label
              key={pr.id}
              onClick={() => onSelectPriceRange(pr.id)}
              className="flex items-center gap-2.5 p-1 rounded hover:bg-stone-50 cursor-pointer select-none"
            >
              <input
                type="radio"
                name="priceRange"
                checked={selectedPriceRange === pr.id}
                onChange={() => onSelectPriceRange(pr.id)}
                className="w-3.5 h-3.5 text-amber-600 focus:ring-amber-500 rounded"
              />
              <span className={`text-xs ${selectedPriceRange === pr.id ? 'font-bold text-stone-900' : 'text-stone-600'}`}>
                {pr.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 4. Minimum Discount % */}
      <div className="space-y-2.5 border-t border-stone-100 pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono">Discount %</h4>
        <div className="space-y-1 text-xs">
          {discounts.map(d => (
            <label
              key={d.value}
              onClick={() => onSelectDiscount(d.value)}
              className="flex items-center gap-2.5 p-1 rounded hover:bg-stone-50 cursor-pointer select-none"
            >
              <input
                type="radio"
                name="discount"
                checked={selectedDiscount === d.value}
                onChange={() => onSelectDiscount(d.value)}
                className="w-3.5 h-3.5 text-amber-600 focus:ring-amber-500 rounded"
              />
              <span className={`text-xs ${selectedDiscount === d.value ? 'font-bold text-emerald-700' : 'text-stone-600'}`}>
                {d.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 5. Occasion */}
      <div className="space-y-2.5 border-t border-stone-100 pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono">Occasion</h4>
        <div className="flex flex-wrap gap-1.5">
          {occasions.map(o => {
            const isSelected = (o === 'All' && !selectedOccasion) || selectedOccasion.toLowerCase() === o.toLowerCase();
            return (
              <button
                key={o}
                onClick={() => onSelectOccasion(o === 'All' ? '' : o)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all ${
                  isSelected
                    ? 'bg-amber-600 text-white font-bold shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {o}
              </button>
            );
          })}
        </div>
      </div>

    </aside>
  );
};
