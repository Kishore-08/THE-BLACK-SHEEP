import React from 'react';
import { ArrowDown, Scissors, ShieldAlert, Award, Compass } from 'lucide-react';

interface HeroBannerProps {
  onExploreClick: () => void;
  onOpenSpecs: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onExploreClick, onOpenSpecs }) => {
  return (
    <div className="relative bg-stone-900 text-stone-100 overflow-hidden border-b border-stone-800">
      {/* Background Subtle Grid */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #e7e5e4 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-800 border border-stone-700 text-amber-300 text-xs font-mono">
              <Scissors className="w-3.5 h-3.5" />
              <span>Engineered from 240 to 415 GSM Single Jersey & Shuttle Selvedge</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight">
              Heavyweight essentials. <br />
              <span className="italic font-light text-stone-400">Tailored with technical precision.</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-300 max-w-2xl font-light leading-relaxed">
              Every garment engineered with exact Lea count flax, high-twist compact ring-spun yarn, and 5-thread overlock seams. Powered by our Medusa-inspired commerce backend, Indian GST calculation, and Shiprocket automated fulfillment.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="px-6 py-3 bg-stone-100 hover:bg-white text-stone-900 font-semibold text-xs tracking-wider uppercase rounded-lg transition-all shadow-lg hover:shadow-xl"
              >
                Explore Garments
              </button>
              
              <button
                onClick={onOpenSpecs}
                className="px-5 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium text-xs rounded-lg transition-colors border border-stone-700 flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>View Tech Pack & Specs</span>
              </button>
            </div>
          </div>

          {/* Quick Mill Tech Specs Card */}
          <div className="lg:col-span-4 bg-stone-800/80 border border-stone-700 rounded-2xl p-6 backdrop-blur space-y-4">
            <div className="flex items-center justify-between border-b border-stone-700 pb-3">
              <span className="text-xs font-mono uppercase tracking-wider text-stone-400">Atelier Standards</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Bengaluru Hub
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-stone-700/50">
                <span className="text-stone-400">Fabric Weight</span>
                <span className="font-mono text-stone-200">165 - 415 GSM</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-700/50">
                <span className="text-stone-400">Apparel GST</span>
                <span className="font-mono text-emerald-400">5% (&le; ₹1k) / 12% (&gt; ₹1k)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-700/50">
                <span className="text-stone-400">Stitch Density</span>
                <span className="font-mono text-stone-200">12 - 18 SPI Lockstitch</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-stone-400">Printing Standard</span>
                <span className="font-mono text-stone-200">DTG (Brother / Epson)</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-stone-400 leading-tight">
              Pre-shrunk, mercerized, and vacuum ironed on Ramsons Peenya industrial boilers before Shiprocket dispatch.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
