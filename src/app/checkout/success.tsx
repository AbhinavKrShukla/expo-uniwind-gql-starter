import { MaterialIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo } from "react";
import { Animated, Easing, Pressable, Text, View } from "react-native";
import { useCart } from "../../context/CartContext";

export default function OrderSuccess() {
  const { orderId, estimatedDelivery, total, paymentMethod } =
    useLocalSearchParams<{
      orderId: string;
      estimatedDelivery: string;
      total: string;
      paymentMethod: string;
    }>();

  const { cartItems, updateQuantity } = useCart();

  // Animated values — useMemo avoids .current access during render
  const scaleAnim = useMemo(() => new Animated.Value(0), []);
  const opacityAnim = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    // Stagger: icon scales in, then content fades in
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        damping: 10,
        stiffness: 120,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Clear cart after successful order
  useEffect(() => {
    const clearCart = async () => {
      const items = Object.values(cartItems);
      for (const item of items) {
        await updateQuantity(item.uid, 0, {
          price: item.price,
          title: item.title,
          image: item.image,
          stock: item.stock,
        });
      }
    };
    // Small delay so the animation runs before cart clear
    const t = setTimeout(clearCart, 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View className="flex-1 bg-slate-50 items-center justify-center px-6">
      {/* Success Icon */}
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <View className="h-28 w-28 rounded-full bg-green-100 items-center justify-center border-4 border-green-200 shadow-lg mb-6">
          <MaterialIcons name="check-circle" size={72} color="#16A34A" />
        </View>
      </Animated.View>

      <Animated.View style={{ opacity: opacityAnim }} className="items-center w-full">
        {/* Headline */}
        <Text className="text-2xl font-black text-gray-900 text-center">Order Placed!</Text>
        <Text className="text-sm text-gray-500 mt-2 text-center max-w-[280px]">
          Your order has been confirmed. Sit back and relax — we&apos;ve got it from here.
        </Text>

        {/* Order Summary Card */}
        <View className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm mt-8 overflow-hidden">
          <View className="bg-green-50 border-b border-green-100 px-4 py-3">
            <Text className="text-[10px] font-extrabold uppercase tracking-wider text-green-700">Order Confirmed</Text>
          </View>

          <View className="px-4 py-4 gap-3">
            <DetailRow icon="tag" label="Order ID" value={orderId ?? "—"} />
            <DetailRow icon="event" label="Est. Delivery" value={estimatedDelivery ?? "In 2–4 days"} />
            <DetailRow icon="payment" label="Payment" value={paymentMethod ?? "—"} />
            <View className="h-px bg-gray-100" />
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-extrabold text-gray-900">Total Paid</Text>
              <Text className="text-base font-black text-gray-900">
                ₹{total ? Number(total).toLocaleString() : "—"}
              </Text>
            </View>
          </View>
        </View>

        {/* CTA Buttons */}
        <View className="w-full gap-3 mt-6">
          <Pressable
            onPress={() => router.replace("/profile/orders" as any)}
            className="bg-blue-600 rounded-2xl py-4 items-center active:bg-blue-700 shadow-sm"
          >
            <Text className="text-sm font-bold text-white">Track My Order</Text>
          </Pressable>

          <Pressable
            onPress={() => router.replace("/" as any)}
            className="bg-white border border-gray-200 rounded-2xl py-4 items-center active:bg-slate-50"
          >
            <Text className="text-sm font-bold text-gray-700">Continue Shopping</Text>
          </Pressable>

          <Pressable
            onPress={() => router.replace("/profile/orders" as any)}
            className="py-3 items-center active:opacity-70"
          >
            <Text className="text-sm text-blue-600 font-semibold">View All Orders</Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}

function DetailRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View className="flex-row items-center gap-3">
      <MaterialIcons name={icon as any} size={16} color="#9CA3AF" />
      <Text className="flex-1 text-xs text-gray-500">{label}</Text>
      <Text className="text-xs font-bold text-gray-800">{value}</Text>
    </View>
  );
}
