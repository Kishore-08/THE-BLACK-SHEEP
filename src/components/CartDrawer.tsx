import React, { useState } from 'react';
import { Cart, CartItem } from '../types/index.ts';
import { X, Trash2, Tag, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Cart;
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onApplyCoupon: (code: string) => void;
  onProceedToCheckout: () => void;
  shippingState: string;
  onShippingStateChange: (state: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onApplyCoupon,
  onProceedToCheckout,
  shippingState,
  onShippingStateChange,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    onApplyCoupon(couponInput.trim());
    setCouponInput('');
  };

  const isInterState = shippingState.trim().toLowerCase() !== 'karnataka';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-stone-200">
        
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-stone-900" />
            <h2 className="font-serif text-lg font-bold text-stone-900">Your Tailoring Bag</h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-stone-200 text-stone-700">
              {cart.items.reduce((s, i) => s + i.quantity, 0)} items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body / Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="font-serif text-stone-600 font-medium">Your bag is empty.</p>
              <p className="text-xs text-stone-400 font-mono">Explore our heavyweight essentials and artisanal weaves.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div key={item.id} className="flex gap-4 p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-20 object-cover rounded-lg bg-stone-200 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif text-xs font-bold text-stone-900 line-clamp-1">{item.title}</h4>
                      <p className="text-[11px] font-mono text-stone-500">
                        Size: {item.size} • Color: {item.color}
                      </p>
                      <p className="text-[10px] font-mono text-stone-400">HSN: {item.hsnCode}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-stone-300 rounded bg-white text-xs font-mono">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-stone-600 hover:bg-stone-100"
                        >
                          -
                        </button>
                        <span className="px-2 font-bold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-stone-600 hover:bg-stone-100"
                        >
                          +
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-stone-900">
                          ₹{item.totalPrice.toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-stone-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer & Calculation Area */}
        {cart.items.length > 0 && (
          <div className="p-6 border-t border-stone-200 bg-stone-50 space-y-4">
            
            {/* Coupon Code Section */}
            <form onSubmit={handleCouponSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Coupon (e.g. WELCOME10)"
                  className="w-full pl-8 pr-3 py-1.5 bg-white border border-stone-300 rounded-lg text-xs font-mono uppercase focus:border-stone-500 outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-3 py-1.5 bg-stone-900 text-white rounded-lg text-xs font-mono font-medium hover:bg-stone-800"
              >
                Apply
              </button>
            </form>

            {cart.couponCode && (
              <div className="flex items-center justify-between text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                <span>Code {cart.couponCode} applied (-₹{cart.couponDiscount})</span>
                <span className="font-bold">Active</span>
              </div>
            )}

            {/* Destination State for GST */}
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-stone-500">Shipping State (GST Nexus):</span>
              <select
                value={shippingState}
                onChange={(e) => onShippingStateChange(e.target.value)}
                className="p-1 bg-white border border-stone-300 rounded text-xs"
              >
                <option value="Karnataka">Karnataka (Intra-State: CGST+SGST)</option>
                <option value="Maharashtra">Maharashtra (Inter-State: IGST)</option>
                <option value="Delhi">Delhi (Inter-State: IGST)</option>
                <option value="Tamil Nadu">Tamil Nadu (Inter-State: IGST)</option>
                <option value="West Bengal">West Bengal (Inter-State: IGST)</option>
              </select>
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs font-mono border-t border-stone-200 pt-3">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal:</span>
                <span>₹{cart.subtotal.toLocaleString('en-IN')}</span>
              </div>

              {cart.couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount:</span>
                  <span>-₹{cart.couponDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between text-stone-600">
                <span>
                  Apparel GST {isInterState ? '(IGST 100%)' : '(CGST 50% + SGST 50%)'}:
                </span>
                <span>₹{cart.taxAmount.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between text-stone-600">
                <span>Shiprocket Delivery:</span>
                <span>{cart.shippingFee === 0 ? 'FREE (Orders &ge; ₹1,499)' : `₹${cart.shippingFee}`}</span>
              </div>

              <div className="flex justify-between text-sm font-bold text-stone-900 border-t border-stone-300 pt-2 font-mono">
                <span>Grand Total:</span>
                <span>₹{cart.grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={onProceedToCheckout}
              className="w-full flex items-center justify-center gap-2 py-3 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all shadow-md hover:shadow-lg"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
