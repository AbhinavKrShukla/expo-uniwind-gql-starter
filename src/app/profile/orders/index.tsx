import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import OrderCard from "../../../components/profile/OrderCard";
import { MOCK_ORDERS } from "../../../types/profile";

export default function MyOrders() {
  return (
    <View className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable onPress={() => router.back()} className="p-1 active:opacity-70">
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">My Orders</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 pt-4">
        {MOCK_ORDERS.length === 0 ? (
          <View className="flex-1 items-center justify-center p-8 pt-24">
            <MaterialIcons name="receipt-long" size={64} color="#9CA3AF" />
            <Text className="mt-4 text-lg font-bold text-gray-800">No Orders Yet</Text>
            <Text className="mt-2 text-sm text-gray-400 text-center">Start shopping and your orders will appear here.</Text>
            <Pressable
              onPress={() => router.push("/" as any)}
              className="mt-6 bg-blue-600 rounded-2xl px-6 py-3 active:bg-blue-700"
            >
              <Text className="text-sm font-bold text-white">Shop Now</Text>
            </Pressable>
          </View>
        ) : (
          MOCK_ORDERS.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onViewDetails={() =>
                router.push({ pathname: "/profile/orders/[orderId]", params: { orderId: order.id } } as any)
              }
            />
          ))
        )}
        <View className="h-8" />
      </ScrollView>
    </View>
  );
}
