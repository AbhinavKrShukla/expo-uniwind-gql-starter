import { useEffect, useRef, useState } from "react";
import {
  View,
  ScrollView,
  Pressable,
  Image,
  Dimensions,
} from "react-native";
import { BannerItem } from "../../hooks/useHome";

interface BannerCarouselProps {
  banners: BannerItem[];
  onBannerPress?: (banner: BannerItem) => void;
}

export default function BannerCarousel({
  banners,
  onBannerPress,
}: BannerCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const screenWidth = Dimensions.get("window").width - 32;

  useEffect(() => {
    if (banners.length <= 1) return;

    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % banners.length;

      setActiveIndex(nextIndex);

      scrollViewRef.current?.scrollTo({
        x: nextIndex * screenWidth,
        animated: true,
      });
    }, 4500);

    return () => clearInterval(timer);
  }, [activeIndex, banners.length, screenWidth]);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / screenWidth);

    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  if (banners.length === 0) return null;

  return (
    <View className="mt-6 px-4">
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        className="rounded-2xl"
      >
        {banners.map((banner) => (
          <Pressable
            key={banner.id}
            onPress={() => onBannerPress?.(banner)}
            style={{ width: screenWidth }}
            className="h-44 overflow-hidden rounded-2xl bg-gray-100"
          >
            <Image
              source={{ uri: banner.image }}
              className="h-full w-full"
              resizeMode="cover"
            />
          </Pressable>
        ))}
      </ScrollView>

      {banners.length > 1 && (
        <View className="mt-3 flex-row items-center justify-center gap-2">
          {banners.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                activeIndex === index
                  ? "w-6 bg-blue-600"
                  : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </View>
      )}
    </View>
  );
}