import React from 'react';
import { Order } from '../types/index.ts';
import { X, CheckCircle2, Truck, Package, MapPin, Receipt, ArrowRight, Clock } from 'lucide-react';

interface OrderTrackingModalProps {
  order: Order | null;
  onClose: () => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-stone-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-stone-900">Order {order.orderNumber}</h2>
              <p className="text-xs font-mono text-stone-500">
                Shiprocket AWB: <strong className="text-stone-800">{order.shiprocketAwb}</strong> ({order.shiprocketCourier})
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-stone-400 hover:text-stone-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          
          {/* Order Status Banner */}
          <div className="p-4 bg-stone-900 text-white rounded-xl flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300">Live Consignment Status</div>
              <div className="text-lg font-bold uppercase tracking-tight font-serif mt-0.5">
                {order.orderStatus.replace('_', ' ')}
              </div>
            </div>
            <div className="text-right font-mono text-xs text-stone-300">
              <div>Courier: {order.shiprocketCourier}</div>
              <div className="text-[11px] text-emerald-400 font-semibold">Payment: {order.paymentStatus.toUpperCase()}</div>
            </div>
          </div>

          {/* Shiprocket Milestone Timeline */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono mb-4 flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Shiprocket Dispatch & Logistics Timeline</span>
            </h3>

            <div className="relative border-l-2 border-stone-200 ml-4 space-y-6 pl-6 font-mono text-xs">
              {order.trackingHistory?.map((event, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[31px] top-0.5 w-3.5 h-3.5 rounded-full border-2 border-white bg-emerald-600" />
                  <div className="flex items-center justify-between text-stone-800 font-bold">
                    <span>{event.status.replace('_', ' ')}</span>
                    <span className="text-[10px] text-stone-400 font-normal">
                      {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-stone-600 text-[11px] mt-0.5">{event.description}</p>
                  <p className="text-stone-400 text-[10px] mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{event.location}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Garments in this Order */}
          <div className="border-t border-stone-200 pt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono mb-3">
              Tailored Garment Items ({order.items.length})
            </h3>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-2.5 bg-stone-50 rounded-lg border border-stone-200 text-xs">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.title} className="w-10 h-12 object-cover rounded bg-stone-200" />
                    <div>
                      <div className="font-bold text-stone-900 font-serif">{item.title}</div>
                      <div className="text-[10px] font-mono text-stone-500">Size: {item.size} • Qty: {item.quantity} • HSN: {item.hsnCode}</div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-stone-800">₹{item.totalPrice.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* GST Tax Breakdown Table */}
          <div className="border-t border-stone-200 pt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 font-mono mb-2 flex items-center gap-1.5">
              <Receipt className="w-3.5 h-3.5 text-stone-600" />
              <span>Statutory Indian GST Tax Invoice Breakdown</span>
            </h3>
            <div className="overflow-x-auto border border-stone-200 rounded-lg text-xs font-mono">
              <table className="w-full text-left">
                <thead className="bg-stone-100 text-stone-600 uppercase text-[10px]">
                  <tr>
                    <th className="p-2">HSN Code</th>
                    <th className="p-2">Rate</th>
                    <th className="p-2">Taxable Subtotal</th>
                    <th className="p-2">CGST / SGST</th>
                    <th className="p-2">IGST</th>
                    <th className="p-2">Total Tax</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-700">
                  {order.gstBreakdown?.map((b, idx) => (
                    <tr key={idx}>
                      <td className="p-2 font-bold">{b.hsnCode}</td>
                      <td className="p-2">{b.applicableRate}%</td>
                      <td className="p-2">₹{b.itemSubtotal.toLocaleString('en-IN')}</td>
                      <td className="p-2">
                        {b.isInterState ? '-' : `₹${b.cgstAmount} + ₹${b.sgstAmount}`}
                      </td>
                      <td className="p-2">{b.isInterState ? `₹${b.igstAmount}` : '-'}</td>
                      <td className="p-2 font-bold text-stone-900">₹{b.totalTax}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3 flex justify-between items-center text-xs font-mono text-stone-600 bg-stone-50 p-3 rounded-lg border border-stone-200">
              <div>
                <span>Delivery: {order.shippingAddress.addressLine1}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-stone-900">Paid: ₹{order.totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-stone-200 bg-stone-50 flex items-center justify-between text-xs">
          <span className="font-mono text-stone-500">Official invoice dispatched to {order.customerEmail} via Resend.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg font-medium"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
