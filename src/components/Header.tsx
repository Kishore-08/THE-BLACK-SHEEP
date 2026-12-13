import React, { useRef, useState } from 'react';
import { 
  ShoppingBag, Search, Heart, Sparkles, User as UserIcon, 
  Flame, Package, ChevronLeft, ChevronRight, X, Camera
} from 'lucide-react';
import { TheBlackSheepLogo } from './TheBlackSheepLogo.tsx';

interface HeaderProps {
  cartItemCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAiStylist: () => void;
  onOpenOrders: () => void;
  onOpenAccount: () => void;
  currentUser: { fullName: string; email: string } | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  onOpenLogoModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartItemCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAiStylist,
  onOpenOrders,
  onOpenAccount,
  currentUser,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onOpenLogoModal,
}) => {
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      categoryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const categories = [
    { id: '', label: 'ALL MENSWEAR' },
    { id: 'cat_tees', label: '🔥 OVERSIZED TEES' },
    { id: 'cat_shirts', label: '👔 RESORT & CASUAL SHIRTS' },
    { id: 'cat_hoodies', label: '🧥 HOODIES & SWEATERS' },
    { id: 'cat_cargos', label: '👖 CARGO PANTS' },
    { id: 'cat_denim', label: '👖 SELVEDGE DENIM' },
    { id: 'cat_jackets', label: '⚡ SHACKETS & JACKETS' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-stone-950/95 backdrop-blur-md border-b border-stone-800 text-stone-100 shadow-xl select-none">
      
      {/* Top Announcement Strip */}
      <div className="bg-gradient-to-r from-amber-600 via-rose-600 to-amber-700 text-white text-[11px] py-1.5 px-3 sm:px-4 font-mono flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2 truncate">
          <Flame className="w-3.5 h-3.5 fill-current shrink-0 animate-pulse text-yellow-300" />
          <span className="font-bold tracking-wide truncate">
            THE BLACK SHEEP MID-SEASON DROP: 50% - 70% OFF
          </span>
          <span className="hidden md:inline">• CODE: <strong>BLACKSHEEP15</strong></span>
        </div>
        <div className="hidden lg:flex items-center gap-4 text-[10px] shrink-0">
          <span>⚡ Express 24h Dispatch</span>
          <span>•</span>
          <span>14-Day Returns</span>
          <span>•</span>
          <span>Cash on Delivery</span>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-18 gap-2 sm:gap-4">
          
          {/* Exact Brand Logo with optional 1-click Logo Customizer */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onSelectCategory('')}
              className="text-left group flex items-center gap-2.5"
              title="THE BLACK SHEEP Home"
            >
              <TheBlackSheepLogo size="md" showText={true} />
            </button>

            {onOpenLogoModal && (
              <button
                onClick={onOpenLogoModal}
                className="hidden sm:flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono text-stone-400 hover:text-amber-400 hover:bg-stone-800 rounded-lg transition-colors border border-stone-800"
                title="Upload or change exact brand logo image"
              >
                <Camera className="w-3 h-3" />
                <span>Logo</span>
              </button>
            )}
          </div>

          {/* Desktop Search Bar (Meilisearch / Search Input) */}
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search oversized tees, cargos, linen shirts..."
                className="w-full pl-10 pr-20 py-2 bg-stone-900 border border-stone-700 focus:border-amber-500 rounded-xl text-xs text-white placeholder:text-stone-400 outline-none transition-all"
              />
              <button
                onClick={onOpenAiStylist}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-mono text-[10px] font-bold rounded-lg border border-amber-500/40 flex items-center gap-1 transition-all"
                title="Search with AI"
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>AI</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-2">
            
            {/* Mobile Search Toggle Icon */}
            <button
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="md:hidden p-2 text-stone-300 hover:text-white hover:bg-stone-850 rounded-xl transition-colors"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Desktop AI Stylist Button (No logo inside button as requested!) */}
            <button
              onClick={onOpenAiStylist}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 rounded-xl transition-all shadow-md shrink-0"
              title="Ask AI Stylist"
            >
              <Sparkles className="w-3.5 h-3.5 text-stone-950 fill-stone-950 shrink-0" />
              <span>AI Stylist</span>
            </button>

            {/* Customer Orders Shortcut (Desktop) */}
            <button
              onClick={onOpenOrders}
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono font-bold text-stone-300 hover:text-white hover:bg-stone-850 rounded-xl transition-colors border border-stone-800 shrink-0"
              title="My Orders & Shipments"
            >
              <Package className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Orders</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-stone-300 hover:text-white hover:bg-stone-850 rounded-xl transition-colors shrink-0"
              title="My Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 hover:fill-rose-400 transition-colors" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center bg-rose-600 text-white text-[9px] font-bold rounded-full">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-stone-300 hover:text-white hover:bg-stone-850 rounded-xl transition-colors shrink-0"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center bg-amber-500 text-stone-950 text-[10px] font-black rounded-full shadow">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Customer Profile / Account (Desktop) */}
            <button
              onClick={onOpenAccount}
              className="hidden md:flex items-center gap-1 p-2 text-stone-300 hover:text-white hover:bg-stone-850 rounded-xl transition-colors shrink-0"
              title={currentUser ? `Account: ${currentUser.fullName}` : 'Account'}
            >
              <UserIcon className="w-4 h-4 text-stone-400" />
              <span className="text-xs hidden lg:inline font-medium">
                {currentUser ? currentUser.fullName.split(' ')[0] : 'Profile'}
              </span>
            </button>

          </div>

        </div>

        {/* Mobile Search Input Dropdown */}
        {mobileSearchOpen && (
          <div className="md:hidden pb-3 pt-1 border-t border-stone-800 animate-fadeIn">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search tees, cargos, linen shirts..."
                className="w-full pl-9 pr-16 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white placeholder:text-stone-400 outline-none"
                autoFocus
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {searchQuery && (
                  <button 
                    onClick={() => onSearchChange('')}
                    className="p-1 text-stone-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  onClick={onOpenAiStylist}
                  className="px-2 py-0.5 bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold rounded border border-amber-500/40"
                >
                  AI
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Top Category Strip with Tiny Left & Right Arrows (Zero slide bar / scrollbar hidden) */}
        <div className="relative flex items-center border-t border-stone-800/80 py-1.5 sm:py-2">
          
          {/* Left Tiny Arrow */}
          <button
            onClick={() => scrollCategories('left')}
            className="p-1 rounded-full text-stone-400 hover:text-white hover:bg-stone-850 shrink-0 z-10 transition-colors shadow-sm"
            aria-label="Scroll categories left"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          {/* Categories Navigation Container - Complete Scrollbar Removal */}
          <div
            ref={categoryScrollRef}
            className="flex items-center gap-2 overflow-x-auto scroll-smooth flex-1 px-1 text-xs font-mono [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => onSelectCategory(c.id)}
                className={`px-3 py-1 rounded-full whitespace-nowrap text-xs transition-all shrink-0 ${
                  selectedCategory === c.id
                    ? 'bg-amber-500 text-stone-950 font-black shadow-md'
                    : 'text-stone-400 hover:text-white hover:bg-stone-850'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Right Tiny Arrow */}
          <button
            onClick={() => scrollCategories('right')}
            className="p-1 rounded-full text-stone-400 hover:text-white hover:bg-stone-850 shrink-0 z-10 transition-colors shadow-sm"
            aria-label="Scroll categories right"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>

    </header>
  );
};
