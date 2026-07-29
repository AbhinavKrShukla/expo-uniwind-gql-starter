import { MaterialIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { MOCK_ORDERS, OrderStatus } from "../../../types/profile";

const STATUS_COLOR: Record<OrderStatus, string> = {
  Pending: "#D97706", Confirmed: "#2563EB", Packed: "#7C3AED",
  Shipped: "#0891B2", "Out for Delivery": "#059669",
  Delivered: "#16A34A", Cancelled: "#DC2626", Returned: "#9CA3AF",
};

export default function OrderDetails() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const order = MOCK_ORDERS.find((o) => o.id === orderId) ?? MOCK_ORDERS[0];
  const color = STATUS_COLOR[order.status];

  return (
    <View className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable onPress={() => router.back()} className="p-1 active:opacity-70">
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">Order Details</Text>
        <View className="rounded-full px-3 py-1" style={{ backgroundColor: `${color}18` }}>
          <Text className="text-xs font-bold" style={{ color }}>{order.status}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 p-4" contentContainerClassName="pb-10">
        {/* Order Meta */}
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
          <Row label="Order ID" value={order.id} />
          <Row label="Invoice No" value={order.invoiceNo} />
          <Row label="Order Date" value={order.date} />
          <Row label="Payment Method" value={order.paymentMethod} last />
        </View>

        {/* Delivery Address */}
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
          <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">Delivery Address</Text>
          <Text className="text-sm font-bold text-gray-800">{order.address.fullName}</Text>
          <Text className="text-xs text-gray-500 mt-1">{order.address.addressLine1}{order.address.addressLine2 ? `, ${order.address.addressLine2}` : ""}</Text>
          <Text className="text-xs text-gray-500">{order.address.city}, {order.address.state} - {order.address.pinCode}</Text>
          <Text className="text-xs text-gray-500 mt-1">📞 {order.address.phone}</Text>
        </View>

        {/* Items */}
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
          <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">Ordered Items</Text>
          {order.items.map((item, i) => (
            <View key={i} className="flex-row items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <View className="flex-1 pr-4">
                <Text className="text-sm font-semibold text-gray-800" numberOfLines={2}>{item.name}</Text>
                <Text className="text-xs text-gray-400 mt-0.5">Qty: {item.quantity}</Text>
              </View>
              <Text className="text-sm font-bold text-gray-800">₹{(item.price * item.quantity).toLocaleString()}</Text>
            </View>
          ))}
        </View>

        {/* Price Breakdown */}
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
          <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">Price Details</Text>
          {order.discount > 0 && <Row label="Discount" value={`-₹${order.discount}`} />}
          <Row label="Shipping" value={order.shippingCharge === 0 ? "FREE" : `₹${order.shippingCharge}`} />
          <View className="flex-row justify-between pt-3 mt-2 border-t border-gray-100">
            <Text className="text-sm font-extrabold text-gray-900">Total</Text>
            <Text className="text-base font-black text-gray-900">₹{order.total.toLocaleString()}</Text>
          </View>
        </View>

        {/* Actions */}
        {order.courierName && (
          <Pressable
            onPress={() => router.push({ pathname: "/profile/orders/tracking", params: { orderId: order.id } } as any)}
            className="flex-row items-center justify-center bg-blue-600 rounded-2xl py-4 gap-2 active:bg-blue-700 shadow-sm mb-3"
          >
            <MaterialIcons name="local-shipping" size={18} color="#FFF" />
            <Text className="text-sm font-bold text-white">Track Order</Text>
          </Pressable>
        )}
        {order.status === "Delivered" && (
          <Pressable className="flex-row items-center justify-center bg-white border border-gray-200 rounded-2xl py-4 gap-2 active:bg-slate-50">
            <MaterialIcons name="replay" size={18} color="#2563EB" />
            <Text className="text-sm font-bold text-blue-600">Return / Replace</Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}

function Row({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View className={`flex-row justify-between py-2 ${!last ? "border-b border-gray-50" : ""}`}>
      <Text className="text-xs text-gray-500">{label}</Text>
      <Text className="text-xs font-semibold text-gray-800">{value}</Text>
    </View>
  );
}
