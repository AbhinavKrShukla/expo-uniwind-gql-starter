import { View, Text } from "react-native";
import CollectionCard from "./CollectionCard";

export interface SubCategoryItem {
  name: string;
  slug: string;
  image?: string;
}

interface CategorySectionProps {
  title: string;
  items: SubCategoryItem[];
  onSelectSubCategory: (slug: string, name: string) => void;
}

export default function CategorySection({
  title,
  items,
  onSelectSubCategory,
}: CategorySectionProps) {
  return (
    <View className="mb-6 px-3">
      {/* Section Title */}
      <Text className="text-xs font-black text-gray-800 uppercase tracking-wider mb-3">
        {title}
      </Text>

      {/* Grid wrapper */}
      <View className="flex-row flex-wrap justify-start gap-x-2 gap-y-4">
        {items.map((item) => (
          <CollectionCard
            key={item.slug}
            title={item.name}
            slug={item.slug}
            image={item.image}
            onPress={() => onSelectSubCategory(item.slug, item.name)}
          />
        ))}
      </View>
    </View>
  );
}
