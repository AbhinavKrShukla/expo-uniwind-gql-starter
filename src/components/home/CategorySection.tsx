import { View, Text, ScrollView } from "react-native";
import CategoryCard from "./CategoryCard";
import { GQLCategory } from "../../hooks/useHome";

interface CategorySectionProps {
  categories: GQLCategory[];
  onCategoryPress?: (category: GQLCategory) => void;
}

export default function CategorySection({ categories, onCategoryPress }: CategorySectionProps) {
  if (categories.length === 0) return null;

  return (
    <View className="mt-8 px-4">
      {/* Title */}
      <Text className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Shop by Category
      </Text>

      {/* Horizontal Scroll List */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="pb-1"
      >
        {categories.map((category) => (
          <CategoryCard
            key={category.id || category.slug}
            name={category.name}
            slug={category.slug}
            icon={category.icon}
            image={category.image}
            onPress={() => onCategoryPress?.(category)}
          />
        ))}
      </ScrollView>
    </View>
  );
}
