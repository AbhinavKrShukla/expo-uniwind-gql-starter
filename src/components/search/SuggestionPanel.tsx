import { View, Text, ScrollView, Pressable, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { GQLSuggestionItem } from "../../hooks/useSearch";
import { SuggestionSkeleton } from "./SearchSkeleton";
import NoResults from "./NoResults";

interface SuggestionPanelProps {
  suggestions: GQLSuggestionItem[];
  isLoading: boolean;
  searchQuery: string;
  debouncedQuery: string;
  onSelectProduct: (uid: string) => void;
  onSelectCategory: (slug: string, title: string) => void;
  onSelectBrand: (slug: string, title: string) => void;
  onSelectKeyword: (keyword: string) => void;
  onClearQuery: () => void;
}

const getSuggestionIcon = (type: string): string => {
  switch (type) {
    case "category":
      return "category";
    case "brand":
      return "bookmark-border";
    case "history":
      return "history";
    case "trending":
      return "trending-up";
    default:
      return "search";
  }
};

export default function SuggestionPanel({
  suggestions,
  isLoading,
  searchQuery,
  debouncedQuery,
  onSelectProduct,
  onSelectCategory,
  onSelectBrand,
  onSelectKeyword,
  onClearQuery,
}: SuggestionPanelProps) {
  const getImageUrl = (url?: string) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `https://picksystores.com${url}`;
  };

  const handlePress = (item: GQLSuggestionItem) => {
    if (item.type === "product" && item.uid) {
      onSelectProduct(item.uid);
    } else if (item.type === "category" && item.slug) {
      onSelectCategory(item.slug, item.title);
    } else if (item.type === "brand" && item.slug) {
      onSelectBrand(item.slug, item.title);
    } else {
      onSelectKeyword(item.title);
    }
  };

  const isTypingPending = searchQuery.trim().length > 0 && 
    debouncedQuery.toLowerCase() !== searchQuery.trim().toLowerCase();

  if (isLoading || isTypingPending) {
    return <SuggestionSkeleton />;
  }

  if (suggestions.length === 0) {
    return (
      <NoResults onBrowseCategories={onClearQuery} />
    );
  }

  return (
    <View className="flex-1 bg-white">
      <ScrollView 
        keyboardShouldPersistTaps="handled" 
        showsVerticalScrollIndicator={false} 
        className="px-4 py-2"
      >
        {suggestions.map((item, index) => {
          if (item.type === "product") {
            const resolvedImage = getImageUrl(item.image);
            const price = parseFloat(item.discountedPrice || item.originalPrice || "") || 0;
            const oldPrice = parseFloat(item.originalPrice || "") || 0;
            const hasDiscount = oldPrice > price;

            return (
              <Pressable
                key={`${item.type}_${item.title}_${index}`}
                onPress={() => handlePress(item)}
                className="flex-row items-center py-3.5 border-b border-slate-50 active:bg-slate-50/50 rounded-xl px-2 -mx-2"
                accessibilityLabel={`View product ${item.title}`}
                accessibilityRole="button"
              >
                {/* Mini Product Thumbnail */}
                <View className="h-14 w-14 overflow-hidden rounded-xl bg-gray-50 border border-gray-100 items-center justify-center shadow-sm">
                  {resolvedImage ? (
                    <Image
                      source={{ uri: resolvedImage }}
                      className="h-full w-full"
                      resizeMode="cover"
                    />
                  ) : (
                    <MaterialIcons name="image" size={24} color="#9CA3AF" />
                  )}
                </View>

                {/* Details */}
                <View className="flex-1 ml-4 pr-3">
                  {/* Brand */}
                  <Text className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">
                    {item.subtitle ? item.subtitle.replace("Brand: ", "") : "Product"}
                  </Text>
                  
                  {/* Title */}
                  <Text className="text-sm font-bold text-gray-900 mt-0.5" numberOfLines={2}>
                    {item.title}
                  </Text>

                  {/* Pricing Indicator */}
                  {price > 0 && (
                    <View className="flex-row items-baseline gap-1.5 mt-1">
                      <Text className="text-xs font-black text-black">₹{price}</Text>
                      {hasDiscount && (
                        <Text className="text-[10px] text-gray-400 line-through">₹{oldPrice}</Text>
                      )}
                    </View>
                  )}
                </View>

                {/* View Details Badge */}
                <View className="flex-row items-center gap-1">
                  <Text className="text-[10px] text-blue-600 font-bold uppercase tracking-wide">View</Text>
                  <MaterialIcons name="chevron-right" size={18} color="#2563EB" />
                </View>
              </Pressable>
            );
          } else {
            // General Category / Brand / Keyword Suggestions
            const iconName = getSuggestionIcon(item.type);
            return (
              <Pressable
                key={`${item.type}_${item.title}_${index}`}
                onPress={() => handlePress(item)}
                className="flex-row items-center py-3.5 border-b border-slate-50 active:bg-slate-50/50 rounded-xl px-2 -mx-2"
                accessibilityLabel={`Select recommendation ${item.title}`}
                accessibilityRole="button"
              >
                {/* Standard Circle Icon */}
                <View className="h-10 w-10 rounded-full bg-slate-50 border border-slate-100 items-center justify-center">
                  <MaterialIcons name={iconName as any} size={18} color="#4B5563" />
                </View>

                {/* Text Content */}
                <View className="flex-1 ml-4 pr-2">
                  <Text className="text-sm font-semibold text-gray-800" numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text className="text-[9px] text-gray-400 font-bold uppercase mt-0.5 tracking-wider">
                    {item.type}
                  </Text>
                </View>

                {/* Arrow */}
                <MaterialIcons name="chevron-right" size={18} color="#9CA3AF" />
              </Pressable>
            );
          }
        })}
      </ScrollView>
    </View>
  );
}
