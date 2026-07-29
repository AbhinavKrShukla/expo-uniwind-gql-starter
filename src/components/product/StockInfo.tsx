import { Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface StockInfoProps {
  stock: number;
}

export default function StockInfo({ stock }: StockInfoProps) {
  // Only show stock availability if stock is less than 10
  if (stock >= 10) return null;

  const isOutOfStock = stock <= 0;

  return (
    <View
      className={`mt-4 flex-row items-center p-3.5 rounded-xl border ${
        isOutOfStock
          ? "bg-red-50/60 border-red-100"
          : "bg-amber-50/60 border-amber-100"
      }`}
    >
      <MaterialIcons
        name={isOutOfStock ? "error-outline" : "local-fire-department"}
        size={18}
        color={isOutOfStock ? "#EF4444" : "#D97706"}
      />
      <Text
        className={`ml-2 text-sm font-semibold tracking-wide ${
          isOutOfStock ? "text-red-700" : "text-amber-800"
        }`}
      >
        {isOutOfStock ? "Out of Stock" : `Hurry, Only ${stock} left!`}
      </Text>
    </View>
  );
}
