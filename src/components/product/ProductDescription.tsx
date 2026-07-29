import { Pressable, Text, View } from "react-native";

interface ProductDescriptionProps {
  description?: string;
  expanded: boolean;
  onToggleExpand: () => void;
}

export default function ProductDescription({
  description,
  expanded,
  onToggleExpand,
}: ProductDescriptionProps) {
  return (
    <View className="mt-6 border-t border-gray-200 pt-6">
      <View className="flex-row items-center">
        <View className="mr-3 h-8 w-1 rounded-full bg-blue-600" />
        <Text className="text-2xl font-bold text-gray-900">
          Product Description
        </Text>
      </View>

      <Text
        numberOfLines={expanded ? undefined : 8}
        className="mt-6 leading-7 text-gray-600 text-sm"
      >
        {description || "No description available."}
      </Text>

      {description && description.length > 250 && (
        <Pressable
          onPress={onToggleExpand}
          className="mt-3"
        >
          <Text className="font-semibold text-blue-600 text-sm">
            {expanded ? "See Less" : "See More"}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
