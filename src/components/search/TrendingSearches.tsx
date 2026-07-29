import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface TrendingSearchesProps {
  onSelect: (term: string) => void;
}

const trendingTerms = [
  "Sunscreen",
  "Perfume",
  "Hair Serum",
  "Lipstick",
  "Moisturizer",
  "Mascara",
  "Face Wash",
  "Eyeliner",
];

export default function TrendingSearches({ onSelect }: TrendingSearchesProps) {
  return (
    <View className="mt-6 px-4">
      {/* Title */}
      <View className="flex-row items-center mb-3">
        <MaterialIcons name="trending-up" size={18} color="#EF4444" />
        <Text className="text-sm font-bold text-gray-900 ml-2 tracking-tight">Trending Searches</Text>
      </View>

      {/* Chips Container */}
      <View className="flex-row flex-wrap gap-2.5 pb-2">
        {trendingTerms.map((term) => (
          <Pressable
            key={term}
            onPress={() => onSelect(term)}
            className="flex-row items-center bg-white border border-gray-150 rounded-full px-4 py-2 active:bg-red-50/50 active:border-red-200 active:scale-95 shadow-sm transition-all"
            accessibilityLabel={`Trending search ${term}`}
            accessibilityRole="button"
          >
            <Text className="text-xs font-semibold text-gray-800">
              🔥 <Text className="text-gray-700">{term}</Text>
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
