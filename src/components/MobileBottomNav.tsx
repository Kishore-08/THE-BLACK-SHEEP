import React from 'react';
import { Home, Layers, Sparkles, Package, User as UserIcon } from 'lucide-react';

interface MobileBottomNavProps {
  onGoHome: () => void;
  onOpenCategories: () => void;
  onOpenAiStylist: () => void;
  onOpenOrders: () => void;
  onOpenAccount: () => void;
  currentTab?: string;
  cartCount: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  onGoHome,
  onOpenCategories,
  onOpenAiStylist,
  onOpenOrders,
  onOpenAccount,
}) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-stone-950/95 backdrop-blur-md border-t border-stone-800 px-2 py-1.5 shadow-2xl">
      <div className="flex items-center justify-around text-[10px] font-mono">
        
        {/* 1. Home */}
        <button
          onClick={onGoHome}
          className="flex flex-col items-center gap-1 text-stone-400 hover:text-amber-400 py-1 px-2 transition-colors"
        >
          <Home className="w-5 h-5" />
          <span className="leading-none">Home</span>
        </button>

        {/* 2. Categories / Filters */}
        <button
          onClick={onOpenCategories}
          className="flex flex-col items-center gap-1 text-stone-400 hover:text-amber-400 py-1 px-2 transition-colors"
        >
          <Layers className="w-5 h-5" />
          <span className="leading-none">Categories</span>
        </button>

        {/* 3. AI Stylist (Prominent Center Button - Clean Sparkles Icon, No Logo Inside!) */}
        <button
          onClick={onOpenAiStylist}
          className="flex flex-col items-center gap-1 py-1 px-3 -mt-3.5 group"
        >
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-500 text-stone-950 flex items-center justify-center shadow-lg border-2 border-stone-950 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 fill-stone-950" />
          </div>
          <span className="leading-none text-amber-400 font-bold">AI Stylist</span>
        </button>

        {/* 4. Orders */}
        <button
          onClick={onOpenOrders}
          className="flex flex-col items-center gap-1 text-stone-400 hover:text-amber-400 py-1 px-2 transition-colors"
        >
          <Package className="w-5 h-5" />
          <span className="leading-none">Orders</span>
        </button>

        {/* 5. Account */}
        <button
          onClick={onOpenAccount}
          className="flex flex-col items-center gap-1 text-stone-400 hover:text-amber-400 py-1 px-2 transition-colors"
        >
          <UserIcon className="w-5 h-5" />
          <span className="leading-none">Profile</span>
        </button>

      </div>
    </nav>
  );
};
