import { ScrollView, View } from "react-native";
import CategoryItem from "./CategoryItem";
import { GQLCategory } from "../../hooks/useHome";

interface CategorySidebarProps {
  categories: GQLCategory[];
  activeSlug: string;
  onSelectCategory: (slug: string) => void;
}

export default function CategorySidebar({
  categories,
  activeSlug,
  onSelectCategory,
}: CategorySidebarProps) {
  return (
    <View className="w-[84px] bg-slate-50/70 border-r border-gray-100 h-full">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1" keyboardShouldPersistTaps="handled">
        {categories.map((item) => (
          <CategoryItem
            key={item.slug}
            item={item}
            isActive={activeSlug === item.slug}
            onPress={() => onSelectCategory(item.slug)}
          />
        ))}
      </ScrollView>
    </View>
  );
}
