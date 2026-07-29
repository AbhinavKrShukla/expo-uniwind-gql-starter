import { View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { CartItem } from "../../context/CartContext";
import CheckoutProductCard from "./CheckoutProductCard";

interface CheckoutProductListProps {
  items: CartItem[];
}

export default function CheckoutProductList({ items }: CheckoutProductListProps) {
  const totalQty = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <View className="bg-white rounded-2xl border border-gray-100 shadow-sm mx-4 mb-3 overflow-hidden">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-gray-50">
        <MaterialIcons name="shopping-cart" size={18} color="#2563EB" />
        <Text className="flex-1 ml-2 text-sm font-extrabold text-gray-800">
          Order Items
        </Text>
        <Text className="text-xs text-gray-400">{totalQty} qty</Text>
      </View>

      {/* Product rows */}
      <View className="px-4">
        {items.map((item) => (
          <CheckoutProductCard key={item.uid} item={item} />
        ))}
      </View>
    </View>
  );
}
