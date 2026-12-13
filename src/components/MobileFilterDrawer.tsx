import React from 'react';
import { X, SlidersHorizontal, RotateCcw, Check } from 'lucide-react';

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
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
  totalProductsCount: number;
}

export const MobileFilterDrawer: React.FC<MobileFilterDrawerProps> = ({
  isOpen,
  onClose,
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
  totalProductsCount,
}) => {
  if (!isOpen) return null;

  const categories = [
    { id: '', label: 'All Menswear' },
    { id: 'cat_tees', label: 'Oversized T-Shirts' },
    { id: 'cat_shirts', label: 'Casual & Resort Shirts' },
    { id: 'cat_hoodies', label: 'Hoodies & Sweatshirts' },
    { id: 'cat_cargos', label: 'Cargo Pants & Chinos' },
    { id: 'cat_denim', label: 'Selvedge Denim Jeans' },
    { id: 'cat_jackets', label: 'Shackets & Jackets' },
  ];

  const fits = ['All', 'Oversized', 'Boxy', 'Relaxed', 'Slim', 'Regular'];
  const occasions = ['All', 'Streetwear', 'Casual', 'Partywear', 'Smart Casual'];
  const discounts = [
    { label: 'All Discounts', value: 0 },
    { label: '30% and above', value: 30 },
    { label: '50% and above (Hot)', value: 50 },
    { label: '55% and above', value: 55 },
  ];
  const priceRanges = [
    { id: 'all', label: 'All Prices' },
    { id: 'under_999', label: 'Under ₹999 (Budget Drops)' },
    { id: '1000_1999', label: '₹1,000 - ₹1,999 (Core Streetwear)' },
    { id: '2000_plus', label: '₹2,000 & Above (Heavy Atelier)' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/70 backdrop-blur-sm lg:hidden animate-fadeIn">
      {/* Backdrop tap to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Slide-Up Sheet */}
      <div className="w-full max-h-[85vh] bg-stone-900 border-t border-stone-800 rounded-t-3xl shadow-2xl flex flex-col overflow-hidden text-stone-100 animate-slideUp">
        
        {/* Header */}
        <div className="p-4 border-b border-stone-800 flex items-center justify-between bg-stone-950">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-amber-400" />
            <h3 className="font-serif font-black text-base text-white">Filter Menswear</h3>
            <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
              {totalProductsCount} Items
            </span>
          </div>

          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <button
                onClick={onResetFilters}
                className="text-xs font-mono text-amber-400 font-bold hover:text-amber-300 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Filter Options */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 text-xs font-mono">
          
          {/* 1. Category */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Category</h4>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onSelectCategory(c.id)}
                  className={`p-2.5 rounded-xl text-left truncate transition-all border ${
                    selectedCategory === c.id
                      ? 'bg-amber-500 text-stone-950 font-black border-amber-400 shadow'
                      : 'bg-stone-850 text-stone-300 border-stone-700/60 hover:bg-stone-800'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Fit */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Garment Fit</h4>
            <div className="flex flex-wrap gap-2">
              {fits.map((f) => (
                <button
                  key={f}
                  onClick={() => onSelectFit(f === 'All' ? '' : f)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all border ${
                    (f === 'All' && !selectedFit) || selectedFit === f
                      ? 'bg-amber-500 text-stone-950 font-bold border-amber-400'
                      : 'bg-stone-850 text-stone-300 border-stone-700/60 hover:bg-stone-800'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Price Range */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Price Range</h4>
            <div className="space-y-1.5">
              {priceRanges.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onSelectPriceRange(p.id)}
                  className={`w-full p-2.5 rounded-xl text-left transition-all border flex items-center justify-between ${
                    selectedPriceRange === p.id
                      ? 'bg-amber-500 text-stone-950 font-bold border-amber-400'
                      : 'bg-stone-850 text-stone-300 border-stone-700/60 hover:bg-stone-800'
                  }`}
                >
                  <span>{p.label}</span>
                  {selectedPriceRange === p.id && <Check className="w-4 h-4 text-stone-950" />}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Minimum Discount */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Discount</h4>
            <div className="grid grid-cols-2 gap-2">
              {discounts.map((d) => (
                <button
                  key={d.value}
                  onClick={() => onSelectDiscount(d.value)}
                  className={`p-2.5 rounded-xl text-left transition-all border flex items-center justify-between ${
                    selectedDiscount === d.value
                      ? 'bg-amber-500 text-stone-950 font-bold border-amber-400'
                      : 'bg-stone-850 text-stone-300 border-stone-700/60 hover:bg-stone-800'
                  }`}
                >
                  <span>{d.label}</span>
                  {selectedDiscount === d.value && <Check className="w-4 h-4 text-stone-950" />}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Occasion */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Occasion</h4>
            <div className="flex flex-wrap gap-2">
              {occasions.map((occ) => (
                <button
                  key={occ}
                  onClick={() => onSelectOccasion(occ === 'All' ? '' : occ)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all border ${
                    (occ === 'All' && !selectedOccasion) || selectedOccasion === occ
                      ? 'bg-amber-500 text-stone-950 font-bold border-amber-400'
                      : 'bg-stone-850 text-stone-300 border-stone-700/60 hover:bg-stone-800'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Sticky Apply Button */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <span>Apply Filters ({totalProductsCount} Styles)</span>
          </button>
        </div>

      </div>
    </div>
  );
};
