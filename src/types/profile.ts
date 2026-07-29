import { Address } from "./address";
export { Address } from "./address";

// ─── User Profile ─────────────────────────────────────────────────────────────
export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  bio?: string;
  joinDate?: string;
  stats?: {
    orders: number;
    wishlist: number;
    coupons: number;
    reviews?: number;
  };
}

// ─── Orders ───────────────────────────────────────────────────────────────────
export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled"
  | "Returned";

export interface OrderItem {
  uid: string;
  name: string;
  image?: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  invoiceNo: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  shippingCharge: number;
  discount: number;
  paymentMethod: string;
  address: Address;
  courierName?: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

// ─── Notifications ────────────────────────────────────────────────────────────
export type NotificationType = "order" | "offer" | "promo" | "system";

export interface Notification {
  id: string;
  title: string;
  body: string;
  date: string;
  type: NotificationType;
  isRead: boolean;
}

// ─── Coupons ──────────────────────────────────────────────────────────────────
export interface Coupon {
  code: string;
  description: string;
  discount: number; // percentage
  minOrder: number;
  expiresAt: string;
  isUsed: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const MOCK_USER: UserProfile = {
  name: "Abhinav Kumar",
  email: "abhinav@picksy.in",
  phone: "+91 98765 43210",
  bio: "Beauty & Skincare Enthusiast",
  joinDate: "Joined March 2023",
  stats: {
    orders: 12,
    wishlist: 5,
    coupons: 3,
    reviews: 2,
  }
};

const SAMPLE_ADDRESS: Address = {
  id: 10,
  fullName: "Abhinav Kumar",
  phone: "+91 98765 43210",
  label: "Home",
  addressLine1: "Flat 4B, Sunrise Apartments",
  addressLine2: "Near City Mall",
  city: "Ranchi",
  state: "Jharkhand",
  pinCode: "834001",
  country: "India",
  isDefault: true,
};

export const MOCK_ORDERS: Order[] = [
  {
    id: "PKS-2024-001",
    invoiceNo: "INV-2024-001",
    date: "15 Jul 2024",
    status: "Delivered",
    items: [
      { uid: "p1", name: "Lakme Absolute Lipstick", image: "", quantity: 2, price: 599 },
      { uid: "p2", name: "Maybelline Fit Me Foundation", image: "", quantity: 1, price: 499 },
    ],
    total: 1697,
    shippingCharge: 0,
    discount: 150,
    paymentMethod: "UPI",
    address: SAMPLE_ADDRESS,
    courierName: "Delhivery",
    trackingNumber: "DLV123456789",
    estimatedDelivery: "16 Jul 2024",
  },
  {
    id: "PKS-2024-002",
    invoiceNo: "INV-2024-002",
    date: "10 Jul 2024",
    status: "Shipped",
    items: [
      { uid: "p3", name: "Neutrogena Moisturizer SPF 50", image: "", quantity: 1, price: 799 },
    ],
    total: 799,
    shippingCharge: 49,
    discount: 0,
    paymentMethod: "Credit Card",
    address: SAMPLE_ADDRESS,
    courierName: "BlueDart",
    trackingNumber: "BD987654321",
    estimatedDelivery: "18 Jul 2024",
  },
  {
    id: "PKS-2024-003",
    invoiceNo: "INV-2024-003",
    date: "01 Jul 2024",
    status: "Cancelled",
    items: [
      { uid: "p4", name: "The Ordinary Niacinamide 10%", image: "", quantity: 1, price: 649 },
    ],
    total: 649,
    shippingCharge: 0,
    discount: 0,
    paymentMethod: "COD",
    address: SAMPLE_ADDRESS,
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", title: "Order Delivered!", body: "Your order PKS-2024-001 has been delivered.", date: "15 Jul", type: "order", isRead: false },
  { id: "n2", title: "Exclusive Offer", body: "Get 30% off on all skincare products today!", date: "14 Jul", type: "offer", isRead: true },
  { id: "n3", title: "New Arrivals", body: "Check out the new summer collection.", date: "12 Jul", type: "promo", isRead: true },
];

export const MOCK_COUPONS: Coupon[] = [
  { code: "PICKSY20", description: "20% off on orders above ₹999", discount: 20, minOrder: 999, expiresAt: "31 Jul 2024", isUsed: false },
  { code: "NEWUSER50", description: "Flat ₹50 off on your first order", discount: 0, minOrder: 0, expiresAt: "31 Dec 2024", isUsed: true },
];

export const ORDER_TRACKING_STEPS = [
  "Order Placed",
  "Confirmed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
] as const;
