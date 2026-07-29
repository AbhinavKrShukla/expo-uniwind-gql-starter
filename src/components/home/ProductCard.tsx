import { MaterialIcons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";

interface ProductCardProps {
  uid?: string;
  image: string;
  title: string;
  brand: string;
  price: number;
  oldPrice?: number;
  rating?: number;
  onPress?: () => void;
  isWishlisted?: boolean;
  onToggleWishlist?: () => void;
  stock?: number;
}

export default function ProductCard({
  image,
  title,
  brand,
  price,
  oldPrice,
  rating = 4.8,
  onPress,
  isWishlisted = false,
  onToggleWishlist,
  stock,
}: ProductCardProps) {
  const hasDiscount = oldPrice && oldPrice > price;
  const isOutOfStock = stock !== undefined && stock <= 0;

  const handleToggle = (e: any) => {
    // Prevent the card's main onPress from firing when tapping the wishlist button
    e.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist();
    }
  };

  return (
    <Pressable
      onPress={onPress}
      className="mr-4 w-44 overflow-hidden rounded-xl p-3 shadow-sm active:opacity-95"
    >
      {/* Image Container with Badge & Wishlist */}
      <View className="relative h-44 w-full overflow-hidden rounded-xl bg-gray-50 items-center justify-center">
        {isOutOfStock && (
          <View className="absolute inset-0 bg-white/70 z-20 items-center justify-center">
            <View className="bg-gray-800/90 px-3 py-1.5 rounded-lg shadow-sm">
              <Text className="text-[10px] font-extrabold text-white uppercase tracking-wider">
                Sold Out
              </Text>
            </View>
          </View>
        )}

        {hasDiscount && !isOutOfStock && (
          <View className="absolute left-2 top-2 z-10 rounded bg-rose-500 px-2 py-0.5 shadow-sm">
            <Text className="text-[8px] font-extrabold text-white uppercase tracking-wider">
              {Math.round(((oldPrice - price) / oldPrice) * 100)}% OFF
            </Text>
          </View>
        )}

        {/* Wishlist Button */}
        <Pressable
          onPress={handleToggle}
          className="absolute right-2 top-2 z-30 h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-sm active:scale-90"
          accessibilityLabel={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          accessibilityRole="button"
        >
          <MaterialIcons
            name={isWishlisted ? "favorite" : "favorite-border"}
            size={16}
            color={isWishlisted ? "#EF4444" : "#6B7280"}
          />
        </Pressable>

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
      <View className="mt-4 mb-2">
        {/* Brand */}
        <Text className="text-[8px] font-extrabold uppercase text-blue-600 tracking-wider">
          {brand}
        </Text>

        {/* Title */}
        <Text numberOfLines={2} className="text-sm font-bold text-gray-800 h-9 leading-4.5 mt-0.5">
          {title}
        </Text>

        {/* Rating Row */}
        <View className="mt-1 flex-row items-center">
          <MaterialIcons name="star" size={14} color="#FACC15" />
          <Text className="ml-1 text-xs font-extrabold text-gray-700">{rating}</Text>
        </View>

        {/* Pricing Row */}
        <View className="mt-2 flex-row items-baseline gap-1">
          <Text className="text-lg font-black text-black">₹{price}</Text>
          {hasDiscount && (
            <Text className="text-xs text-gray-400 line-through">₹{oldPrice}</Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}
