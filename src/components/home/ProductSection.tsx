import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface ProductSectionProps {
  title: string;
  onSeeAll?: () => void;
  children: React.ReactNode;
}

export default function ProductSection({ title, onSeeAll, children }: ProductSectionProps) {
  return (
    <View className="mt-8 px-4">
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <View className="mr-2.5 h-6 w-1 rounded-full bg-blue-600" />
          <Text className="text-xl font-extrabold text-gray-900 tracking-tight">
            {title}
          </Text>
        </View>
        {onSeeAll && (
          <Pressable onPress={onSeeAll} className="flex-row items-center active:opacity-75">
            <Text className="text-sm font-bold text-blue-600">See All</Text>
            <MaterialIcons name="chevron-right" size={16} color="#2563EB" />
          </Pressable>
        )}
      </View>
      {children}
    </View>
  );
}
