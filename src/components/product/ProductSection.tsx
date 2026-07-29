import { View, Text } from "react-native";

interface ProductSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function ProductSection({ title, children }: ProductSectionProps) {
  return (
    <View className="mt-10">
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <View className="mr-3 h-8 w-1 rounded-full bg-blue-600" />
          <Text className="text-2xl font-bold text-gray-900">
            {title}
          </Text>
        </View>
      </View>
      {children}
    </View>
  );
}
