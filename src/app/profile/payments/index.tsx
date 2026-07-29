import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

const PAYMENT_METHODS = [
  { id: "pm1", type: "UPI", label: "abhinav@okaxis", icon: "account-balance" },
  { id: "pm2", type: "Card", label: "HDFC •••• 4242", icon: "credit-card" },
];

export default function PaymentMethods() {
  return (
    <View className="flex-1 bg-slate-50">
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable onPress={() => router.back()} className="p-1 active:opacity-70">
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">Payment Methods</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 p-4" contentContainerClassName="pb-10">
        <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">Saved Methods</Text>

        {PAYMENT_METHODS.map((pm) => (
          <View key={pm.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-3 flex-row items-center gap-3">
            <View className="h-10 w-10 rounded-xl bg-blue-50 items-center justify-center">
              <MaterialIcons name={pm.icon as any} size={20} color="#2563EB" />
            </View>
            <View className="flex-1">
              <Text className="text-[10px] font-extrabold uppercase text-gray-400">{pm.type}</Text>
              <Text className="text-sm font-bold text-gray-800 mt-0.5">{pm.label}</Text>
            </View>
            <Pressable className="active:opacity-70">
              <MaterialIcons name="delete-outline" size={20} color="#EF4444" />
            </Pressable>
          </View>
        ))}

        <Pressable className="flex-row items-center justify-center border-2 border-dashed border-blue-200 rounded-2xl py-5 gap-2 mt-2 active:bg-blue-50">
          <MaterialIcons name="add" size={20} color="#2563EB" />
          <Text className="text-sm font-bold text-blue-600">Add Payment Method</Text>
        </Pressable>

        <View className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mt-6">
          <Text className="text-xs font-bold text-amber-700">🔒 Your payment info is encrypted and secure. We never store full card details.</Text>
        </View>
      </ScrollView>
    </View>
  );
}
