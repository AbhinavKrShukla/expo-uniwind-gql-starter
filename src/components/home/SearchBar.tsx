import { View, TextInput, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface SearchBarProps {
  value?: string;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
  onMicPress?: () => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChangeText,
  onPress,
  onMicPress,
  placeholder = "Search products, brands, categories...",
}: SearchBarProps) {
  return (
    <View className="px-4 mt-2 mb-2">
      <Pressable
        onPress={onPress}
        className="flex-row items-center bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 shadow-sm active:border-blue-600/30"
      >
        <MaterialIcons name="search" size={22} color="#9CA3AF" />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onPressIn={onPress}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          className="flex-1 ml-2 text-sm text-gray-800 p-0 font-medium"
        />
        <Pressable onPress={onMicPress} className="p-1 rounded-full active:bg-gray-150">
          <MaterialIcons name="mic-none" size={20} color="#6B7280" />
        </Pressable>
      </Pressable>
    </View>
  );
}
