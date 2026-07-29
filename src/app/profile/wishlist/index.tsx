import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import EmptyWishlist from "../../../components/wishlist/EmptyWishlist";
import WishlistGrid from "../../../components/wishlist/WishlistGrid";
import WishlistSkeleton from "../../../components/wishlist/WishlistSkeleton";
import { useWishlist } from "../../../hooks/useWishlist";

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist, wishlistCount } = useWishlist();
  const [loading, setLoading] = useState(true);

  // Simulate a premium API loading state on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  const items = Object.values(wishlistItems);

  return (
    <View className="flex-1 bg-slate-50">
      {/* Header bar */}
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable 
          onPress={() => router.back()} 
          className="p-1 active:bg-gray-100 rounded-full"
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">Wishlist</Text>
        {!loading && (
          <Text className="text-xs text-gray-400 font-bold uppercase tracking-wider">
            {wishlistCount} {wishlistCount === 1 ? "item" : "items"}
          </Text>
        )}
      </View>

      {loading ? (
        <WishlistSkeleton />
      ) : items.length === 0 ? (
        <EmptyWishlist />
      ) : (
        <WishlistGrid
          items={items}
          onRemoveItem={removeFromWishlist}
        />
      )}
    </View>
  );
}
