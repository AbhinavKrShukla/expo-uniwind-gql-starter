import { View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { FREE_DELIVERY_THRESHOLD } from "../../types/checkout";

interface DeliveryInfoProps {
  subtotal: number;
  deliveryCharge: number;
  estimatedDate?: string;
}

export default function DeliveryInfo({
  subtotal,
  deliveryCharge,
  estimatedDate = "Tomorrow, 18 Jul",
}: DeliveryInfoProps) {
  const isFree = deliveryCharge === 0;
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;

  return (
    <View className="bg-white rounded-2xl border border-gray-100 shadow-sm mx-4 mb-3 overflow-hidden">
      <View className="flex-row items-center px-4 py-3 border-b border-gray-50">
        <MaterialIcons name="local-shipping" size={18} color="#2563EB" />
        <Text className="flex-1 ml-2 text-sm font-extrabold text-gray-800">Delivery Info</Text>
      </View>

      <View className="px-4 py-3 gap-2.5">
        {/* ETA */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-gray-500">Estimated Delivery</Text>
          <Text className="text-xs font-bold text-gray-800">📅 {estimatedDate}</Text>
        </View>

        {/* Charge */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-gray-500">Delivery Charges</Text>
          {isFree ? (
            <View className="flex-row items-center gap-1">
              <Text className="text-xs text-gray-400 line-through">₹49</Text>
              <View className="bg-green-50 border border-green-100 rounded-full px-2 py-0.5">
                <Text className="text-[10px] font-extrabold text-green-600">FREE</Text>
              </View>
            </View>
          ) : (
            <Text className="text-xs font-bold text-gray-800">₹{deliveryCharge}</Text>
          )}
        </View>

        {/* Nudge to unlock free delivery */}
        {!isFree && remaining > 0 && (
          <View className="bg-amber-50 border border-amber-100 rounded-xl px-3 py-2">
            <Text className="text-xs text-amber-700">
              🎁 Add ₹{remaining} more to unlock <Text className="font-bold">FREE delivery</Text>
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
