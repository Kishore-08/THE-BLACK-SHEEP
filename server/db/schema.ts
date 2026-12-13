/**
 * The Black Sheep - Menswear E-Commerce Platform Database Schema
 * Modern e-commerce domain model inspired by Ajio, Myntra, Meesho, Amazon
 */

export interface ProductVariant {
  id: string;
  productId: string;
  sku: string;
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL';
  color: string;
  colorHex: string;
  inventoryQuantity: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  categoryId: string;
  categoryName: string;
  collectionName: string;
  mrp: number; // Maximum Retail Price (e.g. ₹1,999)
  price: number; // Selling Price (e.g. ₹899)
  discountPercentage: number; // e.g. 55% OFF
  fit: 'Oversized' | 'Relaxed' | 'Slim' | 'Regular' | 'Boxy';
  fabric: string; // e.g. "100% Super Combed Cotton", "Heavy French Terry"
  occasion: 'Streetwear' | 'Casual' | 'Partywear' | 'Smart Casual' | 'Athleisure';
  badge?: 'TRENDING' | 'BESTSELLER' | '50% OFF' | 'HOT SELLER' | 'LIMITED DROP' | 'DEAL OF THE DAY';
  hsnCode: string;
  images: string[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  tags: string[];
  isPublished: boolean;
  isDealOfTheDay?: boolean;
  returnPolicy: string;
  deliveryDays: number;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  phone?: string;
  role: 'customer' | 'admin';
  address?: Address;
  createdAt: string;
}

export interface Address {
  id: string;
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  phone: string;
}

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  title: string;
  image: string;
  size: string;
  color: string;
  fit: string;
  unitPrice: number;
  mrp: number;
  quantity: number;
  totalPrice: number;
  hsnCode: string;
}

export interface Cart {
  id: string;
  userId?: string;
  items: CartItem[];
  subtotal: number;
  mrpTotal: number;
  totalDiscount: number;
  couponCode?: string;
  couponDiscount: number;
  taxAmount: number;
  shippingFee: number;
  grandTotal: number;
  updatedAt: string;
}

export interface GSTBreakdown {
  hsnCode: string;
  itemSubtotal: number;
  applicableRate: number;
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  igstRate: number;
  igstAmount: number;
  totalTax: number;
  isInterState: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerEmail: string;
  customerName: string;
  shippingAddress: Address;
  items: CartItem[];
  subtotal: number;
  totalDiscount: number;
  couponCode?: string;
  couponDiscount: number;
  taxAmount: number;
  gstBreakdown: GSTBreakdown[];
  shippingFee: number;
  totalAmount: number;
  paymentMethod: 'razorpay' | 'stripe' | 'cod';
  paymentStatus: 'pending' | 'captured' | 'failed' | 'refunded';
  paymentId?: string;
  orderStatus: 'placed' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shiprocketAwb?: string;
  shiprocketCourier?: string;
  shiprocketTrackingUrl?: string;
  trackingHistory: {
    status: string;
    description: string;
    location: string;
    timestamp: string;
  }[];
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
  userImage?: string;
  createdAt: string;
}

export interface Coupon {
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  isActive: boolean;
  expiresAt: string;
}
