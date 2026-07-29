import { Pressable, Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface CategoryBannerProps {
  title: string;
  promoText: string;
  onPress: () => void;
}

export default function CategoryBanner({ title, promoText, onPress }: CategoryBannerProps) {
  return (
    <Pressable
      onPress={onPress}
      className="m-3 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 active:opacity-95 shadow-sm"
      accessibilityLabel="Promo Banner Button"
    >
      <View className="p-4 flex-row items-center justify-between">
        <View className="flex-1 pr-3">
          <Text className="text-[10px] uppercase tracking-wider font-extrabold text-blue-100">
            {promoText}
          </Text>
          <Text className="text-base font-black text-white mt-1 leading-5">
            {title}
          </Text>
          <View className="flex-row items-center gap-1 mt-2.5">
            <Text className="text-xs font-bold text-white">Shop Now</Text>
            <MaterialIcons name="arrow-forward" size={14} color="#FFF" />
          </View>
        </View>

        {/* Decorative elements */}
        <View className="h-14 w-14 rounded-full bg-white/10 items-center justify-center border border-white/10">
          <MaterialIcons name="local-fire-department" size={28} color="#FFF" />
        </View>
      </View>
    </Pressable>
  );
}
