import React, { useState } from 'react';
import { Product, ProductVariant } from '../types/index.ts';
import { 
  X, Star, Heart, ShoppingBag, Truck, ShieldCheck, Ruler, 
  Tag, RotateCcw, Check, Sparkles, AlertCircle, ArrowRight 
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onOpenSizeChart: () => void;
  onSelectProduct: (p: Product) => void;
  onAddReview: (productId: string, rating: number, title: string, comment: string, name: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onOpenSizeChart,
  onSelectProduct,
  onAddReview,
}) => {
  if (!product) return null;

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0] || {} as ProductVariant);
  const [selectedImage, setSelectedImage] = useState<string>(product.images[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [pincode, setPincode] = useState('');
  const [pincodeChecked, setPincodeChecked] = useState(false);

  // Review Form state
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revName, setRevName] = useState('');
  const [revSuccess, setRevSuccess] = useState(false);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setPincodeChecked(true);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revTitle || !revComment) return;
    onAddReview(product.id, revRating, revTitle, revComment, revName || 'Verified Buyer');
    setRevSuccess(true);
    setRevTitle('');
    setRevComment('');
    setTimeout(() => setRevSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-stone-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-stone-700 shadow-md transition-all hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto flex-1 p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Gallery Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="aspect-3/4 w-full bg-stone-100 rounded-2xl overflow-hidden border border-stone-200 shadow-inner">
                <img
                  src={selectedImage}
                  alt={product.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`w-16 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === img ? 'border-amber-600 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-stone-600 p-3 bg-stone-50 rounded-2xl border border-stone-200">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Genuine</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RotateCcw className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>14 Days Return</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>Express Ship</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-stone-900 shrink-0" />
                  <span>COD Available</span>
                </div>
              </div>
            </div>

            {/* Details & Purchase Column */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-5">
              
              <div className="space-y-4">
                
                {/* Brand & Category */}
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className="font-black text-amber-600 uppercase tracking-widest">
                      THE BLACK SHEEP
                    </span>
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold text-stone-900">{product.rating}</span>
                      <span className="text-stone-400">({product.reviewCount} Ratings)</span>
                    </div>
                  </div>

                  <h1 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
                    {product.title}
                  </h1>

                  <p className="text-xs font-mono text-stone-500 mt-1">
                    {product.fit} Fit • {product.fabric} • {product.occasion}
                  </p>
                </div>

                {/* Price & Discount */}
                <div className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
                  <div className="flex items-baseline gap-3 font-mono">
                    <span className="text-2xl sm:text-3xl font-black text-stone-950">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-stone-400 line-through">
                      MRP ₹{product.mrp.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                      {product.discountPercentage}% OFF
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-stone-500">
                    Inclusive of all applicable Indian taxes. Free delivery on orders above ₹999.
                  </div>
                </div>

                {/* Promotional Coupon Strip */}
                <div className="p-2.5 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 text-xs font-mono text-amber-900 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-amber-600" />
                    <span>Use Code <strong>BLACKSHEEP15</strong> for Extra 15% OFF</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-amber-800 bg-amber-200 px-1.5 py-0.5 rounded">
                    Applicable
                  </span>
                </div>

                {/* Size Selector & Size Chart trigger */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-stone-900">
                    <span>Select Size (Men's Fit):</span>
                    <button
                      onClick={onOpenSizeChart}
                      className="flex items-center gap-1 text-amber-700 hover:text-amber-900 font-mono text-xs underline font-bold"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>Size Guide</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => {
                      const isSelected = selectedVariant.id === v.id;
                      return (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          className={`px-4 py-2 text-xs font-mono font-bold rounded-xl border transition-all ${
                            isSelected
                              ? 'bg-stone-950 text-white border-stone-950 shadow-md'
                              : 'bg-white text-stone-800 border-stone-300 hover:border-stone-400'
                          }`}
                        >
                          {v.size}
                        </button>
                      );
                    })}
                  </div>
                  <div className="text-[11px] font-mono text-stone-500">
                    Stock remaining: <strong>{selectedVariant.inventoryQuantity || 20} pieces</strong> (Ready to dispatch)
                  </div>
                </div>

                {/* Pincode Delivery Estimator */}
                <div className="space-y-2 border-t border-stone-100 pt-3">
                  <label className="block text-xs font-mono font-bold text-stone-900">
                    Check Delivery & COD Options
                  </label>
                  <form onSubmit={handlePincodeCheck} className="flex gap-2">
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => {
                        setPincode(e.target.value.replace(/[^0-9]/g, ''));
                        setPincodeChecked(false);
                      }}
                      placeholder="Enter 6-digit Pincode (e.g. 560001)"
                      className="flex-1 p-2 bg-stone-50 border border-stone-300 rounded-xl text-xs font-mono outline-none focus:border-stone-500"
                    />
                    <button
                      type="submit"
                      disabled={pincode.length !== 6}
                      className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-mono font-bold disabled:opacity-40"
                    >
                      Check
                    </button>
                  </form>

                  {pincodeChecked && (
                    <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-mono text-emerald-800 space-y-0.5">
                      <div className="font-bold flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Delivery by Tomorrow, 5 PM to {pincode}</span>
                      </div>
                      <div className="text-[11px] text-emerald-700">Cash on Delivery (COD) is available at your address.</div>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="border-t border-stone-100 pt-3 space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono">Product Description</h4>
                  <p className="text-xs text-stone-600 leading-relaxed font-light">{product.description}</p>
                </div>

              </div>

              {/* Action Buttons: Add to Bag & Wishlist */}
              <div className="pt-4 border-t border-stone-200 flex gap-3">
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-3 rounded-2xl border transition-all ${
                    isWishlisted
                      ? 'bg-rose-50 text-rose-600 border-rose-300'
                      : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>

                <button
                  onClick={() => onAddToCart(product, selectedVariant, quantity)}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 bg-stone-950 hover:bg-amber-500 hover:text-stone-950 text-white text-xs font-bold uppercase tracking-wider rounded-2xl transition-all shadow-lg hover:shadow-xl"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag • ₹{product.price.toLocaleString('en-IN')}</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
