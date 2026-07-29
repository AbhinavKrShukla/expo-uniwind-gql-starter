import { MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { View, Text, Modal, Pressable, ScrollView } from "react-native";

interface SpecificationDetail {
  attribute: string;
  value: string;
}

interface SpecificationsBottomSheetProps {
  details?: SpecificationDetail[];
}

export default function SpecificationsBottomSheet({ details }: SpecificationsBottomSheetProps) {
  const [modalVisible, setModalVisible] = useState(false);

  if (!details || details.length === 0) return null;

  return (
    <View className="mt-8 pt-6 border-t border-gray-100">
      <View className="flex-row items-center justify-between mb-4 px-1">
        <Text className="text-lg font-bold text-gray-900">
          Specifications
        </Text>
        <Pressable onPress={() => setModalVisible(true)} className="px-2 py-1">
          <Text className="text-sm font-semibold text-blue-600">View All</Text>
        </Pressable>
      </View>
      
      {/* Preview showing only up to 4 items and clamping multi-line values */}
      <View className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        {details.slice(0, 4).map((detail, idx) => (
          <View
            key={idx}
            className={`flex-row items-start px-4 py-4 ${
              idx !== Math.min(details.length, 4) - 1 ? "border-b border-gray-100" : ""
            }`}
          >
            <Text className="text-sm font-medium text-gray-500 w-[40%] pr-3 capitalize mt-0.5">
              {detail.attribute}
            </Text>
            <Text 
              className="text-sm font-medium text-gray-800 flex-1 leading-5"
              numberOfLines={2}
            >
              {detail.value}
            </Text>
          </View>
        ))}
      </View>

      {/* The Bottom Sheet Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-white rounded-t-3xl max-h-[85%] w-full overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <View className="flex-row items-center justify-between px-6 py-5 border-b border-gray-100">
              <Text className="text-xl font-bold text-gray-900">
                All Specifications
              </Text>
              <Pressable 
                onPress={() => setModalVisible(false)}
                className="bg-gray-100 p-2 rounded-full"
              >
                <MaterialIcons name="close" size={20} color="#374151" />
              </Pressable>
            </View>

            {/* Scrollable Expanded Content */}
            <ScrollView 
              className="px-4 pt-2"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 40 }}
            >
              {details.map((detail, idx) => (
                <View
                  key={idx}
                  className={`flex-row px-2 py-4 ${
                    idx !== details.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <Text className="text-sm font-medium text-gray-500 w-[35%] pr-4 capitalize mt-0.5">
                    {detail.attribute}
                  </Text>
                  <Text className="text-sm font-medium text-gray-900 flex-1 leading-6">
                    {detail.value}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}
