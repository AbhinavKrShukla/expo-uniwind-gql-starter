import { View, Text, TextInput } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface OrderNotesProps {
  value: string;
  onChange: (text: string) => void;
}

const SUGGESTIONS = ["Leave at the gate", "Call before delivery", "Deliver after 6 PM"];

export default function OrderNotes({ value, onChange }: OrderNotesProps) {
  return (
    <View className="bg-white rounded-2xl border border-gray-100 shadow-sm mx-4 mb-3 overflow-hidden">
      <View className="flex-row items-center px-4 py-3 border-b border-gray-50">
        <MaterialIcons name="sticky-note-2" size={18} color="#2563EB" />
        <Text className="flex-1 ml-2 text-sm font-extrabold text-gray-800">Delivery Notes</Text>
        <Text className="text-[10px] text-gray-400">Optional</Text>
      </View>

      <View className="px-4 py-3">
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder="Leave a note for the delivery partner..."
          placeholderTextColor="#9CA3AF"
          multiline
          numberOfLines={3}
          maxLength={200}
          className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm text-gray-700 min-h-[80px]"
          style={{ textAlignVertical: "top" }}
        />
        {/* Quick suggestions */}
        <View className="flex-row flex-wrap gap-2 mt-3">
          {SUGGESTIONS.map((s) => (
            <Text
              key={s}
              onPress={() => onChange(s)}
              className="text-[11px] font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-3 py-1.5"
            >
              {s}
            </Text>
          ))}
        </View>
        <Text className="text-[10px] text-gray-400 text-right mt-2">{value.length}/200</Text>
      </View>
    </View>
  );
}
