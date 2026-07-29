import { Pressable, Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface QuickActionCardProps {
  icon: string;
  label: string;
  badge?: number;
  onPress: () => void;
}

export default function QuickActionCard({ icon, label, badge, onPress }: QuickActionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-1 items-center justify-center py-5 bg-white rounded-2xl border border-gray-100 active:bg-slate-50 shadow-sm relative"
    >
      {badge !== undefined && badge > 0 && (
        <View className="absolute right-3 top-3 min-w-[18px] h-[18px] items-center justify-center rounded-full bg-blue-600 px-1">
          <Text className="text-[9px] font-black text-white">{badge}</Text>
        </View>
      )}
      <MaterialIcons name={icon as any} size={26} color="#2563EB" />
      <Text className="mt-2 text-[11px] font-bold text-gray-700 text-center">{label}</Text>
    </Pressable>
  );
}
