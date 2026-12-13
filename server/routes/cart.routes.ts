import { Router } from 'express';
import { db } from '../db/store.ts';
import { Cart, CartItem } from '../db/schema.ts';
import { calculateApparelGST } from '../services/gst.service.ts';

export const cartRouter = Router();

function getOrCreateCart(cartId: string): Cart {
  let cart = db.carts.get(cartId);
  if (!cart) {
    cart = {
      id: cartId,
      items: [],
      subtotal: 0,
      mrpTotal: 0,
      totalDiscount: 0,
      couponCode: undefined,
      couponDiscount: 0,
      taxAmount: 0,
      shippingFee: 0,
      grandTotal: 0,
      updatedAt: new Date().toISOString(),
    };
    db.carts.set(cartId, cart);
  }
  return cart;
}

function recalculateCart(cart: Cart, state: string = 'Karnataka'): Cart {
  const subtotal = cart.items.reduce((sum, item) => sum + item.totalPrice, 0);
  const mrpTotal = cart.items.reduce((sum, item) => sum + (item.mrp * item.quantity), 0);
  let couponDiscount = 0;

  if (cart.couponCode) {
    const coupon = db.coupons.find(c => c.code === cart.couponCode && c.isActive);
    if (coupon && subtotal >= coupon.minOrderValue) {
      if (coupon.discountType === 'percentage') {
        couponDiscount = (subtotal * coupon.discountValue) / 100;
      } else {
        couponDiscount = Math.min(coupon.discountValue, subtotal);
      }
    } else {
      cart.couponCode = undefined;
    }
  }

  const discountProportion = subtotal > 0 ? couponDiscount / subtotal : 0;
  const gstResult = calculateApparelGST(cart.items, state, discountProportion);
  const taxAmount = gstResult.totalTax;

  // Free shipping over ₹999
  const shippingFee = subtotal === 0 ? 0 : (subtotal >= 999 ? 0 : 79);
  const grandTotal = Math.max(0, subtotal - couponDiscount + taxAmount + shippingFee);

  cart.subtotal = Number(subtotal.toFixed(2));
  cart.mrpTotal = Number(mrpTotal.toFixed(2));
  cart.totalDiscount = Number((mrpTotal - subtotal + couponDiscount).toFixed(2));
  cart.couponDiscount = Number(couponDiscount.toFixed(2));
  cart.taxAmount = Number(taxAmount.toFixed(2));
  cart.shippingFee = shippingFee;
  cart.grandTotal = Number(grandTotal.toFixed(2));
  cart.updatedAt = new Date().toISOString();

  return cart;
}

// GET /api/cart/:cartId
cartRouter.get('/:cartId', (req, res) => {
  const { cartId } = req.params;
  const state = String(req.query.state || 'Karnataka');
  const cart = getOrCreateCart(cartId);
  const updated = recalculateCart(cart, state);
  return res.json({ cart: updated });
});

// POST /api/cart/:cartId/items
cartRouter.post('/:cartId/items', (req, res) => {
  const { cartId } = req.params;
  const { productId, variantId, quantity = 1 } = req.body;

  const product = db.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const variant = product.variants.find(v => v.id === variantId) || product.variants[0];
  if (!variant) {
    return res.status(404).json({ error: 'Variant not found' });
  }

  const cart = getOrCreateCart(cartId);
  const existingItemIndex = cart.items.findIndex(i => i.variantId === variant.id);

  if (existingItemIndex > -1) {
    cart.items[existingItemIndex].quantity += Number(quantity);
    cart.items[existingItemIndex].totalPrice = cart.items[existingItemIndex].quantity * cart.items[existingItemIndex].unitPrice;
  } else {
    const newItem: CartItem = {
      id: `item_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      productId: product.id,
      variantId: variant.id,
      title: `${product.title} - ${variant.size}`,
      image: product.images[0],
      size: variant.size,
      color: variant.color,
      fit: product.fit,
      unitPrice: product.price,
      mrp: product.mrp,
      quantity: Number(quantity),
      totalPrice: product.price * Number(quantity),
      hsnCode: product.hsnCode,
    };
    cart.items.push(newItem);
  }

  const updated = recalculateCart(cart);
  return res.json({ cart: updated });
});

// PUT /api/cart/:cartId/items/:itemId
cartRouter.put('/:cartId/items/:itemId', (req, res) => {
  const { cartId, itemId } = req.params;
  const { quantity } = req.body;

  const cart = getOrCreateCart(cartId);
  const itemIndex = cart.items.findIndex(i => i.id === itemId);

  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Cart item not found' });
  }

  if (Number(quantity) <= 0) {
    cart.items.splice(itemIndex, 1);
  } else {
    cart.items[itemIndex].quantity = Number(quantity);
    cart.items[itemIndex].totalPrice = cart.items[itemIndex].quantity * cart.items[itemIndex].unitPrice;
  }

  const updated = recalculateCart(cart);
  return res.json({ cart: updated });
});

// DELETE /api/cart/:cartId/items/:itemId
cartRouter.delete('/:cartId/items/:itemId', (req, res) => {
  const { cartId, itemId } = req.params;
  const cart = getOrCreateCart(cartId);
  cart.items = cart.items.filter(i => i.id !== itemId);
  const updated = recalculateCart(cart);
  return res.json({ cart: updated });
});

// POST /api/cart/:cartId/coupon
cartRouter.post('/:cartId/coupon', (req, res) => {
  const { cartId } = req.params;
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'Coupon code is required' });
  }

  const coupon = db.coupons.find(c => c.code.toUpperCase() === String(code).trim().toUpperCase() && c.isActive);
  if (!coupon) {
    return res.status(404).json({ error: 'Invalid or expired coupon code' });
  }

  const cart = getOrCreateCart(cartId);
  if (cart.subtotal < coupon.minOrderValue) {
    return res.status(400).json({
      error: `Minimum order value for code ${coupon.code} is ₹${coupon.minOrderValue}`,
    });
  }

  cart.couponCode = coupon.code;
  const updated = recalculateCart(cart);
  return res.json({
    message: `Coupon ${coupon.code} applied!`,
    cart: updated,
  });
});
