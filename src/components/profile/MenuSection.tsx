import { View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import MenuItem from "./MenuItem";

interface MenuSectionItem {
  icon: string;
  label: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
  rightText?: string;
  danger?: boolean;
  showToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (value: boolean) => void;
  showDot?: boolean;
  dotColor?: string;
  onPress: () => void;
}

interface MenuSectionProps {
  title: string;
  titleIcon?: string;
  items: MenuSectionItem[];
}

export default function MenuSection({ title, titleIcon, items }: MenuSectionProps) {
  return (
    <View className="mx-4 mb-4">
      <View
        className="rounded-2xl overflow-hidden bg-white"
        style={{ elevation: 1 }}
      >
        {/* Section Header */}
        <View className="flex-row items-center px-4 pt-4 pb-3">
          {titleIcon && (
            <View
              className="h-7 w-7 rounded-lg items-center justify-center mr-2.5"
              style={{ backgroundColor: "#FFF0EB" }}
            >
              <MaterialIcons name={titleIcon as any} size={16} color="#F05A2B" />
            </View>
          )}
          <Text className="text-[14px] font-bold" style={{ color: "#2D2D2D" }}>
            {title}
          </Text>
        </View>

        {/* Divider below header */}
        <View className="h-px mx-4" style={{ backgroundColor: "#F0F0F0" }} />

        {/* Items */}
        {items.map((item, index) => (
          <View key={index}>
            <MenuItem {...item} />
            {index < items.length - 1 && (
              <View className="h-px ml-14 mr-4" style={{ backgroundColor: "#F5F5F5" }} />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}
