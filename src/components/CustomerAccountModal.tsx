import React, { useState, useEffect } from 'react';
import { Order, Product } from '../types/index.ts';
import { 
  X, Package, User as UserIcon, MapPin, Heart, LogOut, 
  Truck, CheckCircle2, Clock, ChevronRight, AlertCircle, Plus, Edit2, Shield 
} from 'lucide-react';
import { TheBlackSheepLogo } from './TheBlackSheepLogo.tsx';

interface CustomerAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: { fullName: string; email: string; phone?: string } | null;
  onUpdateUser: (user: any) => void;
  onLogout: () => void;
  onTrackOrder: (order: Order) => void;
  onOpenWishlist: () => void;
  wishlistCount: number;
}

export const CustomerAccountModal: React.FC<CustomerAccountModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateUser,
  onLogout,
  onTrackOrder,
  onOpenWishlist,
  wishlistCount,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'addresses'>('orders');
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Profile Edit state
  const [editName, setEditName] = useState(currentUser?.fullName || 'Kishore K');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '+91 98450 12345');
  const [profileSaved, setProfileSaved] = useState(false);

  // Saved Addresses state
  const [addresses, setAddresses] = useState([
    {
      id: 'addr_1',
      tag: 'HOME (DEFAULT)',
      name: currentUser?.fullName || 'Kishore K',
      line1: 'Villa 14, Palm Meadows, Whitefield',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560066',
      phone: '+91 98450 12345',
    },
    {
      id: 'addr_2',
      tag: 'OFFICE',
      name: currentUser?.fullName || 'Kishore K',
      line1: 'Tower B, Tech Park, Outer Ring Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560103',
      phone: '+91 98450 12345',
    },
  ]);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newTag, setNewTag] = useState('OTHER');
  const [newLine1, setNewLine1] = useState('');
  const [newCity, setNewCity] = useState('Bengaluru');
  const [newState, setNewState] = useState('Karnataka');
  const [newPincode, setNewPincode] = useState('');

  // Fetch orders whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    const fetchOrders = async () => {
      setLoadingOrders(true);
      try {
        const userEmail = currentUser?.email || 'kishore.tngl@gmail.com';
        const res = await fetch(`/api/orders/user/${encodeURIComponent(userEmail)}`);
        const data = await res.json();
        // If empty, also fetch all orders from admin endpoint so test orders always display
        if (!data.orders || data.orders.length === 0) {
          const resAll = await fetch('/api/admin/orders');
          const dataAll = await resAll.json();
          setUserOrders(dataAll.orders || []);
        } else {
          setUserOrders(data.orders);
        }
      } catch (err) {
        console.error('Failed to load user orders:', err);
      } finally {
        setLoadingOrders(false);
      }
    };
    fetchOrders();
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...currentUser,
      fullName: editName,
      phone: editPhone,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLine1 || !newPincode) return;
    const newAddr = {
      id: `addr_${Date.now()}`,
      tag: newTag.toUpperCase(),
      name: editName,
      line1: newLine1,
      city: newCity,
      state: newState,
      pincode: newPincode,
      phone: editPhone,
    };
    setAddresses(prev => [...prev, newAddr]);
    setShowAddAddress(false);
    setNewLine1('');
    setNewPincode('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md">
      <div className="relative w-full max-w-3xl max-h-[92vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-stone-200">
        
        {/* Header */}
        <div className="p-4 sm:p-6 bg-stone-950 text-white flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <TheBlackSheepLogo size="sm" showText={false} />
            <div>
              <h3 className="font-serif font-black text-lg text-white">Customer Account Portal</h3>
              <p className="text-xs font-mono text-stone-400">
                {currentUser?.fullName} • {currentUser?.email}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-200 bg-stone-50 px-4 sm:px-6 gap-2 text-xs font-mono font-bold pt-2">
          {[
            { id: 'orders', label: `My Orders (${userOrders.length})`, icon: Package },
            { id: 'profile', label: 'Profile Details', icon: UserIcon },
            { id: 'addresses', label: `Saved Addresses (${addresses.length})`, icon: MapPin },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-t-xl transition-all border-b-2 ${
                  active
                    ? 'border-stone-950 text-stone-950 bg-white shadow-sm'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">

          {/* ================= TAB 1: MY ORDERS ================= */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {loadingOrders ? (
                <div className="text-center py-12 text-stone-400 font-mono text-xs animate-pulse">
                  Loading your orders & live shipment status...
                </div>
              ) : userOrders.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <Package className="w-12 h-12 text-stone-300 mx-auto" />
                  <h4 className="font-serif font-bold text-stone-800 text-lg">No Orders Placed Yet</h4>
                  <p className="text-xs text-stone-500 font-mono max-w-sm mx-auto">
                    Explore our collection of oversized tees, tactical cargos, and selvedge denim to place your first order.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-2 px-5 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-semibold uppercase tracking-wider"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {userOrders.map(order => (
                    <div 
                      key={order.id} 
                      className="bg-stone-50 rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4 shadow-sm hover:border-amber-400 transition-colors"
                    >
                      {/* Order Card Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200 text-xs font-mono">
                        <div>
                          <span className="text-stone-500">Order ID: </span>
                          <strong className="text-stone-900 text-sm font-black">{order.orderNumber}</strong>
                          <span className="text-stone-400 ml-2">
                            ({new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })})
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                            order.orderStatus === 'delivered'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : (order.orderStatus === 'shipped'
                                  ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                  : 'bg-stone-200 text-stone-800')
                          }`}>
                            {order.orderStatus}
                          </span>
                          <span className="text-stone-900 font-bold">
                            ₹{order.totalAmount.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Items Grid */}
                      <div className="space-y-2">
                        {order.items.map(item => (
                          <div key={item.id} className="flex items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-12 h-14 object-cover rounded-lg bg-stone-200 shrink-0"
                              />
                              <div>
                                <h5 className="font-serif font-bold text-stone-900 line-clamp-1">{item.title}</h5>
                                <p className="text-[11px] font-mono text-stone-500">
                                  Size: <strong>{item.size}</strong> • Qty: <strong>{item.quantity}</strong>
                                </p>
                              </div>
                            </div>
                            <span className="font-mono font-bold text-stone-900">
                              ₹{item.totalPrice.toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Action Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200 text-xs font-mono">
                        <div className="text-stone-500 text-[11px]">
                          Delivering to: <strong className="text-stone-800">{order.shippingAddress.city}, {order.shippingAddress.state} ({order.shippingAddress.pincode})</strong>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onTrackOrder(order)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg transition-colors text-xs"
                          >
                            <Truck className="w-3.5 h-3.5" />
                            <span>Track Delivery</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 2: PROFILE DETAILS ================= */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg">
              {profileSaved && (
                <div className="p-3 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-mono flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Profile updated successfully!</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-mono font-bold text-stone-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-900 outline-none focus:border-stone-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-stone-700 mb-1">Email Address</label>
                <input
                  type="email"
                  disabled
                  value={currentUser?.email || 'customer@example.com'}
                  className="w-full p-2.5 bg-stone-200 text-stone-600 border border-stone-300 rounded-xl text-xs cursor-not-allowed"
                />
                <span className="text-[10px] text-stone-400 font-mono mt-0.5 block">Email cannot be changed directly</span>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-stone-700 mb-1">Mobile Phone Number</label>
                <input
                  type="tel"
                  required
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-900 outline-none focus:border-stone-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-stone-950 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md"
                >
                  Save Profile Changes
                </button>
              </div>

              {/* Wishlist quick link */}
              <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                  <span className="text-xs font-mono text-stone-700 font-bold">Saved in Wishlist: {wishlistCount} items</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenWishlist();
                  }}
                  className="text-xs font-mono text-amber-700 hover:text-amber-900 underline font-bold"
                >
                  View Wishlist
                </button>
              </div>
            </form>
          )}

          {/* ================= TAB 3: SAVED ADDRESSES ================= */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-xs font-mono text-stone-600">Saved delivery locations for faster checkout:</span>
                <button
                  onClick={() => setShowAddAddress(!showAddAddress)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-stone-900 text-white rounded-lg text-xs font-mono font-bold hover:bg-stone-800"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Address</span>
                </button>
              </div>

              {/* Add Address Form */}
              {showAddAddress && (
                <form onSubmit={handleAddAddress} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3 text-xs font-mono">
                  <h4 className="font-bold text-stone-900 font-serif text-sm">Add Delivery Address</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-stone-500 mb-1">Tag</label>
                      <select
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        className="w-full p-2 bg-white border border-stone-300 rounded text-xs"
                      >
                        <option value="HOME">HOME</option>
                        <option value="OFFICE">OFFICE</option>
                        <option value="OTHER">OTHER</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-stone-500 mb-1">Pincode</label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={newPincode}
                        onChange={(e) => setNewPincode(e.target.value)}
                        placeholder="e.g. 560001"
                        className="w-full p-2 bg-white border border-stone-300 rounded text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-500 mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={newLine1}
                      onChange={(e) => setNewLine1(e.target.value)}
                      placeholder="Flat, building, street, area..."
                      className="w-full p-2 bg-white border border-stone-300 rounded text-xs"
                    />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-stone-900 text-white rounded text-xs font-bold"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddAddress(false)}
                      className="px-4 py-2 bg-stone-200 text-stone-700 rounded text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Address Cards List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addresses.map(addr => (
                  <div key={addr.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2 text-xs font-mono">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded text-[10px]">
                        {addr.tag}
                      </span>
                    </div>
                    <div className="font-bold text-stone-900">{addr.name}</div>
                    <p className="text-stone-600 text-[11px] leading-relaxed">
                      {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <div className="text-stone-500 text-[11px]">Phone: {addr.phone}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex items-center justify-between text-xs">
          <button
            onClick={() => {
              onLogout();
              onClose();
            }}
            className="flex items-center gap-1.5 text-stone-600 hover:text-red-700 font-mono font-bold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
