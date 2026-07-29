import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface StickyCheckoutFooterProps {
  grandTotal: number;
  itemCount: number;
  canPlaceOrder: boolean;
  isPlacingOrder: boolean;
  onPlaceOrder: () => void;
}

export default function StickyCheckoutFooter({
  grandTotal,
  itemCount,
  canPlaceOrder,
  isPlacingOrder,
  onPlaceOrder,
}: StickyCheckoutFooterProps) {
  return (
    <View className="bg-white border-t border-gray-100 px-4 py-3 shadow-lg">
      {/* Summary row */}
      <View className="flex-row items-center justify-between mb-3">
        <View>
          <Text className="text-[10px] text-gray-400 uppercase tracking-wider">{itemCount} item{itemCount !== 1 ? "s" : ""}</Text>
          <Text className="text-lg font-black text-gray-900">₹{grandTotal.toLocaleString()}</Text>
        </View>
        <View className="items-end">
          <Text className="text-[10px] text-green-600 font-bold">Incl. all taxes</Text>
          <Text className="text-[10px] text-gray-400">+ ₹5 platform fee</Text>
        </View>
      </View>

      {/* CTA */}
      <Pressable
        onPress={onPlaceOrder}
        disabled={!canPlaceOrder}
        className={`flex-row items-center justify-center rounded-2xl py-4 gap-2 ${
          canPlaceOrder ? "bg-blue-600 active:bg-blue-700 shadow-sm" : "bg-gray-200"
        }`}
      >
        {isPlacingOrder ? (
          <ActivityIndicator size="small" color="#FFF" />
        ) : (
          <>
            <MaterialIcons name="shopping-bag" size={18} color={canPlaceOrder ? "#FFF" : "#9CA3AF"} />
            <Text className={`text-sm font-bold ${canPlaceOrder ? "text-white" : "text-gray-400"}`}>
              Place Order • ₹{grandTotal.toLocaleString()}
            </Text>
          </>
        )}
      </Pressable>

      {!canPlaceOrder && !isPlacingOrder && (
        <Text className="text-[10px] text-center text-gray-400 mt-2">
          Select a delivery address and payment method to continue
        </Text>
      )}
    </View>
  );
}
