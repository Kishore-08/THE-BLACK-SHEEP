import { Router } from 'express';
import { db } from '../db/store.ts';
import { calculateApparelGST } from '../services/gst.service.ts';
import { ShiprocketService } from '../services/shiprocket.service.ts';
import { EmailNotificationService } from '../services/email.service.ts';
import { Order } from '../db/schema.ts';

export const checkoutRouter = Router();

// POST /api/checkout/calculate-gst
checkoutRouter.post('/calculate-gst', (req, res) => {
  const { items, destinationState = 'Karnataka', couponDiscount = 0 } = req.body;
  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ error: 'Valid items array is required' });
  }

  const subtotal = items.reduce((s, i) => s + (i.totalPrice || i.unitPrice * i.quantity), 0);
  const discountProportion = subtotal > 0 ? Number(couponDiscount) / subtotal : 0;
  const result = calculateApparelGST(items, destinationState, discountProportion);

  return res.json({
    subtotal,
    couponDiscount: Number(couponDiscount),
    gstResult: result,
  });
});

// POST /api/checkout/shipping-rates
checkoutRouter.post('/shipping-rates', (req, res) => {
  const { pincode = '560001', items = [] } = req.body;
  const rates = ShiprocketService.estimateShippingRates(pincode, items);
  return res.json({ rates });
});

// POST /api/checkout/create-order
checkoutRouter.post('/create-order', async (req, res) => {
  const {
    customerEmail,
    customerName,
    shippingAddress,
    items,
    subtotal,
    totalDiscount = 0,
    couponCode,
    couponDiscount = 0,
    shippingFee = 0,
    paymentMethod = 'razorpay',
    courierName = 'Delhivery Surface',
  } = req.body;

  if (!customerEmail || !customerName || !shippingAddress || !items || items.length === 0) {
    return res.status(400).json({ error: 'Missing required order details' });
  }

  // 1. Recalculate official GST
  const discountProportion = subtotal > 0 ? couponDiscount / subtotal : 0;
  const gstResult = calculateApparelGST(items, shippingAddress.state || 'Karnataka', discountProportion);
  const taxAmount = gstResult.totalTax;
  const totalAmount = Number((subtotal - couponDiscount + taxAmount + shippingFee).toFixed(2));

  // 2. Generate Order Number
  const randomOrderNum = Math.floor(1000 + Math.random() * 9000);
  const orderNumber = `BS-2026-${randomOrderNum}`;

  // 3. Generate Shiprocket Consignment & AWB
  const consignment = ShiprocketService.generateConsignment(orderNumber, shippingAddress, courierName);

  // 4. Create Order Entity
  const newOrder: Order = {
    id: `ord_${Date.now()}`,
    orderNumber,
    customerEmail,
    customerName,
    shippingAddress,
    items,
    subtotal: Number(subtotal),
    totalDiscount: Number(totalDiscount),
    couponCode: couponCode || undefined,
    couponDiscount: Number(couponDiscount),
    taxAmount,
    gstBreakdown: gstResult.breakdowns,
    shippingFee: Number(shippingFee),
    totalAmount,
    paymentMethod,
    paymentStatus: paymentMethod === 'cod' ? 'pending' : 'captured',
    paymentId: `pay_${paymentMethod}_${Math.random().toString(36).substring(4, 12)}`,
    orderStatus: 'confirmed',
    shiprocketAwb: consignment.awb,
    shiprocketCourier: consignment.courier,
    shiprocketTrackingUrl: consignment.trackingUrl,
    trackingHistory: consignment.trackingHistory,
    createdAt: new Date().toISOString(),
  };

  // 5. Deduct inventory
  for (const item of items) {
    for (const prod of db.products) {
      const variant = prod.variants.find(v => v.id === item.variantId);
      if (variant) {
        variant.inventoryQuantity = Math.max(0, variant.inventoryQuantity - item.quantity);
        variant.inStock = variant.inventoryQuantity > 0;
      }
    }
  }

  db.orders.unshift(newOrder);

  // 6. Send transactional notification via Resend service
  await EmailNotificationService.sendOrderConfirmation(newOrder);

  return res.status(201).json({
    order: newOrder,
    gstSummary: gstResult.effectiveRateSummary,
  });
});
