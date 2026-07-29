import { View, ScrollView } from "react-native";

export default function LoadingSkeleton() {
  return (
    <ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false}>
      {/* Header Skeleton */}
      <View className="px-4 pt-6 pb-4">
        <View className="flex-row justify-between items-center">
          <View className="h-5 w-40 bg-gray-200 rounded-md" />
          <View className="flex-row gap-3">
            <View className="h-10 w-10 bg-gray-200 rounded-full" />
            <View className="h-10 w-10 bg-gray-200 rounded-full" />
          </View>
        </View>
        <View className="mt-2 h-4 w-32 bg-gray-100 rounded" />
      </View>

      {/* Searchbar Skeleton */}
      <View className="px-4 mt-2">
        <View className="h-12 w-full bg-gray-100 rounded-xl" />
      </View>

      {/* Banner Skeleton */}
      <View className="px-4 mt-6">
        <View className="h-44 w-full bg-gray-200 rounded-2xl" />
      </View>

      {/* Categories Skeleton */}
      <View className="mt-8 px-4">
        <View className="h-6 w-32 bg-gray-250 rounded mb-4" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <View key={i} className="items-center">
                <View className="h-16 w-16 bg-gray-150 rounded-full" />
                <View className="mt-2 h-3.5 w-12 bg-gray-100 rounded" />
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Product List Skeleton */}
      <View className="mt-8 px-4">
        <View className="h-6 w-40 bg-gray-250 rounded mb-4" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row gap-4">
            {[1, 2, 3].map((i) => (
              <View key={i} className="w-44 border border-gray-150 rounded-2xl p-3 bg-white">
                <View className="h-36 w-full bg-gray-100 rounded-xl" />
                <View className="mt-3 h-4 w-3/4 bg-gray-150 rounded" />
                <View className="mt-2 h-3 w-1/2 bg-gray-100 rounded" />
                <View className="mt-3 h-5 w-20 bg-gray-250 rounded" />
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </ScrollView>
  );
}
