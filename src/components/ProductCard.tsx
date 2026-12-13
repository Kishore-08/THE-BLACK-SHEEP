import React from 'react';
import { Product } from '../types/index.ts';
import { Star, Heart, ShoppingBag, Eye, Zap } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onQuickAdd,
  onToggleWishlist,
  isWishlisted,
}) => {
  return (
    <div className="group relative flex flex-col bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-xl hover:border-amber-300 transition-all duration-300">
      
      {/* Product Image Area */}
      <div 
        onClick={() => onSelect(product)}
        className="relative aspect-3/4 w-full bg-stone-100 overflow-hidden cursor-pointer"
      >
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badge (Trending / 50% Off / Bestseller) */}
        {product.badge && (
          <div className="absolute top-2.5 left-2.5">
            <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded-full bg-stone-950/90 text-amber-300 border border-stone-800 shadow-md">
              {product.badge}
            </span>
          </div>
        )}

        {/* Wishlist Heart Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md shadow-md transition-all hover:scale-110 ${
            isWishlisted 
              ? 'bg-rose-50 text-rose-600' 
              : 'bg-white/80 text-stone-600 hover:text-rose-600 hover:bg-white'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Delivery speed pill */}
        <div className="absolute bottom-2.5 left-2.5">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/95 text-stone-800 font-semibold shadow-sm flex items-center gap-1 border border-stone-200">
            <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
            <span>Express 24h</span>
          </span>
        </div>

        {/* Quick View Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(product);
          }}
          className="absolute right-2.5 bottom-2.5 p-2 bg-stone-900/90 hover:bg-stone-900 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
          title="Quick View"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Card Details */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
        
        <div>
          {/* Brand & Rating */}
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
            <span className="font-mono uppercase tracking-wider text-[10px] font-bold text-amber-600">
              THE BLACK SHEEP
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-stone-800 text-xs">{product.rating}</span>
              <span className="text-stone-400 text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => onSelect(product)}
            className="font-serif text-xs sm:text-sm font-bold text-stone-900 group-hover:text-amber-700 transition-colors line-clamp-1 cursor-pointer"
          >
            {product.title}
          </h3>

          {/* Fit & Fabric */}
          <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5 font-mono">
            {product.fit} Fit • {product.fabric}
          </p>
        </div>

        {/* Price & Add to Bag */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-1">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1 font-mono">
              <span className="text-sm sm:text-base font-black text-stone-950">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] sm:text-xs text-stone-400 line-through truncate">
                ₹{product.mrp.toLocaleString('en-IN')}
              </span>
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono font-bold text-emerald-600 block leading-tight">
              {product.discountPercentage}% OFF
            </span>
          </div>

          <button
            onClick={() => onQuickAdd(product)}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 bg-stone-950 hover:bg-amber-500 hover:text-stone-950 text-white text-[11px] sm:text-xs font-bold rounded-xl transition-all shadow-sm shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span>Bag</span>
          </button>
        </div>

      </div>

    </div>
  );
};
