import { useState, useMemo, useCallback } from "react";
import { useCart } from "../context/CartContext";
import { useAddresses } from "./useAddresses";
import {
  CheckoutAddress,
  AppliedCoupon,
  PaymentMethod,
  CheckoutPricing,
  OrderConfirmation,
  PAYMENT_METHODS,
  VALID_COUPONS,
  FREE_DELIVERY_THRESHOLD,
  PLATFORM_FEE,
} from "../types/checkout";

// ─── Hook ─────────────────────────────────────────────────────────────────────
// Single hook that owns all checkout state and derived pricing.

interface UseCheckoutReturn {
  // Cart items (pass-through from CartContext)
  cartItemsArray: ReturnType<typeof useCart>["cartItems"] extends Record<string, infer T> ? T[] : never[];

  // Address
  addresses: CheckoutAddress[];
  selectedAddress: CheckoutAddress | null;
  selectAddress: (addr: CheckoutAddress) => void;
  isAddressesLoading: boolean;

  // Payment
  paymentMethods: PaymentMethod[];
  selectedPayment: PaymentMethod | null;
  selectPayment: (method: PaymentMethod) => void;

  // Coupon
  couponCode: string;
  setCouponCode: (code: string) => void;
  appliedCoupon: AppliedCoupon | null;
  couponError: string;
  applyCoupon: () => void;
  removeCoupon: () => void;

  // Notes
  notes: string;
  setNotes: (text: string) => void;

  // Pricing
  pricing: CheckoutPricing;

  // Order
  isPlacingOrder: boolean;
  canPlaceOrder: boolean;
  placeOrder: () => Promise<OrderConfirmation | null>;
}

export function useCheckout(): UseCheckoutReturn {
  const { cartItems, subtotal } = useCart();

  const cartItemsArray = useMemo(
    () => Object.values(cartItems),
    [cartItems]
  );

  // ── Address ──────────────────────────────────────────────────────────────
  const { addresses, defaultAddress, isLoading: isAddressesLoading } = useAddresses();
  const [userSelectedAddress, setUserSelectedAddress] = useState<CheckoutAddress | null>(null);

  const selectedAddress = userSelectedAddress || defaultAddress;
  const selectAddress = useCallback((addr: CheckoutAddress) => setUserSelectedAddress(addr), []);

  // ── Payment ───────────────────────────────────────────────────────────────
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);
  const selectPayment = useCallback((m: PaymentMethod) => setSelectedPayment(m), []);

  // ── Coupon ────────────────────────────────────────────────────────────────
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(null);
  const [couponError, setCouponError] = useState("");

  const applyCoupon = useCallback(() => {
    const key = couponCode.trim().toUpperCase();
    const found = VALID_COUPONS[key];
    if (!found) {
      setCouponError("Invalid coupon code. Please try again.");
      return;
    }
    if (key === "FLAT100" && subtotal < 999) {
      setCouponError("This coupon requires a minimum order of ₹999.");
      return;
    }
    setCouponError("");
    setAppliedCoupon({ code: key, ...found });
  }, [couponCode, subtotal]);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    setCouponCode("");
    setCouponError("");
  }, []);

  // ── Notes ─────────────────────────────────────────────────────────────────
  const [notes, setNotes] = useState("");

  // ── Pricing (derived, never duplicated state) ─────────────────────────────
  const pricing = useMemo<CheckoutPricing>(() => {
    const deliveryCharge = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 49;

    // Percentage-based coupon (PICKSY20 = 20%)
    let couponDiscount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.discountAmount > 0) {
        couponDiscount = appliedCoupon.discountAmount;
      } else if (appliedCoupon.code === "PICKSY20") {
        couponDiscount = Math.round(subtotal * 0.2);
      }
    }

    const grandTotal = subtotal - couponDiscount + deliveryCharge + PLATFORM_FEE;

    return {
      subtotal,
      productDiscount: 0,   // sourced from GQL productDiscount field later
      couponDiscount,
      deliveryCharge,
      platformFee: PLATFORM_FEE,
      grandTotal: Math.max(grandTotal, 0),
    };
  }, [subtotal, appliedCoupon]);

  // ── Order ─────────────────────────────────────────────────────────────────
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const canPlaceOrder =
    !!selectedAddress && !!selectedPayment && cartItemsArray.length > 0 && !isPlacingOrder;

  const placeOrder = useCallback(async (): Promise<OrderConfirmation | null> => {
    if (!canPlaceOrder || !selectedPayment) return null;
    setIsPlacingOrder(true);

    try {
      await new Promise((r) => setTimeout(r, 1200)); // Simulate API latency

      const orderId = `PKS-${Date.now().toString().slice(-6)}`;
      const confirmation: OrderConfirmation = {
        orderId,
        invoiceNo: `INV-${orderId}`,
        estimatedDelivery: "Tomorrow, 18 Jul",
        paymentMethod: selectedPayment.label,
        total: pricing.grandTotal,
      };
      return confirmation;
    } catch {
      return null;
    } finally {
      setIsPlacingOrder(false);
    }
  }, [canPlaceOrder, selectedPayment, pricing.grandTotal]);

  return {
    cartItemsArray,
    addresses,
    selectedAddress,
    selectAddress,
    isAddressesLoading,
    paymentMethods: PAYMENT_METHODS,
    selectedPayment,
    selectPayment,
    couponCode,
    setCouponCode,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
    notes,
    setNotes,
    pricing,
    isPlacingOrder,
    canPlaceOrder,
    placeOrder,
  };
}

