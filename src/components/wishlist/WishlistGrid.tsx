import { ScrollView, View } from "react-native";
import { WishlistItem } from "../../types/wishlist";
import WishlistCard from "./WishlistCard";

interface WishlistGridProps {
  items: WishlistItem[];
  onRemoveItem: (uid: string) => void;
}

export default function WishlistGrid({ items, onRemoveItem }: WishlistGridProps) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 p-4"
      contentContainerClassName="pb-10"
    >
      <View className="flex-row flex-wrap justify-between gap-y-4">
        {items.map((item) => (
          <WishlistCard
            key={item.uid}
            item={item}
            onRemove={() => onRemoveItem(item.uid)}
          />
        ))}
      </View>
    </ScrollView>
  );
}
