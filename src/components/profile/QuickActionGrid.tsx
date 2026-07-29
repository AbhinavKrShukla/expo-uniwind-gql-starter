import { View } from "react-native";
import QuickActionCard from "./QuickActionCard";

interface QuickAction {
  icon: string;
  label: string;
  badge?: number;
  onPress: () => void;
}

interface QuickActionGridProps {
  actions: QuickAction[];
}

export default function QuickActionGrid({ actions }: QuickActionGridProps) {
  // Chunk into rows of 3
  const rows: QuickAction[][] = [];
  for (let i = 0; i < actions.length; i += 3) {
    rows.push(actions.slice(i, i + 3));
  }

  return (
    <View className="px-4 py-4 gap-3">
      {rows.map((row, ri) => (
        <View key={ri} className="flex-row gap-3">
          {row.map((action, ci) => (
            <QuickActionCard key={ci} {...action} />
          ))}
          {/* Fill empty cells so last row aligns left */}
          {row.length < 3 &&
            Array(3 - row.length)
              .fill(null)
              .map((_, i) => <View key={`empty_${i}`} className="flex-1" />)}
        </View>
      ))}
    </View>
  );
}
