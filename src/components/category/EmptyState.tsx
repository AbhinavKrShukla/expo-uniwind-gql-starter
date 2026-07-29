import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface EmptyStateProps {
  onRetry: () => void;
}

export default function EmptyState({ onRetry }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center p-6 bg-white">
      <MaterialIcons name="grid-off" size={64} color="#9CA3AF" />
      <Text className="mt-4 text-center text-lg font-bold text-gray-800">
        No Categories Found
      </Text>
      <Text className="mt-2 text-center text-sm text-gray-500 max-w-[280px]">
        We encountered an error loading shop categories from the server database.
      </Text>
      <Pressable
        onPress={onRetry}
        className="mt-6 rounded-xl bg-blue-600 px-6 py-3 active:bg-blue-700 shadow-sm"
        accessibilityLabel="Retry Connection Button"
      >
        <Text className="font-bold text-white">Retry Connection</Text>
      </Pressable>
    </View>
  );
}
