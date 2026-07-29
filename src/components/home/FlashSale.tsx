import { useEffect, useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import ProductCard from "../product/ProductCard";
import { GQLProductItem } from "../../hooks/useHome";

interface FlashSaleProps {
  products: GQLProductItem[];
  onProductPress?: (product: GQLProductItem) => void;
}

export default function FlashSale({ products, onProductPress }: FlashSaleProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: "03", minutes: "25", seconds: "18" });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const nextCycle = new Date();
      const currentHour = now.getHours();
      const nextHour = currentHour + (4 - (currentHour % 4));
      nextCycle.setHours(nextHour, 0, 0, 0);

      const diffMs = nextCycle.getTime() - now.getTime();
      const diffSecs = Math.max(0, Math.floor(diffMs / 1000));

      const h = Math.floor(diffSecs / 3600);
      const m = Math.floor((diffSecs % 3600) / 60);
      const s = diffSecs % 60;

      setTimeLeft({
        hours: String(h).padStart(2, "0"),
        minutes: String(m).padStart(2, "0"),
        seconds: String(s).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (products.length === 0) return null;

  const getImageUrl = (url?: string) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `https://picksystores.com${url}`;
  };

  return (
    <View className="mt-8 bg-rose-50/40 py-6 border-y border-rose-100/50">
      {/* Header with Countdown */}
      <View className="px-4 flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <MaterialIcons name="flash-on" size={22} color="#E11D48" />
          <Text className="text-xl font-extrabold text-gray-900 ml-1 tracking-tight">
            Flash Sale
          </Text>
        </View>

        {/* Countdown Timer Badges */}
        <View className="flex-row items-center gap-1">
          <Text className="text-xs font-bold text-rose-600 mr-1 uppercase">Ends in</Text>
          <View className="bg-rose-600 px-2 py-1 rounded">
            <Text className="text-xs font-bold text-white">{timeLeft.hours}</Text>
          </View>
          <Text className="text-xs font-bold text-rose-600">:</Text>
          <View className="bg-rose-600 px-2 py-1 rounded">
            <Text className="text-xs font-bold text-white">{timeLeft.minutes}</Text>
          </View>
          <Text className="text-xs font-bold text-rose-600">:</Text>
          <View className="bg-rose-600 px-2 py-1 rounded">
            <Text className="text-xs font-bold text-white">{timeLeft.seconds}</Text>
          </View>
        </View>
      </View>

      {/* Horizontal Product List */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="px-4 pb-2"
      >
        {products.map((item) => {
          const originalPrice = parseFloat(item.originalPrice) || 0;
          const discountedPrice = parseFloat(item.discountedPrice || item.originalPrice) || 0;
          const url = item.images?.[0]?.image?.url;

          return (
            <Pressable key={item.uid} onPress={() => onProductPress?.(item)}>
              <ProductCard
                image={getImageUrl(url)}
                title={item.name}
                price={discountedPrice}
                oldPrice={originalPrice > discountedPrice ? originalPrice : undefined}
                rating={4.7}
                delivery="Tomorrow"
                bestseller={originalPrice > discountedPrice}
              />
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
