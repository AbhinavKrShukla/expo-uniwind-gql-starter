import { View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { CheckoutPricing } from "../../types/checkout";

interface PriceSummaryProps {
  pricing: CheckoutPricing;
}

export default function PriceSummary({ pricing }: PriceSummaryProps) {
  const { subtotal, productDiscount, couponDiscount, deliveryCharge, platformFee, grandTotal } = pricing;
  const totalSavings = productDiscount + couponDiscount + (deliveryCharge === 0 ? 49 : 0);

  return (
    <View className="bg-white rounded-2xl border border-gray-100 shadow-sm mx-4 mb-3 overflow-hidden">
      <View className="flex-row items-center px-4 py-3 border-b border-gray-50">
        <MaterialIcons name="receipt-long" size={18} color="#2563EB" />
        <Text className="flex-1 ml-2 text-sm font-extrabold text-gray-800">Price Details</Text>
      </View>

      <View className="px-4 py-3 gap-2.5">
        <PriceRow label="Subtotal" value={`₹${subtotal.toLocaleString()}`} />
        {productDiscount > 0 && (
          <PriceRow label="Product Discount" value={`-₹${productDiscount.toLocaleString()}`} valueColor="text-green-600" />
        )}
        {couponDiscount > 0 && (
          <PriceRow label="Coupon Discount" value={`-₹${couponDiscount.toLocaleString()}`} valueColor="text-green-600" />
        )}
        <PriceRow
          label="Delivery Charges"
          value={deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
          valueColor={deliveryCharge === 0 ? "text-green-600" : undefined}
        />
        <PriceRow label="Platform Fee" value={`₹${platformFee}`} />

        {/* Divider */}
        <View className="h-px bg-gray-100 my-1" />

        {/* Grand Total */}
        <View className="flex-row justify-between items-center">
          <Text className="text-sm font-extrabold text-gray-900">Grand Total</Text>
          <Text className="text-base font-black text-gray-900">₹{grandTotal.toLocaleString()}</Text>
        </View>

        {/* Savings badge */}
        {totalSavings > 0 && (
          <View className="bg-green-50 border border-green-100 rounded-xl px-3 py-2 mt-1">
            <Text className="text-xs font-bold text-green-700 text-center">
              🎉 You&apos;re saving ₹{totalSavings.toLocaleString()} on this order!
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

function PriceRow({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <View className="flex-row justify-between items-center">
      <Text className="text-xs text-gray-500">{label}</Text>
      <Text className={`text-xs font-semibold ${valueColor ?? "text-gray-800"}`}>{value}</Text>
    </View>
  );
}
