import { View, ScrollView } from "react-native";

// Default results/products grid skeleton
export default function SearchSkeleton() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="px-4 py-4">
      {/* Title skeleton */}
      <View className="h-4 w-40 bg-gray-200 rounded mb-6 animate-pulse" />

      {/* Grid skeleton */}
      <View className="flex-row flex-wrap justify-between gap-y-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <View key={i} style={{ width: "48%" }} className="border border-gray-100 rounded-2xl p-3 bg-white shadow-sm">
            <View className="h-36 w-full bg-gray-100 rounded-xl animate-pulse" />
            <View className="mt-3 h-4 w-3/4 bg-gray-150 rounded animate-pulse" />
            <View className="mt-2 h-3 w-1/2 bg-gray-100 rounded animate-pulse" />
            <View className="mt-3 h-5 w-20 bg-gray-200 rounded animate-pulse" />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

// Skeleton loader for autocompletion suggestions list
export function SuggestionSkeleton() {
  return (
    <View className="flex-1 bg-white px-4 py-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <View key={i} className="flex-row items-center py-3 border-b border-gray-50">
          {/* Left Thumbnail/Icon Skeleton */}
          <View className="h-12 w-12 rounded-xl bg-gray-100 animate-pulse" />

          {/* Center Details Skeleton */}
          <View className="flex-1 ml-4 pr-4">
            <View className="h-4 w-3/4 bg-gray-100 rounded animate-pulse" />
            <View className="h-3 w-1/2 bg-gray-50 rounded mt-2 animate-pulse" />
          </View>

          {/* Right Chevron Skeleton */}
          <View className="h-4 w-4 bg-gray-100 rounded animate-pulse" />
        </View>
      ))}
    </View>
  );
}

// Skeleton loader for popular categories grid
export function CategoryGridSkeleton() {
  return (
    <View className="flex-row flex-wrap justify-between gap-y-4 px-4 py-2">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <View
          key={i}
          style={{ width: "30%" }}
          className="items-center justify-center p-3 bg-slate-50 border border-slate-100 rounded-2xl h-24"
        >
          {/* Circle Icon Placeholder */}
          <View className="h-10 w-10 rounded-full bg-gray-100 animate-pulse" />
          {/* Label Placeholder */}
          <View className="mt-2 h-3 w-16 bg-gray-150 rounded animate-pulse" />
        </View>
      ))}
    </View>
  );
}
