export type Money = number; // stored as whole-cent-safe decimal USD

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  parentId?: string;
}

export interface ProductVariant {
  id: string;
  size?: string;
  color?: string;
  colorHex?: string;
  sku: string;
  stock: number;
  priceDelta?: number;
}

export interface ProductImage {
  url: string;
  alt: string;
}

export type ProductStatus = "active" | "draft" | "archived";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categoryId: string;
  description: string;
  shortDescription: string;
  price: Money;
  compareAtPrice?: Money;
  currency: "USD";
  images: ProductImage[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  stock: number;
  sku: string;
  tags: string[];
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  status: ProductStatus;
  material?: string;
  care?: string[];
  shippingNote?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface PaymentMethodOnFile {
  id: string;
  type: "visa" | "mastercard" | "amex" | "paypal";
  last4: string;
  expiry: string;
  isDefault: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone: string;
  joinedAt: string;
  status: "active" | "vip" | "inactive";
  ordersCount: number;
  totalSpent: Money;
  lastOrderAt?: string;
  addresses: Address[];
  paymentMethods: PaymentMethodOnFile[];
}

export type OrderStatus =
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  variant?: string;
  price: Money;
  quantity: number;
}

export interface OrderTimelineEvent {
  label: string;
  date: string;
  done: boolean;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: Money;
  discount: Money;
  shipping: Money;
  tax: Money;
  total: Money;
  paymentMethod: string;
  shippingAddress: Address;
  createdAt: string;
  updatedAt: string;
  timeline: OrderTimelineEvent[];
  trackingNumber?: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  customerAvatar?: string;
  rating: number;
  title: string;
  content: string;
  createdAt: string;
  status: "approved" | "pending" | "rejected";
  verified: boolean;
  helpfulCount: number;
}

export type DiscountType = "percentage" | "fixed" | "free_shipping";

export interface Discount {
  id: string;
  code: string;
  type: DiscountType;
  value: number;
  minOrder?: number;
  usageLimit: number;
  usageCount: number;
  startsAt: string;
  expiresAt: string;
  status: "active" | "scheduled" | "expired";
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}
