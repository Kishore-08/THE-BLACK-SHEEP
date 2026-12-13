import React, { useState, useEffect } from 'react';
import { Product, Order, Coupon } from '../types/index.ts';
import { 
  Package, Plus, Trash2, Edit3, Shield, RefreshCw, X, Check, 
  Search, BarChart3, Truck, Tag, AlertTriangle, Layers, ArrowLeft,
  Image, Upload
} from 'lucide-react';
import { TheBlackSheepLogo } from './TheBlackSheepLogo.tsx';

interface AdminPortalProps {
  onClose: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'coupons' | 'inventory' | 'analytics' | 'logo'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // New Product Form state
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('cat_tees');
  const [formCategoryName, setFormCategoryName] = useState('Oversized T-Shirts');
  const [formFit, setFormFit] = useState<'Oversized' | 'Relaxed' | 'Slim' | 'Regular' | 'Boxy'>('Oversized');
  const [formOccasion, setFormOccasion] = useState<'Streetwear' | 'Casual' | 'Partywear' | 'Smart Casual'>('Streetwear');
  const [formMrp, setFormMrp] = useState(1999);
  const [formPrice, setFormPrice] = useState(899);
  const [formFabric, setFormFabric] = useState('100% Super Combed Heavy Cotton');
  const [formBadge, setFormBadge] = useState<'TRENDING' | 'BESTSELLER' | '50% OFF' | 'HOT SELLER' | 'LIMITED DROP'>('TRENDING');
  const [formImage, setFormImage] = useState('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800');
  const [formDescription, setFormDescription] = useState('Premium heavyweight drop-shoulder essential for men.');
  const [formStock, setFormStock] = useState(30);

  // Coupon form
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState(20);
  const [newCouponMinOrder, setNewCouponMinOrder] = useState(1499);

  const notify = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [resProd, resOrders, resCoupons, resMetrics] = await Promise.all([
        fetch('/api/products').then(r => r.json()),
        fetch('/api/admin/orders').then(r => r.json()),
        fetch('/api/admin/coupons').then(r => r.json()),
        fetch('/api/admin/metrics').then(r => r.json()),
      ]);
      setProducts(resProd.products || []);
      setOrders(resOrders.orders || []);
      setCoupons(resCoupons.coupons || []);
      setMetrics(resMetrics);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // --- Product CRUD ---
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        title: formTitle,
        categoryId: formCategory,
        categoryName: formCategoryName,
        fit: formFit,
        occasion: formOccasion,
        mrp: Number(formMrp),
        price: Number(formPrice),
        fabric: formFabric,
        badge: formBadge,
        images: [formImage],
        description: formDescription,
        hsnCode: formCategory === 'cat_tees' ? '6109' : (formCategory === 'cat_shirts' ? '6205' : '6203'),
        variants: [
          { id: `var_${Date.now()}_s`, sku: `BS-${Date.now().toString().slice(-4)}-S`, size: 'S', color: 'Black', colorHex: '#18181b', inventoryQuantity: formStock, inStock: true },
          { id: `var_${Date.now()}_m`, sku: `BS-${Date.now().toString().slice(-4)}-M`, size: 'M', color: 'Black', colorHex: '#18181b', inventoryQuantity: formStock, inStock: true },
          { id: `var_${Date.now()}_l`, sku: `BS-${Date.now().toString().slice(-4)}-L`, size: 'L', color: 'Black', colorHex: '#18181b', inventoryQuantity: formStock, inStock: true },
          { id: `var_${Date.now()}_xl`, sku: `BS-${Date.now().toString().slice(-4)}-XL`, size: 'XL', color: 'Black', colorHex: '#18181b', inventoryQuantity: formStock, inStock: true },
        ],
      };

      if (editingProduct) {
        // Update
        const res = await fetch(`/api/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          notify(`Updated product: ${formTitle}`);
          setEditingProduct(null);
        }
      } else {
        // Create
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          notify(`Added new product: ${formTitle}`);
          setIsAddModalOpen(false);
        }
      }
      fetchAllData();
      resetForm();
    } catch (err) {
      console.error('Failed to save product:', err);
    }
  };

  const handleDeleteProduct = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        notify(`Deleted product: ${title}`);
        fetchAllData();
      }
    } catch (err) {
      console.error('Failed to delete product:', err);
    }
  };

  const handleEditClick = (p: Product) => {
    setEditingProduct(p);
    setFormTitle(p.title);
    setFormCategory(p.categoryId);
    setFormCategoryName(p.categoryName);
    setFormFit(p.fit as any);
    setFormOccasion(p.occasion as any);
    setFormMrp(p.mrp);
    setFormPrice(p.price);
    setFormFabric(p.fabric);
    setFormBadge(p.badge as any || 'TRENDING');
    setFormImage(p.images[0] || '');
    setFormDescription(p.description);
    setFormStock(p.variants[0]?.inventoryQuantity || 25);
    setIsAddModalOpen(true);
  };

  const resetForm = () => {
    setFormTitle('');
    setFormMrp(1999);
    setFormPrice(899);
    setFormDescription('');
    setEditingProduct(null);
  };

  // --- Orders & Status ---
  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        notify(`Order status updated to ${status.toUpperCase()}`);
        fetchAllData();
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleGenerateAwb = async (orderId: string) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/generate-awb`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courier: 'Delhivery Surface' }),
      });
      if (res.ok) {
        notify('Generated Shiprocket AWB successfully!');
        fetchAllData();
      }
    } catch (err) {
      console.error('Failed to generate AWB:', err);
    }
  };

  // --- Coupons ---
  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode) return;
    try {
      const res = await fetch('/api/admin/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: newCouponCode,
          discountValue: newCouponDiscount,
          minOrderValue: newCouponMinOrder,
        }),
      });
      if (res.ok) {
        notify(`Created coupon: ${newCouponCode.toUpperCase()}`);
        setNewCouponCode('');
        fetchAllData();
      }
    } catch (err) {
      console.error('Failed to create coupon:', err);
    }
  };

  const handleToggleCoupon = async (code: string) => {
    try {
      await fetch(`/api/admin/coupons/${code}/toggle`, { method: 'PATCH' });
      fetchAllData();
    } catch (err) {
      console.error('Failed to toggle coupon:', err);
    }
  };

  // Filtered Products
  const filteredProducts = products.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.fit.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = !filterCategory || p.categoryId === filterCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="bg-stone-950 text-stone-100 min-h-screen py-6 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Toast */}
        {notification && (
          <div className="fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-amber-500 text-stone-950 font-bold rounded-xl shadow-2xl text-xs font-mono">
            <Check className="w-4 h-4" />
            <span>{notification}</span>
          </div>
        )}

        {/* Top Navbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 bg-stone-900 border border-stone-800 rounded-2xl">
          <div className="flex items-center gap-4">
            <TheBlackSheepLogo size="md" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold font-serif text-white">The Black Sheep Admin Portal</h1>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  Store Management Console
                </span>
              </div>
              <p className="text-xs text-stone-400">Products Catalog CRUD • Shiprocket Dispatch • Pricing & Sizing Controls</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchAllData}
              className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
              title="Refresh All Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-4 py-2 bg-white text-stone-950 font-bold text-xs rounded-xl hover:bg-stone-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Customer Store</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-stone-800 gap-2 overflow-x-auto text-xs font-mono font-medium no-scrollbar">
          {[
            { id: 'products', label: `Products Catalog (${products.length})`, icon: Package },
            { id: 'orders', label: `Orders & Fulfillment (${orders.length})`, icon: Truck },
            { id: 'coupons', label: `Coupons & Offers (${coupons.length})`, icon: Tag },
            { id: 'inventory', label: 'Stock Matrix', icon: Layers },
            { id: 'analytics', label: 'Business Analytics', icon: BarChart3 },
            { id: 'logo', label: 'Brand Logo & Assets', icon: Image },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
                  active
                    ? 'border-amber-500 text-amber-400 bg-stone-900 font-bold'
                    : 'border-transparent text-stone-400 hover:text-stone-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ================= TAB 1: PRODUCTS MANAGEMENT ================= */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-stone-900 rounded-2xl border border-stone-800">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search menswear..."
                    className="w-full pl-9 pr-3 py-1.5 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white placeholder:text-stone-500 outline-none focus:border-amber-500"
                  />
                </div>

                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="p-1.5 bg-stone-950 border border-stone-800 rounded-lg text-xs text-stone-300"
                >
                  <option value="">All Categories</option>
                  <option value="cat_tees">Oversized T-Shirts</option>
                  <option value="cat_shirts">Casual Shirts</option>
                  <option value="cat_hoodies">Hoodies</option>
                  <option value="cat_cargos">Cargos</option>
                  <option value="cat_denim">Selvedge Denim</option>
                  <option value="cat_jackets">Jackets</option>
                </select>
              </div>

              <button
                onClick={() => {
                  resetForm();
                  setIsAddModalOpen(true);
                }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>Add Men's Garment</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="overflow-x-auto border border-stone-800 rounded-2xl bg-stone-900/60">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-stone-950 text-stone-400 uppercase text-[10px] border-b border-stone-800">
                  <tr>
                    <th className="p-3">Garment</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Fit Style</th>
                    <th className="p-3">Pricing (₹)</th>
                    <th className="p-3">Discount</th>
                    <th className="p-3">Total Stock</th>
                    <th className="p-3">Badge</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800 text-stone-300">
                  {filteredProducts.map(p => {
                    const totalStock = p.variants.reduce((s, v) => s + v.inventoryQuantity, 0);
                    return (
                      <tr key={p.id} className="hover:bg-stone-800/60 transition-colors">
                        <td className="p-3 flex items-center gap-3">
                          <img src={p.images[0]} alt={p.title} className="w-12 h-14 object-cover rounded-lg bg-stone-800 shrink-0" />
                          <div>
                            <div className="font-serif font-bold text-white text-xs">{p.title}</div>
                            <div className="text-[10px] text-stone-500">{p.fabric}</div>
                          </div>
                        </td>
                        <td className="p-3 text-stone-300">{p.categoryName}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded bg-stone-800 text-amber-400 font-bold text-[10px]">
                            {p.fit}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="font-bold text-white">₹{p.price}</span>
                          <span className="text-stone-500 line-through ml-1 text-[10px]">₹{p.mrp}</span>
                        </td>
                        <td className="p-3 text-emerald-400 font-bold">{p.discountPercentage}% OFF</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded font-bold ${totalStock < 25 ? 'bg-rose-950 text-rose-400' : 'bg-stone-800 text-stone-300'}`}>
                            {totalStock} Units
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                            {p.badge || 'STANDARD'}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => handleEditClick(p)}
                            className="p-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg transition-colors"
                            title="Edit Product"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id, p.title)}
                            className="p-1.5 bg-stone-800 hover:bg-rose-900/60 text-stone-400 hover:text-rose-300 rounded-lg transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* ================= TAB 2: ORDERS & FULFILLMENT ================= */}
        {activeTab === 'orders' && (
          <div className="overflow-x-auto border border-stone-800 rounded-2xl bg-stone-900/60">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-stone-950 text-stone-400 uppercase text-[10px] border-b border-stone-800">
                <tr>
                  <th className="p-3">Order Number</th>
                  <th className="p-3">Customer & Location</th>
                  <th className="p-3">Items</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Payment</th>
                  <th className="p-3">Shiprocket AWB</th>
                  <th className="p-3">Fulfillment Status</th>
                  <th className="p-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800 text-stone-300">
                {orders.map(o => (
                  <tr key={o.id} className="hover:bg-stone-800/60">
                    <td className="p-3 font-bold text-amber-400">{o.orderNumber}</td>
                    <td className="p-3">
                      <div className="font-semibold text-white">{o.customerName}</div>
                      <div className="text-[10px] text-stone-400">{o.shippingAddress.city}, {o.shippingAddress.state} ({o.shippingAddress.pincode})</div>
                    </td>
                    <td className="p-3">{o.items.length} garments</td>
                    <td className="p-3 font-bold text-emerald-400">₹{o.totalAmount.toLocaleString('en-IN')}</td>
                    <td className="p-3 uppercase">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${o.paymentStatus === 'captured' ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'}`}>
                        {o.paymentStatus}
                      </span>
                    </td>
                    <td className="p-3">
                      {o.shiprocketAwb ? (
                        <span className="text-white font-bold">{o.shiprocketAwb}</span>
                      ) : (
                        <button
                          onClick={() => handleGenerateAwb(o.id)}
                          className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded text-[10px]"
                        >
                          Generate AWB
                        </button>
                      )}
                    </td>
                    <td className="p-3">
                      <select
                        value={o.orderStatus}
                        onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                        className="bg-stone-950 border border-stone-700 text-xs rounded p-1 text-white"
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing (Tailoring)</option>
                        <option value="shipped">Shipped (Shiprocket)</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-3 text-[10px] text-stone-500">
                      {new Date(o.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ================= TAB 3: COUPONS ================= */}
        {activeTab === 'coupons' && (
          <div className="space-y-6">
            
            {/* Create Coupon Form */}
            <form onSubmit={handleCreateCoupon} className="p-5 bg-stone-900 rounded-2xl border border-stone-800 space-y-3">
              <h3 className="font-serif font-bold text-white text-sm">Create New Men's Discount Coupon</h3>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div>
                  <label className="block text-stone-400 mb-1">Coupon Code</label>
                  <input
                    type="text"
                    required
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                    placeholder="e.g. MEGAPARTY"
                    className="w-full p-2 bg-stone-950 border border-stone-800 rounded-lg text-white outline-none uppercase"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Discount %</label>
                  <input
                    type="number"
                    required
                    value={newCouponDiscount}
                    onChange={(e) => setNewCouponDiscount(Number(e.target.value))}
                    className="w-full p-2 bg-stone-950 border border-stone-800 rounded-lg text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Min Order Value (₹)</label>
                  <input
                    type="number"
                    required
                    value={newCouponMinOrder}
                    onChange={(e) => setNewCouponMinOrder(Number(e.target.value))}
                    className="w-full p-2 bg-stone-950 border border-stone-800 rounded-lg text-white outline-none"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg uppercase tracking-wider"
                  >
                    Add Coupon
                  </button>
                </div>
              </div>
            </form>

            {/* Coupons List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {coupons.map(c => (
                <div key={c.code} className="p-4 bg-stone-900 border border-stone-800 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-base font-black text-amber-400">{c.code}</span>
                    <button
                      onClick={() => handleToggleCoupon(c.code)}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${c.isActive ? 'bg-emerald-950 text-emerald-300' : 'bg-stone-800 text-stone-500'}`}
                    >
                      {c.isActive ? 'ACTIVE' : 'DISABLED'}
                    </button>
                  </div>
                  <p className="text-xs text-stone-400">{c.description}</p>
                  <div className="text-[11px] font-mono text-stone-500 pt-1 border-t border-stone-800 flex justify-between">
                    <span>Discount: {c.discountValue}%</span>
                    <span>Min Order: ₹{c.minOrderValue}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ================= TAB 4: INVENTORY STOCK MATRIX ================= */}
        {activeTab === 'inventory' && (
          <div className="overflow-x-auto border border-stone-800 rounded-2xl bg-stone-900/60">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-stone-950 text-stone-400 uppercase text-[10px] border-b border-stone-800">
                <tr>
                  <th className="p-3">Garment Title</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Size S</th>
                  <th className="p-3">Size M</th>
                  <th className="p-3">Size L</th>
                  <th className="p-3">Size XL</th>
                  <th className="p-3">Size XXL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800 text-stone-300">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-stone-800/60">
                    <td className="p-3 font-semibold text-white">{p.title}</td>
                    <td className="p-3 text-stone-400">{p.categoryName}</td>
                    {['S', 'M', 'L', 'XL', 'XXL'].map(sz => {
                      const v = p.variants.find(item => item.size === sz);
                      return (
                        <td key={sz} className="p-3">
                          {v ? (
                            <span className={`px-2 py-0.5 rounded font-bold ${v.inventoryQuantity < 15 ? 'bg-rose-950 text-rose-300' : 'bg-stone-800 text-stone-300'}`}>
                              {v.inventoryQuantity}
                            </span>
                          ) : '-'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ================= TAB 5: ANALYTICS ================= */}
        {activeTab === 'analytics' && metrics && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="p-5 bg-stone-900 border border-stone-800 rounded-2xl">
                <div className="text-xs font-mono uppercase text-stone-400">Total Captured Sales</div>
                <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                  ₹{metrics.totalRevenue?.toLocaleString('en-IN')}
                </div>
                <div className="text-[11px] text-stone-500 mt-1">GST Invoices Dispatched</div>
              </div>
              <div className="p-5 bg-stone-900 border border-stone-800 rounded-2xl">
                <div className="text-xs font-mono uppercase text-stone-400">Total Orders</div>
                <div className="text-2xl font-bold font-mono text-white mt-1">
                  {metrics.totalOrders}
                </div>
                <div className="text-[11px] text-stone-500 mt-1">Across Karnataka & Pan-India</div>
              </div>
              <div className="p-5 bg-stone-900 border border-stone-800 rounded-2xl">
                <div className="text-xs font-mono uppercase text-stone-400">Active Menswear Styles</div>
                <div className="text-2xl font-bold font-mono text-amber-400 mt-1">
                  {metrics.totalProducts}
                </div>
                <div className="text-[11px] text-stone-500 mt-1">Tees, Shirts, Cargos & Denim</div>
              </div>
              <div className="p-5 bg-stone-900 border border-stone-800 rounded-2xl">
                <div className="text-xs font-mono uppercase text-stone-400">Avg Order Value (AOV)</div>
                <div className="text-2xl font-bold font-mono text-stone-200 mt-1">
                  ₹{metrics.avgOrderValue?.toLocaleString('en-IN')}
                </div>
                <div className="text-[11px] text-stone-500 mt-1">Healthy cart size</div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 6: BRAND LOGO & ASSETS ================= */}
        {activeTab === 'logo' && (
          <div className="space-y-6">
            <div className="p-6 bg-stone-900 border border-stone-800 rounded-3xl space-y-6">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold font-serif text-white">Brand Logo & Identity Management</h3>
                  <p className="text-xs text-stone-400">Upload your exact brand logo image. Changes apply across the entire store immediately.</p>
                </div>
              </div>

              {/* Current Logo Previews */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-stone-950 rounded-2xl border border-stone-800 flex flex-col items-center justify-center space-y-3 min-h-[180px]">
                  <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider">Preview on Dark Theme</span>
                  <div className="p-4 bg-stone-900 rounded-xl border border-stone-800 flex items-center justify-center">
                    <TheBlackSheepLogo size="lg" showText={true} />
                  </div>
                </div>

                <div className="p-6 bg-stone-100 rounded-2xl border border-stone-300 flex flex-col items-center justify-center space-y-3 min-h-[180px] text-stone-900">
                  <span className="text-[11px] font-mono text-stone-600 uppercase tracking-wider font-bold">Preview on Light Theme</span>
                  <div className="p-4 bg-stone-950 rounded-xl border border-stone-900 flex items-center justify-center">
                    <TheBlackSheepLogo size="lg" showText={true} />
                  </div>
                </div>
              </div>

              {/* Upload New Logo Box */}
              <div className="p-6 bg-stone-950 rounded-2xl border border-stone-800 space-y-4">
                <h4 className="text-sm font-bold text-white uppercase font-mono">Upload New Exact Brand Logo File</h4>
                <p className="text-xs text-stone-400">
                  Select your original brand logo image file (e.g. Gemini_Generated_Image_r2jqd6r2jqd6r2jq.png, PNG with transparent background, or SVG). No AI alteration will be performed.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <label className="flex items-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all shadow-lg">
                    <Upload className="w-4 h-4" />
                    <span>Choose Logo File</span>
                    <input
                      type="file"
                      accept="image/png, image/jpeg, image/svg+xml, image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = async () => {
                            const dataUrl = reader.result as string;
                            localStorage.setItem('blacksheep_brand_logo', dataUrl);
                            await fetch('/api/admin/brand-logo', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ logoData: dataUrl }),
                            }).catch(() => {});
                            window.dispatchEvent(new CustomEvent('brand-logo-updated', { detail: dataUrl }));
                            notify('Exact brand logo applied site-wide successfully!');
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>

                  <button
                    onClick={async () => {
                      localStorage.removeItem('blacksheep_brand_logo');
                      await fetch('/api/admin/brand-logo', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ logoData: null }),
                      }).catch(() => {});
                      window.dispatchEvent(new CustomEvent('brand-logo-updated', { detail: null }));
                      notify('Reset to default logo');
                    }}
                    className="flex items-center gap-2 px-4 py-3 bg-stone-800 hover:bg-stone-700 text-stone-300 font-mono text-xs rounded-xl transition-colors border border-stone-700"
                  >
                    <Trash2 className="w-4 h-4 text-rose-400" />
                    <span>Reset to Default</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* ================= ADD / EDIT PRODUCT MODAL ================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl max-h-[90vh] bg-stone-900 rounded-3xl border border-stone-800 shadow-2xl overflow-hidden flex flex-col">
            
            <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-stone-950">
              <h3 className="font-serif font-bold text-lg text-white">
                {editingProduct ? 'Edit Men\'s Garment' : 'Add New Men\'s Garment'}
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="overflow-y-auto flex-1 p-6 space-y-4 text-xs font-mono">
              <div>
                <label className="block text-stone-400 mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Vintage Wash Oversized Drop Tee"
                  className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-400 mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => {
                      setFormCategory(e.target.value);
                      const nameMap: any = {
                        cat_tees: 'Oversized T-Shirts',
                        cat_shirts: 'Casual Shirts',
                        cat_hoodies: 'Hoodies & Sweatshirts',
                        cat_cargos: 'Cargo Pants & Chinos',
                        cat_denim: 'Denim Jeans',
                        cat_jackets: 'Jackets & Shackets',
                      };
                      setFormCategoryName(nameMap[e.target.value] || 'Men\'s Wear');
                    }}
                    className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none"
                  >
                    <option value="cat_tees">Oversized T-Shirts</option>
                    <option value="cat_shirts">Casual Shirts</option>
                    <option value="cat_hoodies">Hoodies & Sweatshirts</option>
                    <option value="cat_cargos">Cargo Pants & Chinos</option>
                    <option value="cat_denim">Denim Jeans</option>
                    <option value="cat_jackets">Jackets & Shackets</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-400 mb-1">Fit Style</label>
                  <select
                    value={formFit}
                    onChange={(e) => setFormFit(e.target.value as any)}
                    className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none"
                  >
                    <option value="Oversized">Oversized</option>
                    <option value="Boxy">Boxy</option>
                    <option value="Relaxed">Relaxed</option>
                    <option value="Slim">Slim</option>
                    <option value="Regular">Regular</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-400 mb-1">MRP Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={formMrp}
                    onChange={(e) => setFormMrp(Number(e.target.value))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Sale Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Discount %</label>
                  <div className="p-2.5 bg-stone-800/80 rounded-xl text-amber-400 font-bold">
                    {Math.round(((formMrp - formPrice) / formMrp) * 100)}% OFF
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-400 mb-1">Fabric Composition</label>
                  <input
                    type="text"
                    value={formFabric}
                    onChange={(e) => setFormFabric(e.target.value)}
                    placeholder="e.g. 100% Super Combed Cotton"
                    className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-400 mb-1">Badge Tag</label>
                  <select
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value as any)}
                    className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none"
                  >
                    <option value="TRENDING">TRENDING</option>
                    <option value="BESTSELLER">BESTSELLER</option>
                    <option value="50% OFF">50% OFF</option>
                    <option value="HOT SELLER">HOT SELLER</option>
                    <option value="LIMITED DROP">LIMITED DROP</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-stone-400 mb-1">Image URL</label>
                <input
                  type="text"
                  required
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-400 mb-1">Stock Units per Size (S-XXL)</label>
                <input
                  type="number"
                  value={formStock}
                  onChange={(e) => setFormStock(Number(e.target.value))}
                  className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-400 mb-1">Product Description</label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full p-2.5 bg-stone-950 border border-stone-800 rounded-xl text-white outline-none"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl uppercase tracking-wider"
                >
                  {editingProduct ? 'Update Product' : 'Add to Catalog'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
