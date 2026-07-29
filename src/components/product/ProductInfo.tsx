import { MaterialIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

interface ProductInfoProps {
  brandName?: string;
  productName?: string;
  discountedPrice: number;
  originalPrice: number;
  hasDiscount: boolean;
  discountPercent: number;
}

export default function ProductInfo({
  brandName = "Picksy",
  productName,
  discountedPrice,
  originalPrice,
  hasDiscount,
  discountPercent,
}: ProductInfoProps) {
  return (
    <View className="mt-8">
      <View className="flex-row items-center justify-between">
        <Text className="text-sm font-bold uppercase text-blue-600 tracking-wider">
          {brandName}
        </Text>

        <View className="flex-row items-center">
          <MaterialIcons name="star" size={18} color="#FACC15" />
          <Text className="ml-1 text-sm font-bold text-black">4.8</Text>
          <Text className="ml-2 text-sm text-gray-500 underline">
            (245 Reviews)
          </Text>
        </View>
      </View>

      <Text className="mt-2 text-lg font-semibold leading-6 text-gray-900">
        {productName}
      </Text>

      <View className="mt-4 flex-row items-end">
        <Text className="text-2xl font-extrabold text-black">
          ₹{discountedPrice.toFixed(2)}
        </Text>

        {hasDiscount && (
          <Text className="ml-3 text-base text-gray-400 line-through">
            ₹{originalPrice.toFixed(2)}
          </Text>
        )}

        {hasDiscount && (
          <View className="ml-3 rounded-md bg-green-100 px-2 py-1">
            <Text className="text-xs font-bold text-green-700">
              Save {discountPercent}%
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
