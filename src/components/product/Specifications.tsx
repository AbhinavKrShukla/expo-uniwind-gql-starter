import { ScrollView, Text, View } from "react-native";

interface SpecificationDetail {
  attribute: string;
  value: string;
}

interface SpecificationsProps {
  details?: SpecificationDetail[];
}

export default function Specifications({ details }: SpecificationsProps) {
  if (!details || details.length === 0) return null;

  return (
    <View className="mt-8 pt-6">
      <Text className="text-lg font-bold text-gray-900 mb-4 px-1">
        Specifications
      </Text>
      
      <View className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <ScrollView 
          className="max-h-72" 
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={true}
        >
          {details.map((detail, idx) => (
            <View
              key={idx}
              className={`flex-row items-start px-4 py-4 ${
                idx !== details.length - 1 ? "border-b border-gray-100" : ""
              }`}
            >
              <Text className="text-sm font-medium text-gray-500 w-[40%] pr-3 capitalize mt-0.5">
                {detail.attribute}
              </Text>
              <Text className="text-sm font-medium text-gray-800 flex-1 leading-5">
                {detail.value}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
