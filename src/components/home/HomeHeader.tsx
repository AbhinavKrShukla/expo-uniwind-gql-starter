import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface HomeHeaderProps {
  location?: string;
  onAddressPress?: () => void;
  onNotificationPress?: () => void;
  unreadNotifications?: boolean;
}

export default function HomeHeader({
  location = "Ranchi 834001",
  onAddressPress,
  onNotificationPress,
  unreadNotifications = true,
}: HomeHeaderProps) {
  return (
    /* Compact Location Header */
<View className="mt-2 flex-row items-center justify-between px-2 mr-3 ">
  <Pressable
    onPress={onAddressPress}
    className="flex-1 flex-row items-center"
  >
    <MaterialIcons name="location-on" size={18} color="#2874F0" />

    <View className="ml-1 flex-row items-center flex-1">
      <Text
        numberOfLines={1}
        className="text-[14px] font-semibold text-gray-900"
      >
        Deliver to {location}
      </Text>

      <MaterialIcons
        name="keyboard-arrow-down"
        size={18}
        color="#6B7280"
      />
    </View>
  </Pressable>

  <Pressable
    onPress={onNotificationPress}
    className="relative ml-3"
  >
    <MaterialIcons
      name="notifications-none"
      size={26}
      color="#1F2937"
    />

    {unreadNotifications && (
      <View className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-red-500" />
    )}
  </Pressable>
</View>
  );
}
