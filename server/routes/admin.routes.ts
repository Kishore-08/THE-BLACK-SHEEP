import { Router } from 'express';
import { db } from '../db/store.ts';
import { ShiprocketService } from '../services/shiprocket.service.ts';

export const adminRouter = Router();

// GET /api/admin/metrics
adminRouter.get('/metrics', (req, res) => {
  const totalRevenue = db.orders.reduce((sum, o) => sum + (o.paymentStatus === 'captured' ? o.totalAmount : 0), 0);
  const totalOrders = db.orders.length;
  const totalProducts = db.products.length;

  let totalStock = 0;
  let lowStockCount = 0;

  db.products.forEach(p => {
    p.variants.forEach(v => {
      totalStock += v.inventoryQuantity;
      if (v.inventoryQuantity < 15) {
        lowStockCount++;
      }
    });
  });

  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  // Category sales distribution
  const categoryCount: Record<string, number> = {};
  db.products.forEach(p => {
    categoryCount[p.categoryName] = (categoryCount[p.categoryName] || 0) + 1;
  });

  return res.json({
    totalRevenue: Number(totalRevenue.toFixed(2)),
    totalOrders,
    totalProducts,
    totalStock,
    lowStockCount,
    avgOrderValue: Number(avgOrderValue.toFixed(2)),
    categoryDistribution: categoryCount,
    recentOrders: db.orders.slice(0, 5),
  });
});

// GET /api/admin/products
adminRouter.get('/products', (req, res) => {
  return res.json({ products: db.products });
});

// POST /api/admin/products
adminRouter.post('/products', (req, res) => {
  try {
    const product = db.addProduct(req.body);
    return res.status(201).json({ product });
  } catch (err: any) {
    return res.status(400).json({ error: err.message || 'Failed to add product' });
  }
});

// PUT /api/admin/products/:id
adminRouter.put('/products/:id', (req, res) => {
  const { id } = req.params;
  const updated = db.updateProduct(id, req.body);
  if (!updated) return res.status(404).json({ error: 'Product not found' });
  return res.json({ product: updated });
});

// DELETE /api/admin/products/:id
adminRouter.delete('/products/:id', (req, res) => {
  const { id } = req.params;
  const deleted = db.deleteProduct(id);
  if (!deleted) return res.status(404).json({ error: 'Product not found' });
  return res.json({ success: true, id });
});

// GET /api/admin/orders
adminRouter.get('/orders', (req, res) => {
  return res.json({ orders: db.orders });
});

// PATCH /api/admin/orders/:id/status
adminRouter.patch('/orders/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = db.orders.find(o => o.id === id || o.orderNumber === id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  order.orderStatus = status;
  if (status === 'delivered') {
    order.paymentStatus = 'captured';
  }

  return res.json({ order });
});

// POST /api/admin/orders/:id/generate-awb
adminRouter.post('/orders/:id/generate-awb', (req, res) => {
  const { id } = req.params;
  const { courier = 'Delhivery Surface' } = req.body;

  const order = db.orders.find(o => o.id === id || o.orderNumber === id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  const consignment = ShiprocketService.generateConsignment(order.orderNumber, order.shippingAddress, courier);
  order.shiprocketAwb = consignment.awb;
  order.shiprocketCourier = consignment.courier;
  order.shiprocketTrackingUrl = consignment.trackingUrl;
  order.orderStatus = 'shipped';
  order.trackingHistory.push({
    status: 'PICKED_UP',
    description: `Dispatched via ${consignment.courier} under AWB ${consignment.awb}`,
    location: 'The Black Sheep Central Fulfillment Hub, Bengaluru',
    timestamp: new Date().toISOString(),
  });

  return res.json({ order, consignment });
});

// GET /api/admin/coupons
adminRouter.get('/coupons', (req, res) => {
  return res.json({ coupons: db.coupons });
});

// POST /api/admin/coupons
adminRouter.post('/coupons', (req, res) => {
  const { code, description, discountType, discountValue, minOrderValue } = req.body;
  if (!code || !discountValue) {
    return res.status(400).json({ error: 'Code and discountValue are required' });
  }

  const newCoupon = {
    code: code.toUpperCase().trim(),
    description: description || `Save on your order`,
    discountType: discountType || 'percentage',
    discountValue: Number(discountValue),
    minOrderValue: Number(minOrderValue) || 999,
    isActive: true,
    expiresAt: '2026-12-31T23:59:59Z',
  };

  db.coupons.unshift(newCoupon);
  return res.status(201).json({ coupon: newCoupon });
});

// PATCH /api/admin/coupons/:code/toggle
adminRouter.patch('/coupons/:code/toggle', (req, res) => {
  const { code } = req.params;
  const coupon = db.coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
  if (!coupon) return res.status(404).json({ error: 'Coupon not found' });
  coupon.isActive = !coupon.isActive;
  return res.json({ coupon });
});

// PATCH /api/admin/inventory/variant/:id
adminRouter.patch('/inventory/variant/:id', (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  let targetVariant = null;
  for (const p of db.products) {
    const v = p.variants.find(item => item.id === id);
    if (v) {
      if (quantity !== undefined) {
        v.inventoryQuantity = Number(quantity);
        v.inStock = v.inventoryQuantity > 0;
      }
      targetVariant = v;
      break;
    }
  }

  if (!targetVariant) {
    return res.status(404).json({ error: 'Variant not found' });
  }

  return res.json({ variant: targetVariant });
});

// Brand Logo In-Memory and File Storage
let savedBrandLogoUrl: string | null = null;

// GET /api/admin/brand-logo
adminRouter.get('/brand-logo', (req, res) => {
  return res.json({ logoUrl: savedBrandLogoUrl });
});

// POST /api/admin/brand-logo
adminRouter.post('/brand-logo', (req, res) => {
  const { logoData } = req.body;
  if (!logoData) {
    return res.status(400).json({ error: 'No logoData provided' });
  }

  savedBrandLogoUrl = logoData;

  // Also write to public/brand-logo.png if base64 data
  try {
    const fs = require('fs');
    const path = require('path');
    if (logoData.startsWith('data:image')) {
      const base64Data = logoData.replace(/^data:image\/\w+;base64,/, '');
      const buffer = Buffer.from(base64Data, 'base64');
      const publicDir = path.resolve(process.cwd(), 'public');
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir, { recursive: true });
      }
      fs.writeFileSync(path.join(publicDir, 'brand-logo.png'), buffer);
    }
  } catch (e) {
    // Continue even if disk write fails in restricted environments
  }

  return res.json({ success: true, logoUrl: savedBrandLogoUrl });
});
