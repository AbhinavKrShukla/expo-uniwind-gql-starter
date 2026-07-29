import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface RecentSearchesProps {
  history: string[];
  onSelect: (term: string) => void;
  onRemove: (term: string) => void;
  onClearAll: () => void;
}

export default function RecentSearches({
  history,
  onSelect,
  onRemove,
  onClearAll,
}: RecentSearchesProps) {
  if (history.length === 0) return null;

  // Limit display to approximately 5-8 items (we use 6 items)
  const displayedHistory = history.slice(0, 6);

  return (
    <View className="mt-5 px-4">
      {/* Title Block */}
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-sm font-bold text-gray-900 tracking-tight">Recent Searches</Text>
        <Pressable 
          onPress={onClearAll} 
          className="px-2 py-1 rounded active:bg-red-50"
          accessibilityLabel="Clear All Recent Searches"
          accessibilityRole="button"
        >
          <Text className="text-xs font-semibold text-red-500">Clear All</Text>
        </Pressable>
      </View>

      {/* History List */}
      <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        {displayedHistory.map((term, index) => (
          <View key={`${term}_${index}`}>
            <Pressable
              onPress={() => onSelect(term)}
              className="flex-row items-center justify-between px-4 py-3 bg-white active:bg-slate-50/80"
              accessibilityLabel={`Select search term ${term}`}
              accessibilityRole="button"
            >
              <View className="flex-row items-center flex-1 mr-4">
                <MaterialIcons name="history" size={18} color="#9CA3AF" />
                <Text className="ml-3 text-sm text-gray-700 font-medium" numberOfLines={1}>
                  {term}
                </Text>
              </View>

              {/* Remove button */}
              <Pressable
                onPress={() => onRemove(term)}
                className="p-1 rounded-full active:bg-gray-150"
                accessibilityLabel={`Remove recent search term ${term}`}
                accessibilityRole="button"
              >
                <MaterialIcons name="close" size={16} color="#9CA3AF" />
              </Pressable>
            </Pressable>

            {index < displayedHistory.length - 1 && (
              <View className="h-[1px] bg-gray-50 mx-4" />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}
