import { Text, Pressable, View, Image } from "react-native";

interface CategoryCardProps {
  name: string;
  slug: string;
  icon?: string;
  image?: { url: string };
  count?: number;
  onPress?: () => void;
}

export default function CategoryCard({ name, slug, icon, image, count, onPress }: CategoryCardProps) {

  return (
    <Pressable
      onPress={onPress}
      className="items-center mr-5 active:scale-95 animate-fade-in"
      accessibilityLabel={`Category ${name}`}
      accessibilityRole="button"
    >
      {/* Icon/Image Circle */}
      <View className="h-16 w-16 items-center justify-center rounded-full bg-slate-50 border border-slate-100 shadow-sm overflow-hidden">
        {image?.url ? (
          <Image
            source={{ uri: image.url.startsWith("http") ? image.url : `https://picksystores.com${image.url}` }}
            className="w-full h-full"
            resizeMode="cover"
          />
        ) : (
          <Text className="text-3xl">{icon || "✨"}</Text>
        )}
      </View>

      {/* Category Name */}
      <Text className="mt-2 text-xs font-semibold text-gray-800 text-center max-w-[72px]" numberOfLines={1}>
        {name}
      </Text>
    </Pressable>
  );
}
