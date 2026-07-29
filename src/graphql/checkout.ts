// ─── Checkout GraphQL Stubs ───────────────────────────────────────────────────
// These are placeholder strings that will be replaced with real mutations
// when the backend checkout APIs become available.
// Replace the stub bodies with real GQL documents; all call-sites in
// useCheckout.ts already pass the correct variables.

/** Future: Create a new order */
export const CREATE_ORDER = /* GraphQL */ `
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id
      invoiceNo
      estimatedDelivery
      status
    }
  }
`;

/** Future: Apply a coupon code to the active session/cart */
export const APPLY_COUPON = /* GraphQL */ `
  mutation ApplyCoupon($code: String!) {
    applyCoupon(code: $code) {
      code
      discountAmount
      description
      isValid
    }
  }
`;

/** Future: Remove a previously applied coupon */
export const REMOVE_COUPON = /* GraphQL */ `
  mutation RemoveCoupon {
    removeCoupon {
      success
    }
  }
`;

/** Future: Fetch saved delivery addresses for the authenticated user */
export const GET_ADDRESSES = /* GraphQL */ `
  query GetAddresses {
    addresses {
      id
      label
      name
      phone
      line1
      line2
      city
      state
      pincode
      isDefault
    }
  }
`;

/** Future: Save or update a delivery address */
export const SAVE_ADDRESS = /* GraphQL */ `
  mutation SaveAddress($input: AddressInput!) {
    saveAddress(input: $input) {
      id
      isDefault
    }
  }
`;

/** Future: Fetch available payment methods */
export const GET_PAYMENT_METHODS = /* GraphQL */ `
  query GetPaymentMethods {
    paymentMethods {
      id
      label
      type
    }
  }
`;
