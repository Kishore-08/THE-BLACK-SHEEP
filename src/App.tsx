/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Product, ProductVariant, Cart, Order } from './types/index.ts';
import { Header } from './components/Header.tsx';
import { BentoGridSection } from './components/BentoGridSection.tsx';
import { ProductCard } from './components/ProductCard.tsx';
import { ProductDetailModal } from './components/ProductDetailModal.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { CheckoutModal } from './components/CheckoutModal.tsx';
import { OrderTrackingModal } from './components/OrderTrackingModal.tsx';
import { CustomerAccountModal } from './components/CustomerAccountModal.tsx';
import { AdminPortal } from './components/AdminPortal.tsx';
import { AdminLoginModal } from './components/AdminLoginModal.tsx';
import { FilterSidebar } from './components/FilterSidebar.tsx';
import { AiStylistModal } from './components/AiStylistModal.tsx';
import { WishlistDrawer } from './components/WishlistDrawer.tsx';
import { SizeChartModal } from './components/SizeChartModal.tsx';
import { TheBlackSheepLogo } from './components/TheBlackSheepLogo.tsx';
import { MobileBottomNav } from './components/MobileBottomNav.tsx';
import { MobileFilterDrawer } from './components/MobileFilterDrawer.tsx';
import { BrandLogoModal } from './components/BrandLogoModal.tsx';
import { 
  SlidersHorizontal, AlertCircle, Check, 
  Truck, RotateCcw, ShieldCheck, Zap, Lock, Sparkles 
} from 'lucide-react';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  // Filters & Search
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedFit, setSelectedFit] = useState<string>('');
  const [selectedDiscount, setSelectedDiscount] = useState<number>(0);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('');
  const [sortOption, setSortOption] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);
  const [isLogoModalOpen, setIsLogoModalOpen] = useState<boolean>(false);
  const [currentBrandLogo, setCurrentBrandLogo] = useState<string | null>(() => localStorage.getItem('blacksheep_brand_logo'));

  // Modals & Panels
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState<boolean>(false);
  const [isAiStylistOpen, setIsAiStylistOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isSizeChartOpen, setIsSizeChartOpen] = useState<boolean>(false);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(null);

  // Protected Admin Portal state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState<boolean>(false);
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState<boolean>(false);

  // Cart & Wishlist state
  const [cartId] = useState<string>(() => `cart_${Date.now()}`);
  const [cart, setCart] = useState<Cart>({
    id: cartId,
    items: [],
    subtotal: 0,
    mrpTotal: 0,
    totalDiscount: 0,
    couponDiscount: 0,
    taxAmount: 0,
    shippingFee: 0,
    grandTotal: 0,
    updatedAt: new Date().toISOString(),
  });
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [shippingState, setShippingState] = useState<string>('Karnataka');
  const [currentUser, setCurrentUser] = useState<{ fullName: string; email: string; phone?: string } | null>({
    fullName: 'Kishore K',
    email: 'kishore.tngl@gmail.com',
    phone: '+91 98450 12345',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Listen for admin endpoint hash (#admin)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        if (isAdminAuthenticated) {
          setIsAdminPortalOpen(true);
        } else {
          setIsAdminLoginModalOpen(true);
        }
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [isAdminAuthenticated]);

  // 1. Fetch Menswear Catalog with Ajio/Myntra filters
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedFit) params.append('fit', selectedFit);
      if (selectedOccasion) params.append('occasion', selectedOccasion);
      if (selectedDiscount > 0) params.append('minDiscount', selectedDiscount.toString());
      if (searchQuery) params.append('search', searchQuery);
      if (sortOption !== 'featured') params.append('sort', sortOption);

      if (selectedPriceRange === 'under_999') {
        params.append('maxPrice', '999');
      } else if (selectedPriceRange === '1000_1999') {
        params.append('minPrice', '1000');
        params.append('maxPrice', '1999');
      } else if (selectedPriceRange === '2000_plus') {
        params.append('minPrice', '2000');
      }

      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error('Failed to fetch catalog:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, selectedFit, selectedDiscount, selectedPriceRange, selectedOccasion, sortOption, searchQuery]);

  // 2. Fetch or Sync Cart
  const syncCart = async (stateName = shippingState) => {
    try {
      const res = await fetch(`/api/cart/${cartId}?state=${stateName}`);
      const data = await res.json();
      if (data.cart) setCart(data.cart);
    } catch (err) {
      console.error('Failed to sync cart:', err);
    }
  };

  useEffect(() => {
    syncCart();
  }, []);

  // Cart operations
  const handleAddToCart = async (product: Product, variant?: ProductVariant, quantity: number = 1) => {
    const targetVariant = variant || product.variants[0];
    if (!targetVariant) return;

    try {
      const res = await fetch(`/api/cart/${cartId}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          variantId: targetVariant.id,
          quantity,
        }),
      });
      const data = await res.json();
      if (data.cart) {
        setCart(data.cart);
        showToast(`Added ${quantity}x ${product.title} to your bag`);
        setSelectedProduct(null);
      }
    } catch (err) {
      console.error('Failed to add to cart:', err);
    }
  };

  const handleUpdateCartQty = async (itemId: string, newQty: number) => {
    try {
      const res = await fetch(`/api/cart/${cartId}/items/${itemId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQty }),
      });
      const data = await res.json();
      if (data.cart) setCart(data.cart);
    } catch (err) {
      console.error('Failed to update qty:', err);
    }
  };

  const handleRemoveCartItem = async (itemId: string) => {
    try {
      const res = await fetch(`/api/cart/${cartId}/items/${itemId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.cart) setCart(data.cart);
    } catch (err) {
      console.error('Failed to remove item:', err);
    }
  };

  const handleApplyCoupon = async (code: string) => {
    try {
      const res = await fetch(`/api/cart/${cartId}/coupon`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (res.ok) {
        setCart(data.cart);
        showToast(data.message || 'Coupon applied successfully!');
      } else {
        showToast(data.error || 'Invalid coupon code');
      }
    } catch (err) {
      console.error('Coupon application failed:', err);
    }
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        showToast(`Removed from Wishlist`);
        return prev.filter(p => p.id !== product.id);
      } else {
        showToast(`Saved to your Wishlist ❤️`);
        return [...prev, product];
      }
    });
  };

  const handleResetFilters = () => {
    setSelectedCategory('');
    setSelectedFit('');
    setSelectedDiscount(0);
    setSelectedPriceRange('all');
    setSelectedOccasion('');
    setSearchQuery('');
  };

  const hasActiveFilters = Boolean(
    selectedCategory || selectedFit || selectedDiscount > 0 || selectedPriceRange !== 'all' || selectedOccasion || searchQuery
  );

  const handleOrderSuccess = (order: Order) => {
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setActiveTrackingOrder(order);
    syncCart();
    showToast(`Order #${order.orderNumber} confirmed! Shiprocket AWB: ${order.shiprocketAwb}`);
  };

  const totalCartCount = cart.items.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-100/70 text-stone-900 font-sans flex flex-col selection:bg-amber-500 selection:text-stone-950 overflow-x-hidden pb-16 md:pb-0">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 bg-stone-950 text-white rounded-2xl shadow-2xl text-xs font-mono border border-stone-800 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <Check className="w-4 h-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating AI Stylist Action Button (Desktop: Clean Sparkles Icon, No Logo Inside!) */}
      <button
        onClick={() => setIsAiStylistOpen(true)}
        className="hidden md:flex fixed bottom-6 left-6 z-40 items-center gap-2 px-4 py-3 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-yellow-300 text-stone-950 font-black text-xs uppercase tracking-wider rounded-full shadow-2xl transition-all hover:scale-105 border border-stone-950 group"
      >
        <Sparkles className="w-4 h-4 text-stone-950 fill-stone-950 group-hover:rotate-12 transition-transform" />
        <span className="font-bold tracking-wide">AI Stylist</span>
      </button>

      {/* Header - Strictly Customer Focused with Exact Logo Manager */}
      <Header
        cartItemCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAiStylist={() => setIsAiStylistOpen(true)}
        onOpenOrders={() => setIsAccountModalOpen(true)}
        onOpenAccount={() => setIsAccountModalOpen(true)}
        currentUser={currentUser}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onOpenLogoModal={() => setIsLogoModalOpen(true)}
      />

      {/* Main Storefront View */}
      {isAdminPortalOpen ? (
        <AdminPortal 
          onClose={() => {
            setIsAdminPortalOpen(false);
            window.location.hash = '';
          }} 
        />
      ) : (
        <main className="flex-1">
          
          {/* Bento Grid Showcase Banner */}
          {!hasActiveFilters && (
            <BentoGridSection
              products={products}
              onSelectProduct={(p) => setSelectedProduct(p)}
              onSelectCategory={setSelectedCategory}
              onOpenAiStylist={() => setIsAiStylistOpen(true)}
              onQuickAdd={(p) => handleAddToCart(p)}
            />
          )}

          {/* Men's Catalog Section */}
          <section id="catalog-section" className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
            
            {/* Catalog Top Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-5 border-b border-stone-200">
              <div>
                <h2 className="text-lg sm:text-2xl font-serif font-black text-stone-950">
                  {selectedCategory 
                    ? products[0]?.categoryName || 'Curated Menswear'
                    : 'Men\'s Streetwear & Casual Collection'}
                </h2>
                <p className="text-xs font-mono text-stone-500 mt-0.5">
                  Showing <strong>{products.length}</strong> styles • Designed for the modern Indian man
                </p>
              </div>

              {/* Sort by dropdown & Mobile Filter trigger */}
              <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <button
                  onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 bg-white border border-stone-200 rounded-xl text-xs font-mono font-bold shadow-sm"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filters</span>
                </button>

                <div className="flex items-center gap-1.5 text-xs font-mono">
                  <span className="text-stone-500 hidden sm:inline">Sort:</span>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="p-1.5 sm:p-2 bg-white border border-stone-200 rounded-xl text-xs font-mono text-stone-900 outline-none focus:border-amber-500 shadow-sm"
                  >
                    <option value="featured">Recommended</option>
                    <option value="discount_desc">Biggest Discount (50%+ OFF)</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="rating">Top Customer Ratings</option>
                    <option value="newest">New Arrivals</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Layout Grid: Sidebar Filters + Products Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pt-6">
              
              {/* Desktop Filters Sidebar */}
              <div className="hidden lg:block lg:col-span-3">
                <FilterSidebar
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  selectedFit={selectedFit}
                  onSelectFit={setSelectedFit}
                  selectedDiscount={selectedDiscount}
                  onSelectDiscount={setSelectedDiscount}
                  selectedPriceRange={selectedPriceRange}
                  onSelectPriceRange={setSelectedPriceRange}
                  selectedOccasion={selectedOccasion}
                  onSelectOccasion={setSelectedOccasion}
                  onResetFilters={handleResetFilters}
                  hasActiveFilters={hasActiveFilters}
                />
              </div>

              {/* Products Grid */}
              <div className="lg:col-span-9">
                {loading ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <div key={i} className="aspect-3/4 bg-stone-200 rounded-2xl animate-pulse" />
                    ))}
                  </div>
                ) : products.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-6 space-y-4">
                    <AlertCircle className="w-12 h-12 text-stone-300 mx-auto" />
                    <h3 className="font-serif text-lg font-bold text-stone-800">No Matching Menswear Found</h3>
                    <p className="text-xs text-stone-500 font-mono max-w-md mx-auto">
                      We couldn't find products matching your filters. Try clearing some filters or searching for another streetwear category.
                    </p>
                    <button
                      onClick={handleResetFilters}
                      className="px-5 py-2.5 bg-stone-900 text-white text-xs font-mono font-bold rounded-xl hover:bg-stone-800 uppercase tracking-wider"
                    >
                      Clear All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
                    {products.map(product => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onSelect={(p) => setSelectedProduct(p)}
                        onQuickAdd={(p) => handleAddToCart(p)}
                        onToggleWishlist={handleToggleWishlist}
                        isWishlisted={wishlist.some(w => w.id === product.id)}
                      />
                    ))}
                  </div>
                )}
              </div>

            </div>

          </section>

          {/* Men's Brand Highlights Bar */}
          <section className="bg-stone-900 text-stone-300 py-10 sm:py-12 border-t border-stone-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-xs font-mono">
                <div className="flex items-center gap-3 p-3.5 bg-stone-850 rounded-2xl border border-stone-800">
                  <Truck className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <div className="font-bold text-white uppercase text-[11px] sm:text-xs">Express Dispatch</div>
                    <p className="text-stone-400 text-[10px]">Free delivery on ₹999+</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 bg-stone-850 rounded-2xl border border-stone-800">
                  <RotateCcw className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <div className="font-bold text-white uppercase text-[11px] sm:text-xs">14-Day Returns</div>
                    <p className="text-stone-400 text-[10px]">Doorstep return pickup</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 bg-stone-850 rounded-2xl border border-stone-800">
                  <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <div className="font-bold text-white uppercase text-[11px] sm:text-xs">100% Genuine</div>
                    <p className="text-stone-400 text-[10px]">Direct from The Black Sheep</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 bg-stone-850 rounded-2xl border border-stone-800">
                  <Zap className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <div className="font-bold text-white uppercase text-[11px] sm:text-xs">Cash on Delivery</div>
                    <p className="text-stone-400 text-[10px]">Pay when it arrives</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </main>
      )}

      {/* Clean, Customer-Facing E-Commerce Footer */}
      <footer className="bg-stone-950 text-stone-400 text-xs py-10 sm:py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 pb-8 border-b border-stone-800">
            {/* Col 1: Brand Info */}
            <div className="col-span-2 md:col-span-1 space-y-3">
              <TheBlackSheepLogo size="md" showText={true} />
              <p className="text-stone-500 text-[11px] leading-relaxed font-light">
                India's emerging luxury streetwear label. Heavy drop-shoulder tees, functional cargos, raw selvedge denim, and breezy linen shirts.
              </p>
            </div>

            {/* Col 2: Categories */}
            <div className="space-y-2 font-mono">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs">Categories</h4>
              <ul className="space-y-1.5 text-[11px] text-stone-400">
                <li><button onClick={() => setSelectedCategory('cat_tees')} className="hover:text-amber-400">Oversized T-Shirts</button></li>
                <li><button onClick={() => setSelectedCategory('cat_shirts')} className="hover:text-amber-400">Casual & Resort Shirts</button></li>
                <li><button onClick={() => setSelectedCategory('cat_hoodies')} className="hover:text-amber-400">Hoodies & Sweatshirts</button></li>
                <li><button onClick={() => setSelectedCategory('cat_cargos')} className="hover:text-amber-400">Cargo Pants & Chinos</button></li>
                <li><button onClick={() => setSelectedCategory('cat_denim')} className="hover:text-amber-400">Raw Selvedge Denim</button></li>
              </ul>
            </div>

            {/* Col 3: Customer Care */}
            <div className="space-y-2 font-mono">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs">Customer Care</h4>
              <ul className="space-y-1.5 text-[11px] text-stone-400">
                <li><button onClick={() => setIsAccountModalOpen(true)} className="hover:text-amber-400">Track My Order</button></li>
                <li><button onClick={() => setIsSizeChartOpen(true)} className="hover:text-amber-400">Men's Size Guide</button></li>
                <li><button onClick={() => setIsWishlistOpen(true)} className="hover:text-amber-400">My Wishlist</button></li>
                <li><span className="text-stone-400">14-Day Doorstep Returns</span></li>
                <li><span className="text-stone-400">Cash on Delivery Available</span></li>
              </ul>
            </div>

            {/* Col 4: Safe Shopping & Policies */}
            <div className="col-span-2 md:col-span-1 space-y-2 font-mono">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs">Experience</h4>
              <p className="text-[11px] text-stone-500 leading-relaxed">
                Enjoy contactless delivery, genuine quality guarantee, and 24x7 customer support for all orders across India.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2 text-stone-500 text-[10px]">
                <span>UPI</span> • <span>Visa</span> • <span>Mastercard</span> • <span>NetBanking</span> • <span>COD</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-stone-500">
            <div>&copy; 2026 THE BLACK SHEEP. All rights reserved. Premium Indian Menswear.</div>
            
            {/* Discreet Admin Gateway link for authorized staff only */}
            <div>
              <button
                onClick={() => {
                  if (isAdminAuthenticated) {
                    setIsAdminPortalOpen(true);
                  } else {
                    setIsAdminLoginModalOpen(true);
                  }
                }}
                className="text-stone-600 hover:text-stone-400 flex items-center gap-1 text-[10px]"
                title="Staff Portal (Credentials Required)"
              >
                <Lock className="w-3 h-3" />
                <span>Staff Login</span>
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Customer Modals */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedProduct ? wishlist.some(w => w.id === selectedProduct.id) : false}
        onOpenSizeChart={() => setIsSizeChartOpen(true)}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onAddReview={async (productId, rating, title, comment, name) => {
          await fetch(`/api/products/${productId}/reviews`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rating, title, comment, userName: name }),
          });
          fetchProducts();
          showToast('Thank you! Your review has been posted.');
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onApplyCoupon={handleApplyCoupon}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        shippingState={shippingState}
        onShippingStateChange={(st) => {
          setShippingState(st);
          syncCart(st);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveWishlist={(id) => setWishlist(prev => prev.filter(p => p.id !== id))}
        onMoveToCart={(product) => {
          handleAddToCart(product);
          showToast(`Moved ${product.title} to bag`);
        }}
      />

      <AiStylistModal
        isOpen={isAiStylistOpen}
        onClose={() => setIsAiStylistOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onAddToCart={(p) => handleAddToCart(p)}
      />

      <SizeChartModal
        isOpen={isSizeChartOpen}
        onClose={() => setIsSizeChartOpen(false)}
        categoryName={selectedProduct?.categoryName || 'Oversized Menswear'}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onOrderSuccess={handleOrderSuccess}
      />

      <CustomerAccountModal
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        currentUser={currentUser}
        onUpdateUser={(u) => {
          setCurrentUser(u);
          showToast('Profile updated!');
        }}
        onLogout={() => {
          setCurrentUser(null);
          showToast('Signed out of account');
        }}
        onTrackOrder={(order) => {
          setIsAccountModalOpen(false);
          setActiveTrackingOrder(order);
        }}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        wishlistCount={wishlist.length}
      />

      <OrderTrackingModal
        order={activeTrackingOrder}
        onClose={() => setActiveTrackingOrder(null)}
      />

      <AdminLoginModal
        isOpen={isAdminLoginModalOpen}
        onClose={() => setIsAdminLoginModalOpen(false)}
        onAdminAuthSuccess={() => {
          setIsAdminAuthenticated(true);
          setIsAdminPortalOpen(true);
          showToast('Admin authenticated successfully');
        }}
      />

      {/* Brand Logo Upload & Manager Modal */}
      <BrandLogoModal
        isOpen={isLogoModalOpen}
        onClose={() => setIsLogoModalOpen(false)}
        currentLogoUrl={currentBrandLogo}
        onLogoUpdated={(newUrl) => {
          setCurrentBrandLogo(newUrl);
          showToast(newUrl ? 'Exact brand logo updated successfully!' : 'Reset to default logo');
        }}
      />

      {/* Mobile Slide-Up Filter Sheet (Ajio / Myntra style) */}
      <MobileFilterDrawer
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        selectedCategory={selectedCategory}
        onSelectCategory={(c) => {
          setSelectedCategory(c);
          setIsMobileFilterOpen(false);
        }}
        selectedFit={selectedFit}
        onSelectFit={setSelectedFit}
        selectedDiscount={selectedDiscount}
        onSelectDiscount={setSelectedDiscount}
        selectedPriceRange={selectedPriceRange}
        onSelectPriceRange={setSelectedPriceRange}
        selectedOccasion={selectedOccasion}
        onSelectOccasion={setSelectedOccasion}
        onResetFilters={handleResetFilters}
        hasActiveFilters={hasActiveFilters}
        totalProductsCount={products.length}
      />

      {/* Mobile Bottom Navigation Bar (Ajio / Myntra / Meesho style) */}
      <MobileBottomNav
        onGoHome={() => {
          setSelectedCategory('');
          handleResetFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCategories={() => setIsMobileFilterOpen(true)}
        onOpenAiStylist={() => setIsAiStylistOpen(true)}
        onOpenOrders={() => setIsAccountModalOpen(true)}
        onOpenAccount={() => setIsAccountModalOpen(true)}
        cartCount={totalCartCount}
      />

    </div>
  );
}
