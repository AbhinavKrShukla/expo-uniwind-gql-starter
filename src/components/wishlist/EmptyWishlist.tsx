import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function EmptyWishlist() {
  return (
    <View className="flex-1 items-center justify-center p-8 bg-slate-50">
      {/* Icon Circle Container with soft glow */}
      <View className="h-28 w-28 rounded-full bg-rose-50 border border-rose-100/50 items-center justify-center shadow-sm mb-6 relative">
        <View className="absolute inset-2 rounded-full bg-rose-100/30 animate-pulse" />
        <MaterialIcons name="favorite-border" size={48} color="#EF4444" />
      </View>

      <Text className="text-xl font-bold text-gray-900 mb-2">
        Your Wishlist is Empty
      </Text>
      
      <Text className="text-sm text-gray-500 text-center max-w-[280px] leading-relaxed mb-8">
        Explore our curated collection and save your favorite beauty products here!
      </Text>

      <Pressable
        onPress={() => router.replace("/" as any)}
        className="bg-blue-600 px-8 py-3 rounded-full shadow-md active:bg-blue-700 active:scale-95 transition-all"
        accessibilityLabel="Continue Shopping"
        accessibilityRole="button"
      >
        <Text className="text-sm font-semibold text-white">Continue Shopping</Text>
      </Pressable>
    </View>
  );
}
