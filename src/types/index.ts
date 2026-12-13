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
  mrp: number;
  price: number;
  discountPercentage: number;
  fit: 'Oversized' | 'Relaxed' | 'Slim' | 'Regular' | 'Boxy';
  fabric: string;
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
  shippingAddress: {
    fullName: string;
    addressLine1: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
  };
  items: CartItem[];
  subtotal: number;
  totalDiscount: number;
  couponCode?: string;
  couponDiscount: number;
  taxAmount: number;
  gstBreakdown: GSTBreakdown[];
  shippingFee: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  paymentId?: string;
  orderStatus: string;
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
