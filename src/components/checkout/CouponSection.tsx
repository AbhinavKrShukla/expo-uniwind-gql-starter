import { View, Text, TextInput, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { AppliedCoupon } from "../../types/checkout";

interface CouponSectionProps {
  couponCode: string;
  onChangeCouponCode: (code: string) => void;
  appliedCoupon: AppliedCoupon | null;
  couponError: string;
  onApply: () => void;
  onRemove: () => void;
}

export default function CouponSection({
  couponCode,
  onChangeCouponCode,
  appliedCoupon,
  couponError,
  onApply,
  onRemove,
}: CouponSectionProps) {
  return (
    <View className="bg-white rounded-2xl border border-gray-100 shadow-sm mx-4 mb-3 overflow-hidden">
      <View className="flex-row items-center px-4 py-3 border-b border-gray-50">
        <MaterialIcons name="local-offer" size={18} color="#2563EB" />
        <Text className="flex-1 ml-2 text-sm font-extrabold text-gray-800">Coupon / Promo</Text>
      </View>

      <View className="px-4 py-3">
        {appliedCoupon ? (
          /* Applied state */
          <View className="flex-row items-center bg-green-50 border border-green-200 rounded-xl px-3 py-3 gap-3">
            <MaterialIcons name="check-circle" size={20} color="#16A34A" />
            <View className="flex-1">
              <Text className="text-sm font-black text-green-800 tracking-widest">{appliedCoupon.code}</Text>
              <Text className="text-xs text-green-600 mt-0.5">{appliedCoupon.description}</Text>
            </View>
            <Pressable onPress={onRemove} className="active:opacity-70">
              <MaterialIcons name="cancel" size={20} color="#9CA3AF" />
            </Pressable>
          </View>
        ) : (
          /* Input state */
          <>
            <View className="flex-row items-center border border-gray-200 rounded-xl overflow-hidden">
              <TextInput
                value={couponCode}
                onChangeText={(t) => onChangeCouponCode(t.toUpperCase())}
                placeholder="Enter coupon code"
                placeholderTextColor="#9CA3AF"
                autoCapitalize="characters"
                className="flex-1 px-4 py-3 text-sm font-semibold text-gray-800"
              />
              <Pressable
                onPress={onApply}
                disabled={!couponCode.trim()}
                className={`px-5 py-3 ${couponCode.trim() ? "bg-blue-600 active:bg-blue-700" : "bg-gray-100"}`}
              >
                <Text className={`text-xs font-bold ${couponCode.trim() ? "text-white" : "text-gray-400"}`}>
                  Apply
                </Text>
              </Pressable>
            </View>
            {couponError ? (
              <Text className="text-xs text-red-500 mt-2 ml-1">{couponError}</Text>
            ) : null}
            <Text className="text-[10px] text-gray-400 mt-2">Try: PICKSY20 · NEWUSER50 · FLAT100</Text>
          </>
        )}
      </View>
    </View>
  );
}
