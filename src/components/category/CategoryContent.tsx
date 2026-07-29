import { ScrollView, View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import CategoryBanner from "./CategoryBanner";
import CategorySection, { SubCategoryItem } from "./CategorySection";
import { GQLCategory } from "../../hooks/useHome";

interface CategoryContentProps {
  category?: GQLCategory;
  onSelectSubCategory: (slug: string, name: string) => void;
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function ContentEmptyState() {
  return (
    <View className="flex-1 items-center justify-center p-8 pt-24 bg-white">
      <MaterialIcons name="category" size={56} color="#9CA3AF" />
      <Text className="mt-4 text-center text-base font-bold text-gray-700">
        No Subcategories Yet
      </Text>
      <Text className="mt-2 text-center text-xs text-gray-400 max-w-[220px]">
        This category is coming soon. Check back later for exciting products!
      </Text>
    </View>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function CategoryContent({
  category,
  onSelectSubCategory,
}: CategoryContentProps) {
  if (!category) return <ContentEmptyState />;

  const hasContent = category.subcategories && category.subcategories.length > 0;

  // We map the flat list of subcategories into a single section for now,
  // or group them if needed. Here we just show them in one section.
  const subCategoryItems: SubCategoryItem[] = (category.subcategories || []).map((sub) => ({
    name: sub.name,
    slug: sub.slug || sub.id, // Fallback to id if slug is missing
    image: sub.image?.url?.startsWith("http")
      ? sub.image.url
      : sub.image?.url
      ? `https://picksystores.com${sub.image.url}`
      : undefined,
  }));

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-white"
      keyboardShouldPersistTaps="handled"
      // Key forces a full remount + scroll-to-top when category changes
      key={category.id || category.slug}
    >
      {/* Promotional Banner */}
      <CategoryBanner
        title={`Explore ${category.name}`}
        promoText="Shop Now"
        onPress={() => onSelectSubCategory(category.slug || category.id, category.name)}
      />

      {/* Subcategory sections grid or empty state */}
      {hasContent ? (
        <View className="pb-24">
          <CategorySection
            title="All Categories"
            items={subCategoryItems}
            onSelectSubCategory={onSelectSubCategory}
          />
        </View>
      ) : (
        <ContentEmptyState />
      )}
    </ScrollView>
  );
}
