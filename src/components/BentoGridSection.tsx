import React, { useState, useEffect } from 'react';
import { Product } from '../types/index.ts';
import { Sparkles, Flame, Clock, ArrowRight, Zap, Tag, ShieldCheck, ShoppingBag } from 'lucide-react';

interface BentoGridSectionProps {
  products: Product[];
  onSelectProduct: (p: Product) => void;
  onSelectCategory: (cat: string) => void;
  onOpenAiStylist: () => void;
  onQuickAdd: (p: Product) => void;
}

export const BentoGridSection: React.FC<BentoGridSectionProps> = ({
  products,
  onSelectProduct,
  onSelectCategory,
  onOpenAiStylist,
  onQuickAdd,
}) => {
  // Live Countdown timer for Deal of the Day (Amazon / Ajio style)
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dealProduct = products.find(p => p.isDealOfTheDay) || products[0];
  const acidTee = products.find(p => p.id === 'prod_tee_acid') || products[0];
  const cargoPants = products.find(p => p.categoryId === 'cat_cargos') || products[4];
  const linenShirt = products.find(p => p.id === 'prod_shirt_linen') || products[2];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Top Banner Tag */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-[11px] font-mono font-bold tracking-widest text-amber-500 uppercase flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            MEN'S STREETWEAR & ATELIER DROPS
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-stone-900 mt-1">
            Curated Style Architecture
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-xs font-mono text-stone-500">Live Offers:</span>
          <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
            CODE: BLACKSHEEP15 (15% OFF)
          </span>
        </div>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
        
        {/* BENTO CARD 1: Hero Drop Spotlight (Spans 8 columns on md) */}
        <div 
          onClick={() => acidTee && onSelectProduct(acidTee)}
          className="md:col-span-8 group relative rounded-3xl overflow-hidden bg-gradient-to-br from-stone-950 via-zinc-900 to-amber-950 text-white p-6 sm:p-10 flex flex-col justify-between shadow-xl cursor-pointer hover:shadow-2xl transition-all duration-300 min-h-[360px]"
        >
          {/* Background decorative image with overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-700 pointer-events-none mix-blend-overlay"
            style={{ backgroundImage: `url(${acidTee?.images[0]})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          {/* Top badges */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-amber-500 text-stone-950 font-mono text-xs font-black uppercase tracking-wider rounded-full shadow-lg">
                DROP OF THE WEEK
              </span>
              <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-amber-300 font-mono text-xs font-semibold rounded-full border border-white/20">
                55% OFF
              </span>
            </div>
            <span className="text-xs font-mono text-amber-400 font-bold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>Trending Drop</span>
            </span>
          </div>

          {/* Center Copy */}
          <div className="relative z-10 space-y-2 mt-12 sm:mt-16 max-w-xl">
            <h3 className="text-2xl sm:text-4xl font-serif font-black tracking-tight leading-tight text-white group-hover:text-amber-300 transition-colors">
              The Acid-Wash Heavy Oversized Drop
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 font-light line-clamp-2">
              Mineral acid treatment with heavy drop shoulders, reinforced neck ribbing, and luxury streetwear drape.
            </p>
          </div>

          {/* Bottom Price & CTA */}
          <div className="relative z-10 flex items-center justify-between pt-6 border-t border-white/10 mt-6">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-mono font-black text-amber-400">
                ₹899
              </span>
              <span className="text-sm font-mono text-stone-400 line-through">
                ₹1,999
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-700">
                SAVE ₹1,100
              </span>
            </div>

            <button 
              onClick={(e) => {
                e.stopPropagation();
                if (acidTee) onSelectProduct(acidTee);
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg hover:scale-105"
            >
              <span>View Drop</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* BENTO CARD 2: Deal of the Day with Countdown Timer (Spans 4 columns) */}
        <div 
          onClick={() => dealProduct && onSelectProduct(dealProduct)}
          className="md:col-span-4 group relative rounded-3xl overflow-hidden bg-gradient-to-br from-rose-950 via-red-950 to-stone-950 text-white p-6 flex flex-col justify-between shadow-xl cursor-pointer hover:shadow-2xl transition-all border border-rose-900/40 min-h-[360px]"
        >
          {/* Background image preview */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-25 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
            style={{ backgroundImage: `url(${dealProduct?.images[0]})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-rose-950/70 to-transparent" />

          {/* Top Timer Bar */}
          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-rose-300 uppercase tracking-wider bg-rose-900/60 px-2.5 py-1 rounded-full border border-rose-700">
                <Clock className="w-3.5 h-3.5 text-rose-400 animate-spin" />
                DEAL OF THE DAY
              </span>
              <span className="text-xs font-mono font-bold text-amber-400">FLAT 50% OFF</span>
            </div>

            {/* Countdown Box */}
            <div className="flex items-center gap-2 pt-2">
              <div className="bg-black/60 backdrop-blur border border-rose-500/30 px-2.5 py-1.5 rounded-lg text-center font-mono">
                <span className="text-base font-black text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="block text-[8px] text-rose-300 uppercase">HRS</span>
              </div>
              <span className="font-mono font-bold text-rose-400">:</span>
              <div className="bg-black/60 backdrop-blur border border-rose-500/30 px-2.5 py-1.5 rounded-lg text-center font-mono">
                <span className="text-base font-black text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="block text-[8px] text-rose-300 uppercase">MIN</span>
              </div>
              <span className="font-mono font-bold text-rose-400">:</span>
              <div className="bg-black/60 backdrop-blur border border-rose-500/30 px-2.5 py-1.5 rounded-lg text-center font-mono">
                <span className="text-base font-black text-rose-400">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="block text-[8px] text-rose-300 uppercase">SEC</span>
              </div>
            </div>
          </div>

          {/* Product details */}
          <div className="relative z-10 mt-6 space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-rose-300">{dealProduct?.categoryName}</span>
            <h4 className="font-serif text-lg font-bold text-white group-hover:text-rose-200 transition-colors line-clamp-2">
              {dealProduct?.title}
            </h4>
            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-xl font-mono font-black text-rose-400">₹{dealProduct?.price.toLocaleString('en-IN')}</span>
              <span className="text-xs font-mono text-stone-400 line-through">₹{dealProduct?.mrp.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="relative z-10 pt-4">
            <button className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Claim Deal</span>
            </button>
          </div>
        </div>

        {/* BENTO CARD 3: AI Stylist Assistant (Spans 4 columns) */}
        <div 
          onClick={onOpenAiStylist}
          className="md:col-span-4 group relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 text-white p-6 flex flex-col justify-between shadow-xl cursor-pointer hover:shadow-2xl transition-all border border-indigo-800/40"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-300 uppercase tracking-wider bg-indigo-900/60 px-2.5 py-1 rounded-full border border-indigo-700">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              AI FASHION ENGINE
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>

          <div className="space-y-2 my-4">
            <h4 className="font-serif text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
              The Black Sheep AI Stylist
            </h4>
            <p className="text-xs text-indigo-200 leading-relaxed font-light">
              Can't decide? Ask our AI assistant for outfit suggestions, airport looks, party combos, or budget streetwear styling under ₹1,500.
            </p>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Stylist Now</span>
            </button>
          </div>
        </div>

        {/* BENTO CARD 4: Cargo & Tactical Streetwear (Spans 4 columns) */}
        <div 
          onClick={() => cargoPants && onSelectProduct(cargoPants)}
          className="md:col-span-4 group relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-950 via-stone-900 to-slate-950 text-white p-6 flex flex-col justify-between shadow-xl cursor-pointer hover:shadow-2xl transition-all border border-emerald-900/40"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
            style={{ backgroundImage: `url(${cargoPants?.images[0]})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-emerald-950/60 to-transparent" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="px-2.5 py-1 bg-emerald-500 text-stone-950 font-mono text-[11px] font-black uppercase rounded-full">
              CARGO & CHINOS
            </span>
            <span className="text-xs font-mono text-emerald-400 font-bold">55% OFF</span>
          </div>

          <div className="relative z-10 my-4 space-y-1">
            <h4 className="font-serif text-lg font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-1">
              {cargoPants?.title}
            </h4>
            <p className="text-xs text-stone-300 line-clamp-1">6 Functional utility pockets with bungee hem.</p>
            <div className="flex items-baseline gap-2 pt-1 font-mono">
              <span className="text-lg font-black text-emerald-400">₹{cargoPants?.price}</span>
              <span className="text-xs text-stone-400 line-through">₹{cargoPants?.mrp}</span>
            </div>
          </div>

          <div className="relative z-10">
            <button className="w-full py-2 bg-stone-900/80 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-stone-700 flex items-center justify-center gap-2">
              <span>Explore Cargos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* BENTO CARD 5: Luxury Flax Linen Resort Collection (Spans 4 columns) */}
        <div 
          onClick={() => linenShirt && onSelectProduct(linenShirt)}
          className="md:col-span-4 group relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-950 via-orange-950 to-stone-950 text-white p-6 flex flex-col justify-between shadow-xl cursor-pointer hover:shadow-2xl transition-all border border-amber-900/40"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
            style={{ backgroundImage: `url(${linenShirt?.images[0]})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-amber-950/60 to-transparent" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="px-2.5 py-1 bg-amber-500 text-stone-950 font-mono text-[11px] font-black uppercase rounded-full">
              RESORT & LINEN
            </span>
            <span className="text-xs font-mono text-amber-400 font-bold">51% OFF</span>
          </div>

          <div className="relative z-10 my-4 space-y-1">
            <h4 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
              {linenShirt?.title}
            </h4>
            <p className="text-xs text-stone-300 line-clamp-1">Cuban camp collar tailored in certified flax linen.</p>
            <div className="flex items-baseline gap-2 pt-1 font-mono">
              <span className="text-lg font-black text-amber-400">₹{linenShirt?.price}</span>
              <span className="text-xs text-stone-400 line-through">₹{linenShirt?.mrp}</span>
            </div>
          </div>

          <div className="relative z-10">
            <button className="w-full py-2 bg-stone-900/80 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-stone-700 flex items-center justify-center gap-2">
              <span>Explore Linen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
