import { View } from "react-native";
import { WishlistItem } from "../../types/wishlist";
import ProductCard from "../home/ProductCard";
import { router } from "expo-router";

interface WishlistCardProps {
  item: WishlistItem;
  onRemove: () => void;
}

export default function WishlistCard({ item, onRemove }: WishlistCardProps) {
  return (
    <View style={{ width: "48%" }}>
      <ProductCard
        uid={item.uid}
        image={item.image}
        title={item.name}
        brand={item.brand}
        price={item.price}
        oldPrice={item.oldPrice}
        stock={item.stock}
        isWishlisted={true}
        onToggleWishlist={onRemove}
        onPress={() =>
          router.push({
            pathname: "/products/[uid]",
            params: { uid: item.uid },
          } as any)
        }
      />
    </View>
  );
}
