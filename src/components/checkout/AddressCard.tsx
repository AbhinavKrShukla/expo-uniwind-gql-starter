import { View, Text, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Address } from "../../types/address";

interface AddressCardProps {
  address: Address | null;
  isLoading?: boolean;
  onChangeAddress: () => void;
  onAddAddress: () => void;
}

export default function AddressCard({
  address,
  isLoading = false,
  onChangeAddress,
  onAddAddress,
}: AddressCardProps) {
  return (
    <View className="bg-white rounded-2xl border border-gray-100 shadow-sm mx-4 mb-3 overflow-hidden">
      {/* Section header */}
      <View className="flex-row items-center px-4 py-3 border-b border-gray-50">
        <MaterialIcons name="location-on" size={18} color="#2563EB" />
        <Text className="flex-1 ml-2 text-sm font-extrabold text-gray-800">Delivery Address</Text>
        {address && !isLoading && (
          <Pressable onPress={onChangeAddress} className="active:opacity-70">
            <Text className="text-xs font-bold text-blue-600">Change</Text>
          </Pressable>
        )}
      </View>

      {isLoading ? (
        <View className="px-4 py-4 gap-2">
          <View className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
          <View className="h-4 w-40 bg-gray-200 rounded animate-pulse" />
          <View className="h-3 w-60 bg-gray-200 rounded animate-pulse" />
        </View>
      ) : address ? (
        <View className="px-4 py-3">
          <View className="flex-row items-center gap-2 mb-1.5">
            <View className="bg-blue-50 rounded-lg px-2 py-0.5">
              <Text className="text-[10px] font-extrabold text-blue-600 uppercase">{address.label}</Text>
            </View>
            {address.isDefault && (
              <View className="bg-green-50 rounded-lg px-2 py-0.5">
                <Text className="text-[10px] font-extrabold text-green-600 uppercase">Default</Text>
              </View>
            )}
          </View>
          <Text className="text-sm font-bold text-gray-900">{address.fullName}</Text>
          <Text className="text-xs text-gray-500 mt-1">
            {address.addressLine1}{address.addressLine2 ? `, ${address.addressLine2}` : ""}
          </Text>
          <Text className="text-xs text-gray-500">
            {address.city}, {address.state} — {address.pinCode}{address.country ? `, ${address.country}` : ""}
          </Text>
          <Text className="text-xs text-gray-400 mt-1">📞 {address.phone}</Text>
        </View>
      ) : (
        <Pressable
          onPress={onAddAddress}
          className="flex-row items-center justify-center py-5 gap-2 active:bg-blue-50"
        >
          <MaterialIcons name="add-location-alt" size={20} color="#2563EB" />
          <Text className="text-sm font-bold text-blue-600">Add Delivery Address</Text>
        </Pressable>
      )}
    </View>
  );
}

