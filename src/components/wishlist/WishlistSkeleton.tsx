import { View, ScrollView } from "react-native";

export default function WishlistSkeleton() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} className="flex-1 p-4 bg-slate-50">
      {/* 2-column Grid of Skeleton Cards */}
      <View className="flex-row flex-wrap justify-between gap-y-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <View
            key={i}
            style={{ width: "48%" }}
            className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm"
          >
            {/* Image Placeholder */}
            <View className="h-44 w-full bg-gray-100 rounded-xl animate-pulse" />
            
            {/* Brand line */}
            <View className="mt-4 h-3 w-1/3 bg-gray-100 rounded animate-pulse" />
            
            {/* Title line */}
            <View className="mt-2 h-4 w-3/4 bg-gray-150 rounded animate-pulse" />
            <View className="mt-1.5 h-4 w-1/2 bg-gray-150 rounded animate-pulse" />

            {/* Rating row */}
            <View className="mt-2.5 h-3.5 w-10 bg-gray-100 rounded animate-pulse" />

            {/* Price row */}
            <View className="mt-3.5 h-5 w-20 bg-gray-200 rounded animate-pulse" />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
