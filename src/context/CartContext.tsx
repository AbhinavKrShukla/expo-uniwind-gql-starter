import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface CartItem {
  uid: string;
  quantity: number;
  price: number;
  title: string;
  image: string;
  stock: number;
}

export interface ToastMessage {
  message: string;
  type: "success" | "error" | "warning";
}

interface CartContextType {
  cartItems: Record<string, CartItem>;
  isUpdating: boolean;
  simulateFailure: boolean;
  setSimulateFailure: (val: boolean) => void;
  toast: ToastMessage | null;
  showToast: (message: string, type: ToastMessage["type"]) => void;
  clearToast: () => void;
  updateQuantity: (
    uid: string,
    quantity: number,
    details: { price: number; title: string; image: string; stock: number }
  ) => Promise<boolean>;
  cartCount: number;
  subtotal: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<Record<string, CartItem>>({});
  const [isUpdating, setIsUpdating] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Load cart from AsyncStorage on mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        const stored = await AsyncStorage.getItem("user_cart");
        if (stored) {
          setCartItems(JSON.parse(stored));
        }
      } catch (e) {
        console.error("Failed to load cart from storage", e);
      }
    };
    loadCart();
  }, []);

  // Auto-dismiss Toast after 3.5 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: ToastMessage["type"]) => {
    setToast({ message, type });
  };

  const clearToast = () => {
    setToast(null);
  };

  const updateQuantity = async (
    uid: string,
    quantity: number,
    details: { price: number; title: string; image: string; stock: number }
  ): Promise<boolean> => {
    // Validate stock
    if (quantity > details.stock) {
      showToast(`Cannot add more. Only ${details.stock} items in stock!`, "warning");
      return false;
    }

    const previousCart = { ...cartItems };
    const updatedCart = { ...cartItems };

    if (quantity <= 0) {
      delete updatedCart[uid];
    } else {
      updatedCart[uid] = {
        uid,
        quantity,
        price: details.price,
        title: details.title,
        image: details.image,
        stock: details.stock,
      };
    }

    // Optimistic Update
    setCartItems(updatedCart);
    setIsUpdating(true);

    try {
      // Simulate GraphQL Backend sync (instant for success, slight delay for failure simulation)
      await new Promise<void>((resolve, reject) => {
        if (simulateFailure) {
          setTimeout(() => reject(new Error("GraphQL backend sync failed")), 300);
        } else {
          resolve();
        }
      });

      // Persist on success
      await AsyncStorage.setItem("user_cart", JSON.stringify(updatedCart));
      setIsUpdating(false);
      return true;
    } catch (error) {
      // Rollback on failure
      console.error("Backend sync failed:", error);
      setCartItems(previousCart);
      setIsUpdating(false);
      showToast("Sync failed! Restored previous cart state.", "error");
      return false;
    }
  };

  // Calculated values
  const cartCount = Object.values(cartItems).reduce(
    (count, item) => count + item.quantity,
    0
  );

  const subtotal = Object.values(cartItems).reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  const totalPrice = subtotal; // Can add tax/shipping here if needed

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isUpdating,
        simulateFailure,
        setSimulateFailure,
        toast,
        showToast,
        clearToast,
        updateQuantity,
        cartCount,
        subtotal,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
