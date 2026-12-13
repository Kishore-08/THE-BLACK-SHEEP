import React from 'react';
import { Product } from '../types/index.ts';
import { X, Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemoveWishlist: (productId: string) => void;
  onMoveToCart: (product: Product, size?: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveWishlist,
  onMoveToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-stone-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h2 className="font-serif text-lg font-bold text-stone-900">My Wishlist</h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold">
              {wishlist.length} Items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {wishlist.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <Heart className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="font-serif text-stone-700 font-bold text-lg">Your Wishlist is Empty</p>
              <p className="text-xs text-stone-400">Save items you love by tapping the heart icon on any style.</p>
              <button
                onClick={onClose}
                className="mt-4 px-5 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-semibold uppercase tracking-wider"
              >
                Explore Men's Styles
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlist.map(product => (
                <div key={product.id} className="flex gap-4 p-3 bg-stone-50 rounded-2xl border border-stone-200 group">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-20 h-24 object-cover rounded-xl bg-stone-200 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-amber-600 font-bold uppercase">{product.categoryName}</span>
                      <h4 className="font-serif text-xs font-bold text-stone-900 line-clamp-1">{product.title}</h4>
                      <div className="flex items-baseline gap-2 font-mono mt-1">
                        <span className="text-sm font-bold text-stone-900">₹{product.price}</span>
                        <span className="text-xs text-stone-400 line-through">₹{product.mrp}</span>
                        <span className="text-xs text-emerald-600 font-semibold">{product.discountPercentage}% OFF</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <button
                        onClick={() => {
                          onMoveToCart(product);
                          onRemoveWishlist(product.id);
                        }}
                        className="flex-1 py-1.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                      <button
                        onClick={() => onRemoveWishlist(product.id)}
                        className="p-1.5 text-stone-400 hover:text-rose-600 rounded-lg transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {wishlist.length > 0 && (
          <div className="p-4 border-t border-stone-200 bg-stone-50">
            <button
              onClick={() => {
                wishlist.forEach(p => onMoveToCart(p));
                wishlist.forEach(p => onRemoveWishlist(p.id));
                onClose();
              }}
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Move All to Bag ({wishlist.length})</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
