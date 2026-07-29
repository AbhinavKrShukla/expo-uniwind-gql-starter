import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { GestureHandlerRootView, Swipeable } from "react-native-gesture-handler";
import { MOCK_NOTIFICATIONS, Notification, NotificationType } from "../../../types/profile";

const TYPE_CONFIG: Record<NotificationType, { icon: string; color: string; bg: string }> = {
  order:  { icon: "local-shipping", color: "#2563EB", bg: "#EFF6FF" },
  offer:  { icon: "local-offer",    color: "#D97706", bg: "#FEF3C7" },
  promo:  { icon: "campaign",       color: "#7C3AED", bg: "#F5F3FF" },
  system: { icon: "info",           color: "#6B7280", bg: "#F9FAFB" },
};

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(() => MOCK_NOTIFICATIONS);

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const renderRightActions = (id: string) => {
    return (
      <Pressable
        onPress={() => handleDelete(id)}
        className="bg-red-500 justify-center items-center w-20 rounded-2xl ml-3 mb-3 shadow-sm active:bg-red-600"
        accessibilityLabel="Delete notification"
        accessibilityRole="button"
      >
        <MaterialIcons name="delete-outline" size={24} color="white" />
        <Text className="text-[10px] text-white font-extrabold uppercase mt-1">Delete</Text>
      </Pressable>
    );
  };

  return (
    <GestureHandlerRootView className="flex-1 ">
      <View className="flex-1 bg-slate-50">
        {/* Sticky Header with Clear All */}
        <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
          <Pressable 
            onPress={() => router.back()} 
            className="p-1 active:opacity-70 rounded-full"
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
          </Pressable>
          
          <Text className="text-lg font-extrabold text-gray-900 flex-1">Notifications</Text>
          
          {notifications.length > 0 && (
            <Pressable
              onPress={handleClearAll}
              className="px-3.5 py-1.5 rounded-full bg-red-50 active:bg-red-100 active:scale-95 transition-all"
              accessibilityLabel="Clear all notifications"
              accessibilityRole="button"
            >
              <Text className="text-xs font-bold text-red-500">Clear All</Text>
            </Pressable>
          )}
        </View>

        {/* Scrollable Notifications View */}
        <ScrollView 
          showsVerticalScrollIndicator={false} 
          className="flex-1 p-4" 
          contentContainerClassName="pb-10"
        >
          {notifications.length === 0 ? (
            <View className="items-center pt-24">
              <View className="h-20 w-20 rounded-full bg-white border border-gray-100 items-center justify-center shadow-sm mb-4">
                <MaterialIcons name="notifications-none" size={40} color="#9CA3AF" />
              </View>
              <Text className="text-lg font-bold text-gray-800">No Notifications</Text>
              <Text className="text-sm text-gray-400 mt-1 text-center max-w-[240px]">
                You have caught up with all updates. Check back later for news!
              </Text>
            </View>
          ) : (
            notifications.map((n) => {
              const cfg = TYPE_CONFIG[n.type];
              return (
                <Swipeable
                  key={n.id}
                  renderRightActions={() => renderRightActions(n.id)}
                  friction={2}
                  rightThreshold={40}
                >
                  <Pressable
                    onPress={() => handleToggleRead(n.id)}
                    className={`bg-white rounded-2xl border shadow-sm p-4 flex-row gap-3 mb-3 active:bg-slate-50/50 ${
                      !n.isRead ? "border-blue-100" : "border-gray-100"
                    }`}
                    accessibilityLabel={`Notification: ${n.title}`}
                    accessibilityRole="button"
                  >
                    {/* Icon container */}
                    <View 
                      className="h-10 w-10 rounded-full items-center justify-center shadow-inner" 
                      style={{ backgroundColor: cfg.bg }}
                    >
                      <MaterialIcons name={cfg.icon as any} size={20} color={cfg.color} />
                    </View>

                    {/* Details content */}
                    <View className="flex-1">
                      <View className="flex-row items-center justify-between">
                        <Text className="text-sm font-bold text-gray-800">{n.title}</Text>
                        <Text className="text-[10px] text-gray-400">{n.date}</Text>
                      </View>
                      <Text className="text-xs text-gray-500 mt-1 leading-relaxed" numberOfLines={2}>
                        {n.body}
                      </Text>
                    </View>

                    {/* Blue read indicator */}
                    {!n.isRead && (
                      <View className="h-2.5 w-2.5 rounded-full bg-blue-600 mt-1 shadow-sm animate-pulse" />
                    )}
                    <Pressable
                      onPress={() => handleDelete(n.id)}
                      className="p-1 rounded-full active:bg-red-100"
                      accessibilityLabel={`Delete notification ${n.title}`}
                      accessibilityRole="button"
                    >
                      <MaterialIcons name="close" size={20} color="#EF4444" />
                    </Pressable>
                  </Pressable>
                </Swipeable>
              );
            })
          )}
        </ScrollView>
      </View>
    </GestureHandlerRootView>
  );
}
