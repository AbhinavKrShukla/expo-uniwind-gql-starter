import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface NoResultsProps {
  onBrowseCategories?: () => void;
}

export default function NoResults({ onBrowseCategories }: NoResultsProps) {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6 py-12">
      {/* Search Illustration Container */}
      <View className="h-28 w-28 rounded-full bg-slate-50 border border-slate-100 items-center justify-center shadow-inner mb-6 relative">
        {/* Soft Background Glow Effects */}
        <View className="absolute inset-2 rounded-full bg-slate-100/50 border border-slate-200/30 animate-pulse" />
        <MaterialIcons name="search-off" size={48} color="#9CA3AF" />
      </View>

      {/* Text Info */}
      <Text className="text-lg font-bold text-gray-900 mb-2">
        No results found
      </Text>
      
      <Text className="text-sm text-gray-500 text-center max-w-[280px] leading-relaxed mb-6">
        We couldn&apos;t find any matches. Try checking your spelling, using another keyword, or browse categories instead.
      </Text>

      {/* Optional Browse Categories Action */}
      {onBrowseCategories && (
        <Pressable
          onPress={onBrowseCategories}
          className="bg-blue-600 px-6 py-3 rounded-full shadow-md active:bg-blue-750 active:scale-95 transition-all"
          accessibilityLabel="Browse Categories"
          accessibilityRole="button"
        >
          <Text className="text-sm font-semibold text-white">Browse Categories</Text>
        </Pressable>
      )}
    </View>
  );
}
