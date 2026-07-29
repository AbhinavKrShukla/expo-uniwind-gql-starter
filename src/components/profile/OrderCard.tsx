import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Order, OrderStatus } from "../../types/profile";

interface OrderCardProps {
  order: Order;
  onViewDetails: () => void;
}

const STATUS_CONFIG: Record<OrderStatus, { color: string; bg: string; icon: string }> = {
  Pending:          { color: "#D97706", bg: "#FEF3C7", icon: "hourglass-empty" },
  Confirmed:        { color: "#2563EB", bg: "#EFF6FF", icon: "check-circle" },
  Packed:           { color: "#7C3AED", bg: "#F5F3FF", icon: "inventory" },
  Shipped:          { color: "#0891B2", bg: "#ECFEFF", icon: "local-shipping" },
  "Out for Delivery": { color: "#059669", bg: "#ECFDF5", icon: "delivery-dining" },
  Delivered:        { color: "#16A34A", bg: "#F0FDF4", icon: "check-circle" },
  Cancelled:        { color: "#DC2626", bg: "#FEF2F2", icon: "cancel" },
  Returned:         { color: "#9CA3AF", bg: "#F9FAFB", icon: "replay" },
};

export default function OrderCard({ order, onViewDetails }: OrderCardProps) {
  const cfg = STATUS_CONFIG[order.status];
  const itemCount = order.items.reduce((s, i) => s + i.quantity, 0);

  return (
    <View className="bg-white rounded-2xl border border-gray-100 shadow-sm mx-4 mb-4 overflow-hidden">
      {/* Status header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-50">
        <View className="flex-row items-center gap-2">
          <View className="rounded-full p-1.5" style={{ backgroundColor: cfg.bg }}>
            <MaterialIcons name={cfg.icon as any} size={14} color={cfg.color} />
          </View>
          <Text className="text-sm font-bold" style={{ color: cfg.color }}>{order.status}</Text>
        </View>
        <Text className="text-xs text-gray-400">{order.date}</Text>
      </View>

      {/* Order info */}
      <View className="px-4 py-3">
        <Text className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Order ID</Text>
        <Text className="text-sm font-bold text-gray-800 mt-0.5">{order.id}</Text>

        <View className="flex-row items-center justify-between mt-2">
          <Text className="text-xs text-gray-500">{itemCount} item{itemCount > 1 ? "s" : ""}</Text>
          <Text className="text-base font-black text-gray-900">₹{order.total.toLocaleString()}</Text>
        </View>

        <Text className="text-xs text-gray-400 mt-1" numberOfLines={1}>
          {order.items.map(i => i.name).join(", ")}
        </Text>
      </View>

      {/* View Details */}
      <Pressable
        onPress={onViewDetails}
        className="flex-row items-center justify-center py-3 border-t border-gray-100 gap-1 active:bg-blue-50"
      >
        <Text className="text-sm font-bold text-blue-600">View Details</Text>
        <MaterialIcons name="arrow-forward" size={14} color="#2563EB" />
      </Pressable>
    </View>
  );
}
