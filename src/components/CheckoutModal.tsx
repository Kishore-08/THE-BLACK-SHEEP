import React, { useState } from 'react';
import { Cart, Order } from '../types/index.ts';
import { X, ShieldCheck, CreditCard, Truck, CheckCircle2, ArrowRight } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Cart;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onOrderSuccess,
}) => {
  const [email, setEmail] = useState('customer@example.com');
  const [fullName, setFullName] = useState('Aarav Sharma');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [addressLine1, setAddressLine1] = useState('Flat 402, Green Glen Layout');
  const [city, setCity] = useState('Bengaluru');
  const [state, setState] = useState('Karnataka');
  const [pincode, setPincode] = useState('560103');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'stripe' | 'cod'>('razorpay');
  const [selectedCourier, setSelectedCourier] = useState('Delhivery Surface');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerEmail: email,
          customerName: fullName,
          shippingAddress: {
            fullName,
            addressLine1,
            city,
            state,
            pincode,
            phone,
          },
          items: cart.items,
          subtotal: cart.subtotal,
          totalDiscount: cart.totalDiscount,
          couponCode: cart.couponCode,
          couponDiscount: cart.couponDiscount,
          shippingFee: cart.shippingFee,
          paymentMethod,
          courierName: selectedCourier,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create order. Please check all fields.');
      }

      const data = await response.json();
      setIsProcessing(false);
      onOrderSuccess(data.order);
    } catch (err: any) {
      setIsProcessing(false);
      setErrorMessage(err.message || 'Payment processing failed.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-stone-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div>
            <h2 className="font-serif text-lg font-bold text-stone-900">Secure Checkout</h2>
            <p className="text-xs font-mono text-stone-500">Razorpay / Stripe Gateway • Shiprocket Logistics Dispatch</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-stone-400 hover:text-stone-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmitOrder} className="overflow-y-auto flex-1 p-6 space-y-6">
          
          {errorMessage && (
            <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs font-mono">
              {errorMessage}
            </div>
          )}

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono mb-3">
              1. Customer Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-stone-600 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs"
                />
              </div>
              <div>
                <label className="block text-stone-600 mb-1">Email (for Resend Invoice)</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-stone-600 mb-1">Phone Number (for OTP & Shiprocket Delivery)</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs font-mono"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono mb-3">
              2. Shipping Address & GST Nexus
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block text-stone-600 mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs"
                />
              </div>
              <div>
                <label className="block text-stone-600 mb-1">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs"
                />
              </div>
              <div>
                <label className="block text-stone-600 mb-1">State (Determines CGST/SGST vs IGST)</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs"
                >
                  <option value="Karnataka">Karnataka (Warehouse Origin - CGST+SGST)</option>
                  <option value="Maharashtra">Maharashtra (Inter-state - IGST)</option>
                  <option value="Delhi">Delhi (Inter-state - IGST)</option>
                  <option value="Tamil Nadu">Tamil Nadu (Inter-state - IGST)</option>
                  <option value="Telangana">Telangana (Inter-state - IGST)</option>
                  <option value="Gujarat">Gujarat (Inter-state - IGST)</option>
                </select>
              </div>
              <div>
                <label className="block text-stone-600 mb-1">Pincode</label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs font-mono"
                />
              </div>
            </div>
          </div>

          {/* Courier Selection */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono mb-3">
              3. Shiprocket Logistics Partner
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {[
                { name: 'Delhivery Surface', time: '3-4 Days', tag: 'Standard' },
                { name: 'Blue Dart Air Express', time: '1-2 Days', tag: 'Air Priority' },
                { name: 'DTDC Priority', time: '2-3 Days', tag: 'Fast' },
              ].map((c) => (
                <div
                  key={c.name}
                  onClick={() => setSelectedCourier(c.name)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedCourier === c.name
                      ? 'border-stone-900 bg-stone-100 font-semibold'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span>{c.name}</span>
                    <span className="text-[10px] font-mono px-1 bg-stone-200 rounded">{c.tag}</span>
                  </div>
                  <div className="text-[11px] text-stone-500 font-mono mt-1">{c.time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono mb-3">
              4. Payment Method
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {[
                { id: 'razorpay', label: 'Razorpay (India UPI / Cards)', desc: 'Fastest via GPay, PhonePe, Cards' },
                { id: 'stripe', label: 'Stripe (Global Cards)', desc: 'Visa, Mastercard, Amex USD/EUR' },
                { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when delivered to doorstep' },
              ].map((m) => (
                <div
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id as any)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    paymentMethod === m.id
                      ? 'border-stone-900 bg-stone-100 font-semibold'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div>{m.label}</div>
                  <div className="text-[10px] text-stone-500 mt-1">{m.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary box */}
          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs font-mono space-y-1">
            <div className="flex justify-between text-stone-600">
              <span>Items Total:</span>
              <span>₹{cart.subtotal.toLocaleString('en-IN')}</span>
            </div>
            {cart.couponDiscount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Coupon Discount Applied:</span>
                <span>-₹{cart.couponDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-stone-600">
              <span>GST Breakdown (Apparel 5%/12%):</span>
              <span>₹{cart.taxAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Shiprocket Logistics:</span>
              <span>{cart.shippingFee === 0 ? 'FREE' : `₹${cart.shippingFee}`}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-stone-900 border-t border-stone-300 pt-2">
              <span>Payable Amount:</span>
              <span>₹{cart.grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
          >
            {isProcessing ? (
              <span>Confirming with Gateway & Dispatching AWB...</span>
            ) : (
              <>
                <span>Complete Order & Generate Shiprocket AWB</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
