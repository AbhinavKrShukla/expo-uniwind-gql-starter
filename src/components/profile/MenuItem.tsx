import { View, Text, Pressable, Switch } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";

interface MenuItemProps {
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

export default function MenuItem({
  icon,
  label,
  subtitle,
  badge,
  badgeColor,
  rightText,
  danger,
  showToggle,
  toggleValue,
  onToggle,
  showDot,
  dotColor,
  onPress,
}: MenuItemProps) {
  const handlePress = () => {
    if (showToggle && onToggle) {
      onToggle(!toggleValue);
    } else if (onPress) {
      onPress();
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      className="flex-row items-center px-4 py-3.5 bg-white active:bg-gray-50"
    >
      {/* Left Icon */}
      <View className="h-8 w-8 items-center justify-center mr-3">
        <MaterialIcons
          name={icon as any}
          size={20}
          color={danger ? "#EF4444" : "#777777"}
        />
      </View>

      {/* Text content */}
      <View className="flex-1">
        <Text
          className="text-[13px] font-semibold"
          style={{ color: danger ? "#EF4444" : "#2D2D2D" }}
        >
          {label}
        </Text>
        {subtitle && (
          <Text className="text-[11px] mt-0.5" style={{ color: "#AAAAAA" }}>
            {subtitle}
          </Text>
        )}
      </View>

      {/* Right accessories */}
      {badge && (
        <View
          className="rounded-full px-2.5 py-1 mr-2"
          style={{ backgroundColor: badgeColor || "#FFF0EB" }}
        >
          <Text
            className="text-[10px] font-bold"
            style={{ color: badgeColor === "#E8F5E9" ? "#4CAF50" : "#F05A2B" }}
          >
            {badge}
          </Text>
        </View>
      )}

      {rightText && (
        <Text className="text-[11px] font-medium mr-2" style={{ color: "#AAAAAA" }}>
          {rightText}
        </Text>
      )}

      {showDot && (
        <View className="flex-row items-center mr-2 gap-1">
          <View
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: dotColor || "#4CAF50" }}
          />
          <Text className="text-[11px] font-medium" style={{ color: dotColor || "#4CAF50" }}>
            Online
          </Text>
        </View>
      )}

      {showToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: "#E0E0E0", true: "#F05A2B" }}
          thumbColor="#FFFFFF"
          style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
        />
      ) : (
        !danger && (
          <MaterialIcons name="chevron-right" size={20} color="#CCCCCC" />
        )
      )}
    </Pressable>
  );
}
