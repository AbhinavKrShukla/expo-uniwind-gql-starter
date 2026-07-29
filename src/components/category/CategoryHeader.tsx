import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useCart } from "../../context/CartContext";

export default function CategoryHeader() {
  const { cartCount } = useCart();

  return (
    <View className="flex-row items-center justify-between bg-white px-4 pt-6 pb-4 border-b border-gray-100 shadow-sm">
      <Text className="text-xl font-extrabold text-gray-900 tracking-tight">
        Shop Categories
      </Text>

      {/* Search and Cart icons */}
      <View className="flex-row items-center gap-3">
        <Pressable
          onPress={() => router.push("/search" as any)}
          className="h-10 w-10 items-center justify-center rounded-full border border-gray-150 active:bg-gray-50 bg-white"
          accessibilityLabel="Search Page Button"
        >
          <MaterialIcons name="search" size={22} color="#1F2937" />
        </Pressable>

        <Pressable
          onPress={() => router.push("/checkout" as any)}
          className="relative h-10 w-10 items-center justify-center rounded-full border border-gray-150 active:bg-gray-50 bg-white"
          accessibilityLabel="Cart Screen Button"
        >
          <MaterialIcons name="shopping-bag" size={22} color="#1F2937" />
          {cartCount > 0 && (
            <View className="absolute right-[-4px] top-[-4px] min-w-[18px] h-[18px] items-center justify-center rounded-full bg-blue-600 px-1 border border-white">
              <Text className="text-[10px] font-black text-white">{cartCount}</Text>
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
}
