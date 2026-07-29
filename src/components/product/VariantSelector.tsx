import { Image, Pressable, ScrollView, Text, View } from "react-native";

interface Variant {
  id: string;
  name: string;
  images?: {
    image?: {
      url: string;
    };
  }[];
}

interface VariantSelectorProps {
  variants: Variant[];
  selectedVariantIndex: number;
  onSelectVariant: (index: number) => void;
}

export default function VariantSelector({
  variants,
  selectedVariantIndex,
  onSelectVariant,
}: VariantSelectorProps) {
  if (variants.length === 0) return null;

  return (
    <View className="mt-4">
      <Text className="text-lg font-bold text-gray-900">Select Option</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-2">
        <View className="flex-row gap-2.5">
          {variants.map((v, idx) => (
            <Pressable
              key={v.id || idx}
              onPress={() => onSelectVariant(idx)}
              className={`rounded-xl border overflow-hidden items-center justify-center bg-white ${
                selectedVariantIndex === idx
                  ? "border-blue-600 border-2 bg-blue-50/20 p-[2px]"
                  : "border-gray-250 p-1"
              }`}
            >
              {v.images?.[0]?.image?.url ? (
                <View className="items-center w-20">
                  <Image
                    source={{
                      uri: v.images[0].image.url.startsWith("http")
                        ? v.images[0].image.url
                        : `https://picksystores.com${v.images[0].image.url}`,
                    }}
                    className="h-20 w-20 rounded-lg bg-gray-50"
                    resizeMode="cover"
                  />
                  <Text
                    className={`text-[10px] font-semibold mt-1 w-full text-center ${
                      selectedVariantIndex === idx ? "text-blue-600" : "text-gray-700"
                    }`}
                    numberOfLines={3}
                  >
                    {v.name}
                  </Text>
                </View>
              ) : (
                <View className="px-4 py-2.5">
                  <Text
                    className={`text-sm font-semibold ${
                      selectedVariantIndex === idx ? "text-blue-600" : "text-gray-700"
                    }`}
                  >
                    {v.name}
                  </Text>
                </View>
              )}
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
