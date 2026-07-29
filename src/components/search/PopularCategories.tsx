import { View, Text, Pressable } from "react-native";
import { GQLFilterOption } from "../../hooks/useHome";

export interface CategoryOption {
  name: string;
  slug: string;
  count?: number;
}

interface PopularCategoriesProps {
  categories: CategoryOption[];
  onSelect: (category: CategoryOption) => void;
}

// Maps slugs to beautiful emojis and pastel backgrounds for premium styling
const getCategoryDetails = (slug: string) => {
  const s = slug.toLowerCase();
  if (s.includes("makeup") || s.includes("cosmetic")) {
    return { icon: "💄", bg: "bg-rose-50 border-rose-100/50" };
  }
  if (s.includes("skin")) {
    return { icon: "🧴", bg: "bg-emerald-50 border-emerald-100/50" };
  }
  if (s.includes("hair")) {
    return { icon: "💇‍♀️", bg: "bg-purple-50 border-purple-100/50" };
  }
  if (s.includes("perfume") || s.includes("fragrance")) {
    return { icon: "💨", bg: "bg-sky-50 border-sky-100/50" };
  }
  if (s.includes("nail")) {
    return { icon: "💅", bg: "bg-pink-50 border-pink-100/50" };
  }
  if (s.includes("bath") || s.includes("body")) {
    return { icon: "🧼", bg: "bg-teal-50 border-teal-100/50" };
  }
  if (s.includes("men")) {
    return { icon: "🪒", bg: "bg-amber-50 border-amber-100/50" };
  }
  return { icon: "✨", bg: "bg-slate-50 border-slate-100" };
};

export default function PopularCategories({ categories, onSelect }: PopularCategoriesProps) {
  if (categories.length === 0) return null;

  return (
    <View className="mt-6 px-4">
      {/* Title */}
      <Text className="text-sm font-bold text-gray-900 mb-3.5 tracking-tight">Popular Categories</Text>

      {/* Grid container (3 columns) */}
      <View className="flex-row flex-wrap justify-between gap-y-3 pb-6">
        {categories.map((cat) => {
          const { icon, bg } = getCategoryDetails(cat.slug);

          return (
            <Pressable
              key={cat.slug}
              onPress={() => onSelect(cat)}
              className="items-center justify-center p-3 bg-white border border-gray-100 rounded-2xl shadow-sm active:bg-slate-50 active:scale-95 transition-all"
              style={{ width: "31.5%" }}
              accessibilityLabel={`Category ${cat.name}`}
              accessibilityRole="button"
            >
              {/* Rounded Icon Box */}
              <View className={`h-12 w-12 items-center justify-center rounded-full border ${bg}`}>
                <Text className="text-2xl">{icon}</Text>
              </View>

              {/* Name */}
              <Text 
                className="mt-2 text-xs font-bold text-gray-800 text-center" 
                numberOfLines={1}
              >
                {cat.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
