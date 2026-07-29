import { MaterialIcons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";

export interface ProductCardProps {
  uid?: string;
  image: string;
  title: string;
  brand?: string;
  price: number;
  oldPrice?: number;
  stock?: number;
  rating?: number;
  delivery?: string;
  bestseller?: boolean;
  isWishlisted?: boolean;
  onToggleWishlist?: () => void;
  onPress?: () => void;
}

export default function ProductCard({
  image,
  title,
  price,
  oldPrice,
  rating = 4.8,
  delivery = "2 Days",
  bestseller = false,
  onPress,
}: ProductCardProps) {
  const hasDiscount = oldPrice && oldPrice > price;

  return (
    <Pressable
      onPress={onPress}
      className="mr-4 w-48 overflow-hidden rounded-2xl bg-white p-3 shadow-sm active:opacity-90"
    >
      {/* Image Container with Badge */}
      <View className="relative h-40 w-full overflow-hidden rounded-xl bg-gray-50 items-center justify-center">
        {bestseller && (
          <View className="absolute left-2 top-2 z-10 rounded bg-amber-500 px-2 py-0.5 shadow-sm">
            <Text className="text-[10px] font-bold text-white uppercase tracking-wider">
              Bestseller
            </Text>
          </View>
        )}
        {image ? (
          <Image
            source={{ uri: image }}
            className="h-full w-full"
            resizeMode="cover"
          />
        ) : (
          <View className="h-full w-full items-center justify-center bg-slate-100">
            <MaterialIcons name="image-not-supported" size={32} color="#9CA3AF" />
          </View>
        )}
      </View>

      {/* Details Container */}
      <View className="mt-3">
        {/* Title */}
        <Text numberOfLines={2} className="text-sm font-semibold text-gray-800 h-10 leading-5">
          {title}
        </Text>

        {/* Rating and Delivery Row */}
        <View className="mt-2 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <MaterialIcons name="star" size={14} color="#FACC15" />
            <Text className="ml-1 text-xs font-bold text-gray-700">{rating}</Text>
          </View>
          <Text className="text-[11px] text-gray-500 font-medium">{delivery}</Text>
        </View>

        {/* Pricing Row */}
        <View className="mt-3 flex-row items-baseline gap-1.5">
          <Text className="text-base font-extrabold text-black">₹{price}</Text>
          {hasDiscount && (
            <Text className="text-xs text-gray-400 line-through">₹{oldPrice}</Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}
