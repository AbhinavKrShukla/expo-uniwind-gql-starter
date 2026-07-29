import { Address } from "./address";

export type CheckoutAddress = Address;

// ─── Payment ──────────────────────────────────────────────────────────────────
export type PaymentMethodType = "cod" | "upi" | "card" | "netbanking" | "wallet";

export interface PaymentMethod {
  id: PaymentMethodType;
  label: string;
  subtitle: string;
  icon: string;
}

// ─── Coupon ───────────────────────────────────────────────────────────────────
export interface AppliedCoupon {
  code: string;
  discountAmount: number;
  description: string;
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
export interface CheckoutPricing {
  subtotal: number;
  productDiscount: number;
  couponDiscount: number;
  deliveryCharge: number;
  platformFee: number;
  grandTotal: number;
}

// ─── Order Confirmation ───────────────────────────────────────────────────────
export interface OrderConfirmation {
  orderId: string;
  invoiceNo: string;
  estimatedDelivery: string;
  paymentMethod: string;
  total: number;
}

// ─── Static Data ─────────────────────────────────────────────────────────────

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: "upi",        label: "UPI",                  subtitle: "Pay via any UPI app",       icon: "account-balance" },
  { id: "card",       label: "Credit / Debit Card",   subtitle: "Visa, Mastercard, RuPay",   icon: "credit-card" },
  { id: "netbanking", label: "Net Banking",            subtitle: "All major banks supported", icon: "account-balance-wallet" },
  { id: "wallet",     label: "Wallet",                 subtitle: "Paytm, PhonePe, Amazon Pay", icon: "wallet" },
  { id: "cod",        label: "Cash on Delivery",       subtitle: "Pay when delivered",        icon: "payments" },
];

// Coupons validated client-side for now; replace with GQL mutation later
export const VALID_COUPONS: Record<string, Omit<AppliedCoupon, "code">> = {
  PICKSY20:  { discountAmount: 0,   description: "20% off (applied at checkout)" },
  NEWUSER50: { discountAmount: 50,  description: "Flat ₹50 off on first order" },
  FLAT100:   { discountAmount: 100, description: "Flat ₹100 off on orders ≥ ₹999" },
};

export const FREE_DELIVERY_THRESHOLD = 499;
export const PLATFORM_FEE = 5;
