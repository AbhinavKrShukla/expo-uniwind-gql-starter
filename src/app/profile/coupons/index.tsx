import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { MOCK_COUPONS } from "../../../types/profile";

export default function Coupons() {
  return (
    <View className="flex-1 bg-slate-50">
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable onPress={() => router.back()} className="p-1 active:opacity-70">
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">My Coupons</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 p-4" contentContainerClassName="gap-4 pb-10">
        {MOCK_COUPONS.map((coupon) => (
          <View
            key={coupon.code}
            className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${coupon.isUsed ? "opacity-60 border-gray-100" : "border-blue-100"}`}
          >
            {/* Dashed divider row */}
            <View className="flex-row">
              {/* Left colour bar */}
              <View className={`w-2 ${coupon.isUsed ? "bg-gray-300" : "bg-blue-600"}`} />
              <View className="flex-1 p-4">
                <View className="flex-row items-center justify-between">
                  <Text className="text-base font-black text-gray-900 tracking-widest">{coupon.code}</Text>
                  {coupon.isUsed ? (
                    <View className="bg-gray-100 rounded-full px-2 py-0.5">
                      <Text className="text-[10px] font-bold text-gray-400">USED</Text>
                    </View>
                  ) : (
                    <Pressable className="bg-blue-600 rounded-xl px-3 py-1.5 active:bg-blue-700">
                      <Text className="text-xs font-bold text-white">Apply</Text>
                    </Pressable>
                  )}
                </View>
                <Text className="text-xs text-gray-600 mt-1">{coupon.description}</Text>
                <Text className="text-[10px] text-gray-400 mt-2">Expires: {coupon.expiresAt}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
