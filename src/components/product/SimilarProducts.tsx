import { ScrollView } from "react-native";
import ProductSection from "./ProductSection";
import ProductCard, { ProductCardProps } from "./ProductCard";

export interface SimilarProductItem extends ProductCardProps {
  id: string;
}

interface SimilarProductsProps {
  products: SimilarProductItem[];
  onProductPress?: (uid: string) => void;
}

export default function SimilarProducts({ products, onProductPress }: SimilarProductsProps) {
  if (!products || products.length === 0) return null;

  return (
    <ProductSection title="Similar Products">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="pb-4"
      >
        {products.map((p) => (
          <ProductCard
            key={p.id}
            image={p.image}
            title={p.title}
            price={p.price}
            oldPrice={p.oldPrice}
            rating={p.rating}
            delivery={p.delivery}
            bestseller={p.bestseller}
            onPress={() => onProductPress?.(p.id)}
          />
        ))}
      </ScrollView>
    </ProductSection>
  );
}
