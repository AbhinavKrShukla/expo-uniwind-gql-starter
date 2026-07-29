import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function EmptyCheckout() {
  return (
    <View className="flex-1 items-center justify-center p-8 bg-slate-50">
      <View className="h-24 w-24 rounded-full bg-blue-50 items-center justify-center mb-5">
        <MaterialIcons name="shopping-cart" size={48} color="#BFDBFE" />
      </View>
      <Text className="text-xl font-black text-gray-800 text-center">Your Cart is Empty</Text>
      <Text className="mt-3 text-sm text-gray-400 text-center max-w-[260px]">
        Looks like you haven&apos;t added anything yet. Start exploring and add products to your cart.
      </Text>
      <Pressable
        onPress={() => router.replace("/" as any)}
        className="mt-8 bg-blue-600 rounded-2xl px-8 py-4 shadow-sm active:bg-blue-700"
      >
        <Text className="text-sm font-bold text-white">Continue Shopping</Text>
      </Pressable>
    </View>
  );
}
