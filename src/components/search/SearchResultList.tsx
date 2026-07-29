import { ScrollView, View, Text } from "react-native";
import ProductCard from "../home/ProductCard";
import { GQLProductItem } from "../../hooks/useHome";

interface SearchResultListProps {
  products: GQLProductItem[];
  onProductPress: (uid: string) => void;
}

export default function SearchResultList({ products, onProductPress }: SearchResultListProps) {
  const getImageUrl = (url?: string) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `https://picksystores.com${url}`;
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="px-4 py-4 pb-20">
      {/* Title */}
      <Text className="text-sm font-extrabold text-gray-800 mb-4">
        Search Results ({products.length} Items)
      </Text>

      {/* Grid container */}
      <View className="flex-row flex-wrap justify-between gap-y-4">
        {products.map((item) => {
          const price = parseFloat(item.discountedPrice || item.originalPrice) || 0;
          const oldPrice = parseFloat(item.originalPrice) || 0;
          return (
            <View key={item.uid} style={{ width: "48%" }}>
              <ProductCard
                uid={item.uid}
                image={getImageUrl(item.images?.[0]?.image?.url)}
                title={item.name}
                brand={item.product?.brand?.name || "Picksy"}
                price={price}
                oldPrice={oldPrice > price ? oldPrice : undefined}
                stock={item.stock}
                onPress={() => onProductPress(item.uid)}
              />
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
