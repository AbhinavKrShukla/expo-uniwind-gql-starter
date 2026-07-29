import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

interface CheckoutHeaderProps {
  title?: string;
  itemCount: number;
}

export default function CheckoutHeader({ title = "Checkout", itemCount }: CheckoutHeaderProps) {
  return (
    <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100">
      <Pressable onPress={() => router.back()} className="p-1 active:opacity-70 mr-3">
        <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
      </Pressable>
      <View className="flex-1">
        <Text className="text-lg font-extrabold text-gray-900">{title}</Text>
        <Text className="text-xs text-gray-400">{itemCount} item{itemCount !== 1 ? "s" : ""} in your cart</Text>
      </View>
      {/* Trust badge */}
      <View className="flex-row items-center gap-1 bg-green-50 border border-green-100 rounded-full px-3 py-1">
        <MaterialIcons name="lock" size={12} color="#16A34A" />
        <Text className="text-[10px] font-bold text-green-700">Secure</Text>
      </View>
    </View>
  );
}
