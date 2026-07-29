import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

interface ProductActionsProps {
  quantity: number;
  stock: number;
  isUpdating: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
  onBuyNow: () => void;
}

export default function ProductActions({
  quantity,
  stock,
  isUpdating,
  onIncrease,
  onDecrease,
  onBuyNow,
}: ProductActionsProps) {
  const isOutOfStock = stock <= 0;
  const isMaxLimit = quantity >= stock;

  return (
    <View className="mt-8 flex-row gap-4">
      {quantity === 0 ? (
        <>
          {/* Add to Cart Button */}
          <Pressable
            onPress={onIncrease}
            disabled={isOutOfStock || isUpdating}
            accessibilityLabel={isOutOfStock ? "Out of stock" : "Add product to cart"}
            accessibilityRole="button"
            className={`flex-1 flex-row items-center justify-center rounded-xl py-3 active:opacity-90 ${
              isOutOfStock ? "bg-gray-300" : "bg-blue-600"
            }`}
          >
            <MaterialIcons name="shopping-bag" size={22} color="white" />
            <Text 
              className="ml-2 text-base font-semibold text-white"
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </Text>
          </Pressable>
        </>
      ) : (
        <>
          {/* Quantity Selector */}
          <View className="flex-1 flex-row items-center justify-between rounded-xl bg-gray-100 p-1">
            {/* Decrease Button */}
            <Pressable
              onPress={onDecrease}
              disabled={isUpdating}
              accessibilityLabel="Decrease quantity"
              accessibilityRole="button"
              className="h-12 w-24 items-center justify-center rounded-lg bg-white shadow-sm active:bg-gray-50"
            >
              <MaterialIcons name="remove" size={24} color="#2563EB" />
            </Pressable>

            {/* Current Quantity */}
            <View className="flex-1 items-center justify-center">
              <Text className="text-lg font-extrabold text-gray-900">{quantity}</Text>
              {isMaxLimit && (
                <Text className="text-[9px] font-bold text-amber-600 uppercase tracking-wider mt-0.5">
                  Limit Reached
                </Text>
              )}
            </View>

            {/* Increase Button */}
            <Pressable
              onPress={onIncrease}
              disabled={isMaxLimit || isUpdating}
              accessibilityLabel="Increase quantity"
              accessibilityRole="button"
              className={`h-12 w-24 items-center justify-center rounded-lg bg-white shadow-sm active:bg-gray-50 ${
                isMaxLimit ? "opacity-40" : ""
              }`}
            >
              <MaterialIcons
                name="add"
                size={24}
                color={isMaxLimit ? "#94A3B8" : "#2563EB"}
              />
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}
