import { View } from "react-native";

export default function LoadingSkeleton() {
  const sidebarPlaceholders = Array(8).fill(null);
  const gridPlaceholders = Array(6).fill(null);

  return (
    <View className="flex-1 flex-row bg-white">
      {/* Sidebar placeholders */}
      <View className="w-[84px] bg-slate-50 border-r border-gray-150 py-2">
        {sidebarPlaceholders.map((_, i) => (
          <View key={i} className="items-center py-4 px-2 border-b border-gray-100/50">
            <View className="h-10 w-10 rounded-full bg-slate-200/70" />
            <View className="h-2.5 w-11 bg-slate-200/70 rounded mt-2" />
          </View>
        ))}
      </View>

      {/* Content panel placeholders */}
      <View className="flex-1 bg-white p-3">
        {/* Banner placeholder */}
        <View className="h-28 bg-slate-100 rounded-xl mb-6" />

        {/* Section title */}
        <View className="h-3 w-28 bg-slate-200/70 rounded mb-4" />

        {/* Circular cards */}
        <View className="flex-row flex-wrap gap-4 justify-start">
          {gridPlaceholders.map((_, i) => (
            <View key={i} className="items-center p-2" style={{ width: "30%" }}>
              <View className="h-16 w-16 rounded-full bg-slate-150" />
              <View className="h-2 w-12 bg-slate-150 rounded mt-2" />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
