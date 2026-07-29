import { View, TextInput, Pressable, Animated } from "react-native";
import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";

interface SearchHeaderProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: (text: string) => void;
  onBack: () => void;
  onFocus?: () => void;
  placeholder?: string;
}

export default function SearchHeader({
  value,
  onChangeText,
  onSubmit,
  onBack,
  onFocus,
  placeholder = "Search products, brands...",
}: SearchHeaderProps) {
  const [focusAnim] = useState(() => new Animated.Value(0));

  const handleFocus = () => {
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    if (onFocus) onFocus();
  };

  const handleBlur = () => {
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const borderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#F3F4F6", "#2563EB"], // gray-100 to brand blue-600
  });

  const borderContainerStyle = {
    borderColor,
    borderWidth: 1,
  };

  return (
    <View className="flex-row items-center bg-white px-4 pt-6 pb-4 border-b border-gray-100 gap-3">
      {/* Back Button */}
      <Pressable 
        onPress={onBack} 
        className="p-1 rounded-full active:bg-gray-100" 
        accessibilityLabel="Back Button"
        accessibilityRole="button"
      >
        <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
      </Pressable>

      {/* Input wrapper */}
      <Animated.View 
        style={borderContainerStyle} 
        className="flex-1 flex-row items-center bg-slate-50 rounded-full px-4 py-1.5 shadow-sm"
      >
        <MaterialIcons name="search" size={20} color="#9CA3AF" />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={() => onSubmit(value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          autoFocus={true}
          returnKeyType="search"
          className="flex-1 ml-2 text-sm text-gray-800 p-0 font-medium h-8"
        />

        {value.length > 0 && (
          <Pressable 
            onPress={() => onChangeText("")} 
            className="p-1 mr-1.5 rounded-full active:bg-gray-200" 
            accessibilityLabel="Clear Search Input"
            accessibilityRole="button"
          >
            <MaterialIcons name="close" size={16} color="#6B7280" />
          </Pressable>
        )}

        <Pressable 
          className="p-1 rounded-full active:bg-gray-200" 
          accessibilityLabel="Voice Search"
          accessibilityRole="button"
        >
          <MaterialIcons name="mic" size={20} color="#9CA3AF" />
        </Pressable>
      </Animated.View>
    </View>
  );
}
