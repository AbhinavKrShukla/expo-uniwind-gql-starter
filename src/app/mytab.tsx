import { Pressable, Text, View } from "react-native";

export default function MyTab() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-100 px-6">
      <Text className="text-2xl font-bold text-blue-600">
        Uniwind is working 🎉
      </Text>

      <Text className="mt-2 text-base text-slate-500">
        If this text is styled, Tailwind classes are being applied.
      </Text>

      <View className="mt-6 w-full rounded-2xl bg-white p-4 shadow-sm">
        <Text className="text-sm font-medium text-slate-700">
          Card component
        </Text>
        <Text className="mt-1 text-sm text-slate-400">
          flex-1, padding, rounded corners, shadow — all Tailwind utilities.
        </Text>
      </View>

      <Pressable className="mt-6 rounded-xl bg-blue-600 px-6 py-3 active:bg-blue-700">
        <Text className="font-semibold text-white">Test Button</Text>
      </Pressable>
    </View>
  );
}
