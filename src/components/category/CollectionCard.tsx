import { Pressable, Text, View, Image } from "react-native";

interface CollectionCardProps {
  title: string;
  slug: string;
  image?: string;
  onPress: () => void;
}

export default function CollectionCard({ title, slug, image, onPress }: CollectionCardProps) {
  const getImageUrl = (url?: string) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `https://picksystores.com${url}`;
  };

  return (
    <Pressable
      onPress={onPress}
      className="items-center justify-center p-2 rounded-xl active:bg-slate-50 border border-transparent active:border-slate-100"
      style={{ width: "30%" }}
      accessibilityLabel={`Collection item ${title}`}
    >
      {/* Subcategory circular container */}
      <View className="h-16 w-16 overflow-hidden rounded-full bg-slate-50 border border-slate-100 items-center justify-center mb-1.5 shadow-sm">
        {image ? (
          <Image
            source={{ uri: getImageUrl(image) }}
            className="h-full w-full"
            resizeMode="cover"
          />
        ) : (
          <Text className="text-xl">🧴</Text>
        )}
      </View>

      {/* Subcategory name */}
      <Text
        numberOfLines={2}
        className="text-center text-[10px] font-bold text-gray-700 leading-3 max-w-[70px]"
      >
        {title}
      </Text>
    </Pressable>
  );
}
