import { Text, Pressable, View, Image } from "react-native";
import { GQLCategory } from "../../hooks/useHome";

interface CategoryItemProps {
  item: GQLCategory;
  isActive: boolean;
  onPress: () => void;
}

export default function CategoryItem({ item, isActive, onPress }: CategoryItemProps) {

  return (
    <Pressable
      onPress={onPress}
      className={`relative flex-col items-center justify-center py-4 px-2 border-b border-gray-100 ${
        isActive ? "bg-white" : "bg-slate-50/70"
      }`}
    >
      {/* Active Indicator Bar */}
      {isActive && (
        <View className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r" />
      )}

      {/* Emoji Category Thumbnail */}
      <View className={`h-11 w-11 rounded-full items-center justify-center mb-1.5 shadow-sm border overflow-hidden ${
        isActive ? "bg-blue-50/40 border-blue-100/40" : "bg-white border-slate-100"
      }`}>
        {item.image?.url ? (
          <Image
            source={{ uri: item.image.url.startsWith("http") ? item.image.url : `https://picksystores.com${item.image.url}` }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <Text className="text-xl">{item.icon || "✨"}</Text>
        )}
      </View>

      {/* Category Name */}
      <Text
        numberOfLines={2}
        className={`text-center text-[10px] tracking-tight leading-3 max-w-[64px] ${
          isActive ? "font-extrabold text-blue-600" : "font-semibold text-gray-500"
        }`}
      >
        {item.name}
      </Text>
    </Pressable>
  );
}
