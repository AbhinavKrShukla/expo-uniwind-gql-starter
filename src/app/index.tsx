import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-100 px-6">
      <Text className="text-2xl font-bold text-blue-600">Home Tab</Text>

      <Text className="mt-2 text-base text-slate-500">
        Uniwind + Expo Router tabs are set up.
      </Text>

      <Link href="/mytab" asChild>
        <Pressable className="mt-6 rounded-xl bg-blue-600 px-6 py-3 active:bg-blue-700">
          <Text className="font-semibold text-white">Test Button</Text>
        </Pressable>
      </Link>

      <Pressable className="mt-6 rounded-xl bg-blue-600 px-6 py-3 active:bg-blue-700">
        <Text className="font-semibold text-white">Test Button</Text>
      </Pressable>
    </View>
  );
}
