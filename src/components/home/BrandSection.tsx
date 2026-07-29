import { ScrollView, Text, View } from "react-native";
import { GQLFilterOption } from "../../hooks/useHome";
import BrandCard from "./BrandCard";

interface BrandSectionProps {
  brands: GQLFilterOption[];
  onBrandPress?: (brand: GQLFilterOption) => void;
}

export default function BrandSection({ brands, onBrandPress }: BrandSectionProps) {
  if (brands.length === 0) return null;

  return (
    <View className="mt-8 px-4">
      {/* Title */}
      <Text className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Shop by Brand
      </Text>

      {/* Horizontal Scroll List */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="pb-1"
      >
        {brands.map((brand) => (
          <BrandCard
            key={brand.slug}
            name={brand.name}
            slug={brand.slug}
            count={brand.count}
            onPress={() => onBrandPress?.(brand)}
          />
        ))}
      </ScrollView>
    </View>
  );
}
