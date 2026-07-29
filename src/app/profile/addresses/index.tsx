import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useAddresses } from "../../../hooks/useAddresses";

export default function AddressesScreen() {
  const { addresses, isLoading, isError, error, refetch } = useAddresses();

  const handleEditAddress = (id: number | string) => {
    Alert.alert("Edit Address", `Edit functionality for address ID: ${id} will be connected to future mutation API.`);
  };

  const handleDeleteAddress = (id: number | string) => {
    Alert.alert("Delete Address", `Delete functionality for address ID: ${id} will be connected to future mutation API.`);
  };

  const handleSetDefault = (id: number | string) => {
    Alert.alert("Set Default", `Set default address for ID: ${id} will be connected to future mutation API.`);
  };

  const handleAddNewAddress = () => {
    Alert.alert("Add Address", "Add new address functionality will be connected to future mutation API.");
  };

  return (
    <View className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="flex-row items-center bg-white px-4 pt-14 pb-4 border-b border-gray-100 gap-3">
        <Pressable onPress={() => router.back()} className="p-1 active:opacity-70">
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        <Text className="text-lg font-extrabold text-gray-900 flex-1">Saved Addresses</Text>
      </View>

      {/* Body */}
      {isLoading ? (
        <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
          {[1, 2].map((i) => (
            <View key={i} className="bg-white rounded-2xl border border-gray-100 p-4 mb-3 gap-2">
              <View className="flex-row justify-between">
                <View className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
                <View className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
              </View>
              <View className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
              <View className="h-3 w-48 bg-gray-200 rounded animate-pulse" />
              <View className="h-3 w-36 bg-gray-200 rounded animate-pulse" />
            </View>
          ))}
        </ScrollView>
      ) : isError ? (
        <View className="flex-1 items-center justify-center p-6 bg-white">
          <View className="h-16 w-16 rounded-full bg-red-50 items-center justify-center mb-4">
            <MaterialIcons name="error-outline" size={32} color="#EF4444" />
          </View>
          <Text className="text-base font-extrabold text-gray-900 text-center mb-1">
            Failed to Load Addresses
          </Text>
          <Text className="text-xs text-gray-500 text-center mb-6 px-4">
            {error instanceof Error ? error.message : "Unable to retrieve your saved addresses. Please check your network connection."}
          </Text>
          <Pressable
            onPress={() => refetch()}
            className="flex-row items-center gap-2 bg-blue-600 px-6 py-3 rounded-xl active:bg-blue-700"
          >
            <MaterialIcons name="refresh" size={18} color="#FFFFFF" />
            <Text className="text-sm font-bold text-white">Retry</Text>
          </Pressable>
        </View>
      ) : addresses.length === 0 ? (
        <View className="flex-1 items-center justify-center p-6 bg-white">
          <View className="h-20 w-20 rounded-full bg-blue-50 items-center justify-center mb-4">
            <MaterialIcons name="location-off" size={40} color="#2563EB" />
          </View>
          <Text className="text-lg font-extrabold text-gray-900 text-center mb-1">
            No Saved Addresses
          </Text>
          <Text className="text-xs text-gray-500 text-center mb-6 px-6">
            You don't have any delivery addresses saved yet. Add a new address for faster checkout.
          </Text>
          <Pressable
            onPress={handleAddNewAddress}
            className="flex-row items-center gap-2 bg-blue-600 px-6 py-3 rounded-xl active:bg-blue-700"
          >
            <MaterialIcons name="add-location-alt" size={20} color="#FFFFFF" />
            <Text className="text-sm font-bold text-white">Add New Address</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1 p-4" contentContainerClassName="pb-10">
          {addresses.map((addr) => (
            <View key={addr.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-3">
              <View className="flex-row items-start justify-between">
                <View className="flex-row items-center gap-2 mb-1">
                  <View className="bg-blue-50 rounded-lg px-2 py-0.5">
                    <Text className="text-[10px] font-extrabold text-blue-600 uppercase">{addr.label}</Text>
                  </View>
                  {addr.isDefault && (
                    <View className="bg-green-50 rounded-lg px-2 py-0.5">
                      <Text className="text-[10px] font-extrabold text-green-600 uppercase">Default</Text>
                    </View>
                  )}
                </View>
                <View className="flex-row gap-3">
                  <Pressable onPress={() => handleEditAddress(addr.id)} className="active:opacity-70 p-1">
                    <MaterialIcons name="edit" size={18} color="#2563EB" />
                  </Pressable>
                  <Pressable onPress={() => handleDeleteAddress(addr.id)} className="active:opacity-70 p-1">
                    <MaterialIcons name="delete-outline" size={18} color="#EF4444" />
                  </Pressable>
                </View>
              </View>
              <Text className="text-sm font-bold text-gray-800">{addr.fullName}</Text>
              <Text className="text-xs text-gray-500 mt-1">
                {addr.addressLine1}{addr.addressLine2 ? `, ${addr.addressLine2}` : ""}
              </Text>
              <Text className="text-xs text-gray-500">
                {addr.city}, {addr.state} — {addr.pinCode}{addr.country ? `, ${addr.country}` : ""}
              </Text>
              <Text className="text-xs text-gray-400 mt-1">📞 {addr.phone}</Text>
              {!addr.isDefault && (
                <Pressable
                  onPress={() => handleSetDefault(addr.id)}
                  className="mt-3 border border-blue-200 rounded-xl py-2 items-center active:bg-blue-50"
                >
                  <Text className="text-xs font-bold text-blue-600">Set as Default</Text>
                </Pressable>
              )}
            </View>
          ))}

          {/* Add new button */}
          <Pressable
            onPress={handleAddNewAddress}
            className="flex-row items-center justify-center border-2 border-dashed border-blue-200 rounded-2xl py-5 gap-2 active:bg-blue-50 mt-1"
          >
            <MaterialIcons name="add" size={20} color="#2563EB" />
            <Text className="text-sm font-bold text-blue-600">Add New Address</Text>
          </Pressable>
        </ScrollView>
      )}
    </View>
  );
}
