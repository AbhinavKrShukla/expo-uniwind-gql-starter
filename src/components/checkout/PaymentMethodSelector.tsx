import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { PaymentMethod } from "../../types/checkout";

interface PaymentMethodSelectorProps {
  methods: PaymentMethod[];
  selected: PaymentMethod | null;
  onSelect: (method: PaymentMethod) => void;
}

export default function PaymentMethodSelector({
  methods,
  selected,
  onSelect,
}: PaymentMethodSelectorProps) {
  return (
    <View className="bg-white rounded-2xl border border-gray-100 shadow-sm mx-4 mb-3 overflow-hidden">
      <View className="flex-row items-center px-4 py-3 border-b border-gray-50">
        <MaterialIcons name="payment" size={18} color="#2563EB" />
        <Text className="flex-1 ml-2 text-sm font-extrabold text-gray-800">Payment Method</Text>
      </View>

      <View>
        {methods.map((method, index) => {
          const isSelected = selected?.id === method.id;
          return (
            <View key={method.id}>
              <Pressable
                onPress={() => onSelect(method)}
                className={`flex-row items-center px-4 py-3.5 active:bg-slate-50 ${isSelected ? "bg-blue-50/40" : ""}`}
              >
                {/* Radio circle */}
                <View className={`h-5 w-5 rounded-full border-2 items-center justify-center mr-3 ${isSelected ? "border-blue-600" : "border-gray-300"}`}>
                  {isSelected && <View className="h-2.5 w-2.5 rounded-full bg-blue-600" />}
                </View>

                {/* Icon */}
                <View className={`h-9 w-9 rounded-xl items-center justify-center mr-3 ${isSelected ? "bg-blue-100" : "bg-slate-50"}`}>
                  <MaterialIcons name={method.icon as any} size={18} color={isSelected ? "#2563EB" : "#6B7280"} />
                </View>

                {/* Label */}
                <View className="flex-1">
                  <Text className={`text-sm font-semibold ${isSelected ? "text-blue-700" : "text-gray-800"}`}>
                    {method.label}
                  </Text>
                  <Text className="text-[10px] text-gray-400 mt-0.5">{method.subtitle}</Text>
                </View>
              </Pressable>
              {index < methods.length - 1 && (
                <View className="h-px bg-gray-50 ml-16" />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
