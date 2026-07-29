import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { WishlistItem } from "../types/wishlist";

interface WishlistContextType {
  wishlistItems: Record<string, WishlistItem>;
  isUpdating: boolean;
  isProductWishlisted: (uid: string) => boolean;
  toggleProductWishlist: (
    uid: string,
    details: { name: string; brand: string; image: string; price: number; oldPrice?: number; stock?: number }
  ) => Promise<boolean>;
  removeFromWishlist: (uid: string) => Promise<boolean>;
  clearWishlist: () => Promise<boolean>;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<Record<string, WishlistItem>>({});
  const [isUpdating, setIsUpdating] = useState(false);

  // Load wishlist from AsyncStorage on mount
  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const stored = await AsyncStorage.getItem("user_wishlist");
        if (stored) {
          setWishlistItems(JSON.parse(stored));
        }
      } catch (e) {
        console.error("Failed to load wishlist from storage", e);
      }
    };
    loadWishlist();
  }, []);

  const isProductWishlisted = (uid: string) => {
    return !!wishlistItems[uid];
  };

  const toggleProductWishlist = async (
    uid: string,
    details: { name: string; brand: string; image: string; price: number; oldPrice?: number; stock?: number }
  ): Promise<boolean> => {
    const isAdded = isProductWishlisted(uid);
    const previousWishlist = { ...wishlistItems };
    const updatedWishlist = { ...wishlistItems };

    if (isAdded) {
      delete updatedWishlist[uid];
    } else {
      updatedWishlist[uid] = {
        uid,
        ...details,
      };
    }

    // Optimistic Update
    setWishlistItems(updatedWishlist);
    setIsUpdating(true);

    try {
      // Simulate GraphQL Backend sync (delay for realism)
      await new Promise<void>((resolve) => setTimeout(resolve, 150));

      // Persist on success
      await AsyncStorage.setItem("user_wishlist", JSON.stringify(updatedWishlist));
      setIsUpdating(false);
      return true;
    } catch (error) {
      console.error("Backend wishlist sync failed:", error);
      setWishlistItems(previousWishlist);
      setIsUpdating(false);
      return false;
    }
  };

  const removeFromWishlist = async (uid: string): Promise<boolean> => {
    const previousWishlist = { ...wishlistItems };
    const updatedWishlist = { ...wishlistItems };
    delete updatedWishlist[uid];

    setWishlistItems(updatedWishlist);
    setIsUpdating(true);

    try {
      await new Promise<void>((resolve) => setTimeout(resolve, 150));
      await AsyncStorage.setItem("user_wishlist", JSON.stringify(updatedWishlist));
      setIsUpdating(false);
      return true;
    } catch (error) {
      console.error("Failed to remove item from wishlist:", error);
      setWishlistItems(previousWishlist);
      setIsUpdating(false);
      return false;
    }
  };

  const clearWishlist = async (): Promise<boolean> => {
    const previousWishlist = { ...wishlistItems };
    setWishlistItems({});
    setIsUpdating(true);

    try {
      await new Promise<void>((resolve) => setTimeout(resolve, 150));
      await AsyncStorage.removeItem("user_wishlist");
      setIsUpdating(false);
      return true;
    } catch (error) {
      console.error("Failed to clear wishlist:", error);
      setWishlistItems(previousWishlist);
      setIsUpdating(false);
      return false;
    }
  };

  const wishlistCount = Object.keys(wishlistItems).length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        isUpdating,
        isProductWishlisted,
        toggleProductWishlist,
        removeFromWishlist,
        clearWishlist,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlistContext() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlistContext must be used within a WishlistProvider");
  }
  return context;
}
