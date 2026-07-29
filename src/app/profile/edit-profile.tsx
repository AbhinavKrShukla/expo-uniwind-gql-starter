import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { MOCK_USER } from "../../types/profile";

export default function EditProfile() {
  const [name, setName] = useState(MOCK_USER.name);
  const [email, setEmail] = useState(MOCK_USER.email);
  const [phone, setPhone] = useState(MOCK_USER.phone);

  return (
    <View className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable onPress={() => router.back()} className="p-1 active:opacity-70">
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">Edit Profile</Text>
      </View>

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        {/* Avatar placeholder */}
        <View className="items-center my-6">
          <View className="h-24 w-24 rounded-full bg-blue-100 items-center justify-center border-4 border-blue-200">
            <Text className="text-4xl font-black text-blue-600">{name.charAt(0)}</Text>
          </View>
          <Pressable className="mt-2 active:opacity-70">
            <Text className="text-sm font-bold text-blue-600">Change Photo</Text>
          </Pressable>
        </View>

        {/* Fields */}
        {[
          { label: "Full Name", value: name, setter: setName, icon: "person" },
          { label: "Email Address", value: email, setter: setEmail, icon: "email" },
          { label: "Mobile Number", value: phone, setter: setPhone, icon: "phone" },
        ].map(({ label, value, setter, icon }) => (
          <View key={label} className="mb-4">
            <Text className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-2">{label}</Text>
            <View className="flex-row items-center bg-white border border-gray-200 rounded-xl px-4 py-3.5 gap-3">
              <MaterialIcons name={icon as any} size={18} color="#9CA3AF" />
              <TextInput
                value={value}
                onChangeText={setter}
                className="flex-1 text-sm font-semibold text-gray-800"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>
        ))}

        <Pressable className="bg-blue-600 rounded-2xl py-4 items-center mt-2 active:bg-blue-700 shadow-sm">
          <Text className="text-sm font-bold text-white">Save Changes</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
