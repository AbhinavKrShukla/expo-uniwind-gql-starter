import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, Switch, Text, View } from "react-native";

export default function Settings() {
  const [orderNotifs, setOrderNotifs] = useState(true);
  const [promoNotifs, setPromoNotifs] = useState(false);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => console.log("Logout") },
    ]);
  };

  return (
    <View className="flex-1 bg-slate-50">
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable onPress={() => router.back()} className="p-1 active:opacity-70">
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 p-4" contentContainerClassName="pb-10">
        {/* Notifications */}
        <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">Notifications</Text>
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-4">
          {[
            { label: "Order Updates", sub: "Delivery & status alerts", value: orderNotifs, onToggle: setOrderNotifs },
            { label: "Offers & Deals", sub: "Promotions & discounts", value: promoNotifs, onToggle: setPromoNotifs },
          ].map((item, i, arr) => (
            <View key={item.label}>
              <View className="flex-row items-center px-4 py-3.5">
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-gray-800">{item.label}</Text>
                  <Text className="text-xs text-gray-400 mt-0.5">{item.sub}</Text>
                </View>
                <Switch
                  value={item.value}
                  onValueChange={item.onToggle}
                  trackColor={{ false: "#E2E8F0", true: "#BFDBFE" }}
                  thumbColor={item.value ? "#2563EB" : "#94A3B8"}
                />
              </View>
              {i < arr.length - 1 && <View className="h-px bg-gray-100 ml-4" />}
            </View>
          ))}
        </View>

        {/* Legal */}
        <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-3">Legal</Text>
        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-4">
          {[
            { label: "Privacy Policy",     icon: "privacy-tip" },
            { label: "Terms & Conditions", icon: "description" },
            { label: "About Picksy",       icon: "info" },
          ].map((item, i, arr) => (
            <View key={item.label}>
              <Pressable className="flex-row items-center px-4 py-3.5 active:bg-slate-50">
                <MaterialIcons name={item.icon as any} size={18} color="#2563EB" style={{ marginRight: 12 }} />
                <Text className="flex-1 text-sm font-semibold text-gray-800">{item.label}</Text>
                <MaterialIcons name="chevron-right" size={18} color="#CBD5E1" />
              </Pressable>
              {i < arr.length - 1 && <View className="h-px bg-gray-100 ml-12" />}
            </View>
          ))}
        </View>

        {/* App version */}
        <Text className="text-xs text-center text-gray-400 mb-6">Picksy Stores v1.0.0</Text>

        {/* Logout */}
        <Pressable
          onPress={handleLogout}
          className="flex-row items-center justify-center bg-red-50 border border-red-100 rounded-2xl py-4 gap-2 active:bg-red-100"
        >
          <MaterialIcons name="logout" size={18} color="#EF4444" />
          <Text className="text-sm font-bold text-red-500">Logout</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
