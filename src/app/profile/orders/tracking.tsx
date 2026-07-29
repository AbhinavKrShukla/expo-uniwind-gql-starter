import { MaterialIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { MOCK_ORDERS, ORDER_TRACKING_STEPS } from "../../../types/profile";

const STEP_ICONS: string[] = [
  "receipt", "check-circle", "inventory", "local-shipping", "delivery-dining", "home"
];

export default function OrderTracking() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const order = MOCK_ORDERS.find((o) => o.id === orderId) ?? MOCK_ORDERS[0];

  const currentStep = ORDER_TRACKING_STEPS.indexOf(
    order.status === "Out for Delivery" ? "Out for Delivery" :
    order.status === "Delivered" ? "Delivered" :
    order.status === "Shipped" ? "Shipped" :
    order.status === "Packed" ? "Packed" :
    order.status === "Confirmed" ? "Confirmed" : "Order Placed"
  );

  return (
    <View className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable onPress={() => router.back()} className="p-1 active:opacity-70">
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">Track Order</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 p-4">
        {/* Courier Info */}
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
          <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">Shipment Info</Text>
          <View className="flex-row justify-between mb-1">
            <Text className="text-xs text-gray-500">Courier</Text>
            <Text className="text-xs font-bold text-gray-800">{order.courierName ?? "—"}</Text>
          </View>
          <View className="flex-row justify-between mb-1">
            <Text className="text-xs text-gray-500">Tracking No</Text>
            <Text className="text-xs font-bold text-blue-600">{order.trackingNumber ?? "—"}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-xs text-gray-500">Expected Delivery</Text>
            <Text className="text-xs font-bold text-gray-800">{order.estimatedDelivery ?? "—"}</Text>
          </View>
        </View>

        {/* Timeline */}
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-8">
          <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-4">Order Journey</Text>
          {ORDER_TRACKING_STEPS.map((step, index) => {
            const isDone = index <= currentStep;
            const isCurrent = index === currentStep;
            const isLast = index === ORDER_TRACKING_STEPS.length - 1;

            return (
              <View key={step} className="flex-row">
                {/* Left: dot + line */}
                <View className="items-center mr-4" style={{ width: 32 }}>
                  <View className={`h-8 w-8 rounded-full items-center justify-center border-2 ${
                    isCurrent ? "bg-blue-600 border-blue-600" :
                    isDone ? "bg-blue-100 border-blue-300" :
                    "bg-white border-gray-200"
                  }`}>
                    <MaterialIcons
                      name={STEP_ICONS[index] as any}
                      size={15}
                      color={isDone ? (isCurrent ? "#FFF" : "#2563EB") : "#CBD5E1"}
                    />
                  </View>
                  {!isLast && (
                    <View className={`w-0.5 flex-1 my-1 ${isDone ? "bg-blue-300" : "bg-gray-200"}`} style={{ minHeight: 20 }} />
                  )}
                </View>

                {/* Right: label */}
                <View className="flex-1 pb-4">
                  <Text className={`text-sm font-bold ${isCurrent ? "text-blue-600" : isDone ? "text-gray-700" : "text-gray-300"}`}>
                    {step}
                  </Text>
                  {isCurrent && (
                    <Text className="text-[11px] text-blue-500 mt-0.5">Current Status</Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
