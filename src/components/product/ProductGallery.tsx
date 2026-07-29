import { MaterialIcons } from "@expo/vector-icons";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

interface ProductGalleryProps {
  images: string[];
  selectedImageIndex: number;
  onSelectImage: (index: number) => void;
  fallbackImage: string;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}

export default function ProductGallery({
  images,
  selectedImageIndex,
  onSelectImage,
  fallbackImage,
  isWishlisted,
  onToggleWishlist,
}: ProductGalleryProps) {
  return (
    <View className="mt-6">
      {/* Main Image */}
      <View className="relative overflow-hidden rounded-2xl border border-blue-900  bg-white">
        <View className="absolute left-4 top-4 z-10 rounded-full bg-blue-600 px-3 py-1 shadow-sm">
          <Text className="text-xs font-bold uppercase text-white">
            New Release
          </Text>
        </View>

        <Pressable
          onPress={onToggleWishlist}
          className="absolute right-4 top-4 z-10 h-10 w-10 items-center justify-center rounded-full bg-white shadow-md active:opacity-90"
        >
          <MaterialIcons
            name={isWishlisted ? "favorite" : "favorite-border"}
            size={22}
            color={isWishlisted ? "#EF4444" : "#6B7280"}
          />
        </Pressable>

        {(images[selectedImageIndex] || fallbackImage) ? (
          <Image
            source={{ uri: images[selectedImageIndex] || fallbackImage }}
            className="h-80 w-full"
            resizeMode="contain"
          />
        ) : (
          <View className="h-80 w-full items-center justify-center bg-slate-50">
            <MaterialIcons name="image-not-supported" size={48} color="#9CA3AF" />
          </View>
        )}
      </View>

      {/* Thumbnails */}
      {images.length > 1 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-4"
        >
          <View className="flex-row gap-3">
            {images.map((image, index) => (
              <Pressable
                key={index}
                onPress={() => onSelectImage(index)}
                className={`h-20 w-20 overflow-hidden rounded-xl border bg-white ${
                  selectedImageIndex === index
                    ? "border-blue-600 border-2"
                    : "border-gray-200"
                }`}
              >
                {image ? (
                  <Image
                    source={{ uri: image }}
                    className="h-full w-full"
                    resizeMode="cover"
                  />
                ) : (
                  <View className="h-full w-full items-center justify-center bg-slate-100">
                    <MaterialIcons name="image" size={20} color="#9CA3AF" />
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}
