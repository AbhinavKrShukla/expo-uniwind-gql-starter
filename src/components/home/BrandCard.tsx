import { Image, Pressable, Text, View } from "react-native";

interface BrandCardProps {
  name: string;
  slug: string;
  count?: number;
  onPress?: () => void;
}

export default function BrandCard({ name, slug, count, onPress }: BrandCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="mr-1 w-28 justify-start items-center bg-white px-2 py-2 active:scale-95 active:bg-gray-50 rounded-md"
      accessibilityLabel={`Brand ${name}`}
      accessibilityRole="button"
    >
      <View className="w-16 h-16 mb-3 bg-gray-50 items-center justify-center overflow-hidden rounded-t-full rounded-bl-full rounded-br-lg shadow-sm">
        <Image 
          source={{ uri: "https://picksystores.com/media/products/images/1000063906.jpg" }}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>
      <Text className="text-center font-extrabold text-gray-800 text-sm tracking-wide uppercase leading-4" numberOfLines={2}>
        {name}
      </Text>
    </Pressable>
  );
}
