import { MaterialIcons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { useCart } from "../../context/CartContext";
import { GET_HOME_PRODUCTS } from "../../graphql/home";
import { GQLProductsConnectionResponse } from "../../hooks/useHome";
import { useWishlist } from "../../hooks/useWishlist";

// Subcomponents
import ProductActions from "../../components/product/ProductActions";
import ProductDescription from "../../components/product/ProductDescription";
import ProductGallery from "../../components/product/ProductGallery";
import ProductInfo from "../../components/product/ProductInfo";
import RecommendedProducts from "../../components/product/RecommendedProducts";
import SimilarProducts from "../../components/product/SimilarProducts";
import SpecificationsBottomSheet from "../../components/product/SpecificationsBottomSheet";
import StockInfo from "../../components/product/StockInfo";
import VariantSelector from "../../components/product/VariantSelector";

// GraphQL Utilities
import { ProductByUidResponse } from "../../types/post";
import { graphqlRequest } from "../../utils/graphql-client";

const GET_POSTS = /* GraphQL */ `
query MyQuery($uid: String!) {
  productByUid(uid: $uid) {
    originalPrice
    discountedPrice
    stock
    uid
    additionalDetails
    product {
      brand {
        name
        slug
      }
      category {
        name
        slug
      }
      canBeReplaced
      name
      description
      createdAt
      details
      isActive
      id
      variants {
        id
        uid
        images {
          image {
            url
          }
        }
        name
      }
    }
  }
}
`;

type PostsResponse = ProductByUidResponse;

// Base domain for dynamic relative image URLs
const BASE_URL = "https://picksystores.com";

const getImageUrl = (url?: string) => {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${BASE_URL}${url}`;
};

// Fallbacks for layout
const fallbackImages = [
  "https://picksystores.com/media/products/images/1000063899.jpg",
];

export default function Product() {
  const { uid } = useLocalSearchParams<{ uid: string }>();
  const activeUid = uid || "1771572032-Wk0wFrU1";

  const { data, isLoading, error } = useQuery({
    queryKey: ["posts", activeUid],
    queryFn: () => graphqlRequest<PostsResponse>(GET_POSTS, { uid: activeUid }),
  });

  const [expanded, setExpanded] = useState(false);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { isProductWishlisted, toggleProductWishlist } = useWishlist();
  const scrollViewRef = useRef<ScrollView>(null);

  // Scroll to top and reset variant/image selections when active product changes
  useEffect(() => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    const timer = setTimeout(() => {
      setSelectedImageIndex(0);
      setSelectedVariantIndex(0);
    }, 0);
    return () => clearTimeout(timer);
  }, [activeUid]);

  const {
    cartItems,
    isUpdating,
    updateQuantity,
    toast,
    clearToast,
    simulateFailure,
    setSimulateFailure,
  } = useCart();

  const productData = data?.productByUid;
  const product = productData?.product;
  const variants = product?.variants || [];
  const activeVariant = variants[selectedVariantIndex] || variants[0];
  const productUid = productData?.uid;

  // Resolve images based on the active variant
  const variantImages = activeVariant?.images?.map((img) => img.image?.url).filter(Boolean) as string[] || [];
  const images = variantImages.length > 0 
    ? variantImages.map(url => getImageUrl(url)) 
    : fallbackImages;

  // Dynamic Similar Products Query (matching category)
  const categorySlug = product?.category?.slug;
  const similarQuery = useQuery({
    queryKey: ["similar_products", categorySlug],
    queryFn: () =>
      graphqlRequest<GQLProductsConnectionResponse>(GET_HOME_PRODUCTS, {
        filters: { categorySlug },
        sortBy: "DEFAULT",
        limit: 5,
        offset: 0,
      }),
    enabled: !!categorySlug,
  });

  // Dynamic Recommended Products Query (matching brand)
  const brandSlug = product?.brand?.slug;
  const recommendedQuery = useQuery({
    queryKey: ["recommended_products", brandSlug],
    queryFn: () =>
      graphqlRequest<GQLProductsConnectionResponse>(GET_HOME_PRODUCTS, {
        filters: { brandSlugs: brandSlug ? [brandSlug] : [] },
        sortBy: "DEFAULT",
        limit: 5,
        offset: 0,
      }),
    enabled: !!brandSlug,
  });

  // Map similar products GQL response to ProductCard props format
  const similarProducts = similarQuery.data?.products?.items.map(item => ({
    id: item.uid,
    image: getImageUrl(item.images?.[0]?.image?.url),
    title: item.name,
    price: parseFloat(item.discountedPrice || item.originalPrice) || 0,
    oldPrice: parseFloat(item.originalPrice) || 0,
    rating: 4.8,
    delivery: "2 Days",
    bestseller: parseFloat(item.originalPrice) > parseFloat(item.discountedPrice || item.originalPrice),
  })) || [];

  // Map recommended products GQL response to ProductCard props format
  const recommendedProducts = recommendedQuery.data?.products?.items.map(item => ({
    id: item.uid,
    image: getImageUrl(item.images?.[0]?.image?.url),
    title: item.name,
    price: parseFloat(item.discountedPrice || item.originalPrice) || 0,
    oldPrice: parseFloat(item.originalPrice) || 0,
    rating: 4.7,
    delivery: "Next Day",
    bestseller: parseFloat(item.originalPrice) > parseFloat(item.discountedPrice || item.originalPrice),
  })) || [];

  const handleToggleWishlist = async () => {
    if (!productUid) return;
    const price = parseFloat(productData?.discountedPrice || productData?.originalPrice || "0") || 0;
    const oldPriceVal = parseFloat(productData?.originalPrice || "0") || 0;
    await toggleProductWishlist(productUid, {
      name: product?.name || "",
      brand: product?.brand?.name || "Picksy",
      image: images[0] || "",
      price,
      oldPrice: oldPriceVal > price ? oldPriceVal : undefined,
      stock: productData?.stock || 0,
    });
  };

  const cartItem = cartItems[productUid || ""];
  const quantity = cartItem?.quantity || 0;

  const handleIncrease = () => {
    if (!productUid) return;
    updateQuantity(productUid, quantity + 1, {
      price: discountedPrice,
      title: product?.name || "Product",
      image: images[0] || fallbackImages[0],
      stock: productData?.stock || 0,
    });
  };

  const handleDecrease = () => {
    if (!productUid) return;
    updateQuantity(productUid, quantity - 1, {
      price: discountedPrice,
      title: product?.name || "Product",
      image: images[0] || fallbackImages[0],
      stock: productData?.stock || 0,
    });
  };

  const handleBuyNow = async () => {
    if (!productUid) return;
    // Add to cart with quantity 1 if it's not already in the cart
    if (quantity === 0) {
      await updateQuantity(productUid, 1, {
        price: discountedPrice,
        title: product?.name || "Product",
        image: images[0] || fallbackImages[0],
        stock: productData?.stock || 0,
      });
    }
    // Route directly to checkout
    router.push("/checkout" as any);
  };

  const handleProductPress = (newUid: string) => {
    router.push({
      pathname: "/products/[uid]",
      params: { uid: newUid },
    } as any);
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (error || !productData) {
    console.log("GraphQL error:", error);
    return (
      <View className="flex-1 items-center justify-center bg-white p-6">
        <MaterialIcons name="error-outline" size={48} color="#EF4444" />
        <Text className="mt-4 text-center text-lg font-semibold text-gray-800">
          Failed to load product details
        </Text>
        <Text className="mt-2 text-center text-sm text-gray-500">
          {error ? String(error) : "Product not found."}
        </Text>
      </View>
    );
  }

  // Calculate pricing values
  const originalPrice = parseFloat(productData.originalPrice) || 0;
  const discountedPrice = parseFloat(productData.discountedPrice || productData.originalPrice) || 0;
  const hasDiscount = discountedPrice < originalPrice;
  const discountPercent = hasDiscount ? Math.round(((originalPrice - discountedPrice) / originalPrice) * 100) : 0;

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        ref={scrollViewRef}
        className="flex-1"
        contentContainerClassName="px-4 py-6"
        showsVerticalScrollIndicator={false}
      >
        <ProductGallery
          images={images}
          selectedImageIndex={selectedImageIndex}
          onSelectImage={setSelectedImageIndex}
          fallbackImage={fallbackImages[0]}
          isWishlisted={productUid ? isProductWishlisted(productUid) : false}
          onToggleWishlist={handleToggleWishlist}
        />

        <ProductInfo
          brandName={product?.brand?.name}
          productName={product?.name}
          discountedPrice={discountedPrice}
          originalPrice={originalPrice}
          hasDiscount={hasDiscount}
          discountPercent={discountPercent}
        />

        <VariantSelector
          variants={variants}
          selectedVariantIndex={selectedVariantIndex}
          onSelectVariant={(idx) => {
            setSelectedVariantIndex(idx);
            setSelectedImageIndex(0);
          }}
        />

        <StockInfo stock={productData.stock} />

        <ProductActions
          quantity={quantity}
          stock={productData.stock}
          isUpdating={isUpdating}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onBuyNow={handleBuyNow}
        />

        {/* Simulating Error Toggle (for testing rollback & toast) */}
        {/* <View className="mt-5 flex-row justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
          <View className="flex-1 pr-4">
            <Text className="text-sm font-bold text-slate-800">Simulate Network Failure</Text>
            <Text className="text-xs text-slate-400 mt-0.5">Toggle to test state rollback & error toast notifications</Text>
          </View>
          <Pressable
            onPress={() => setSimulateFailure(!simulateFailure)}
            className={`w-12 h-6 rounded-full p-0.5 justify-center ${
              simulateFailure ? "bg-red-500 items-end" : "bg-gray-300 items-start"
            }`}
          >
            <View className="w-5 h-5 rounded-full bg-white shadow-sm" />
          </Pressable>
        </View> */}

        {/* ========================= Trust Badges ========================= */}
        <View className="mt-8 pt-6">
          <View className="flex-row justify-between">
            <View className="items-center flex-1">
              <MaterialIcons name="local-shipping" size={24} color="#2563EB" />
              <Text className="mt-2 text-center text-xs text-gray-700 font-medium">
                Free Shipping
              </Text>
            </View>

            <View className="items-center flex-1">
              <MaterialIcons
                name={product?.canBeReplaced ? "published-with-changes" : "verified-user"}
                size={24}
                color="#2563EB"
              />
              <Text className="mt-2 text-center text-xs text-gray-700 font-medium">
                {product?.canBeReplaced ? "Easy Replacement" : "100% Genuine"}
              </Text>
            </View>

            <View className="items-center flex-1">
              <MaterialIcons name="security" size={24} color="#2563EB" />
              <Text className="mt-2 text-center text-xs text-gray-700 font-medium">
                Secure Checkout
              </Text>
            </View>
          </View>
        </View>

        <ProductDescription
          description={product?.description}
          expanded={expanded}
          onToggleExpand={() => setExpanded(!expanded)}
        />

        <SpecificationsBottomSheet details={product?.details} />

        <RecommendedProducts products={recommendedProducts} onProductPress={handleProductPress} />

        <SimilarProducts products={similarProducts} onProductPress={handleProductPress} />
      </ScrollView>

      {/* Floating Toast Notification */}
      {toast && (
        <View className="absolute bottom-6 left-6 right-6 z-50 flex-row items-center bg-slate-900/95 px-4 py-3.5 rounded-xl shadow-lg border border-slate-800">
          <MaterialIcons
            name={
              toast.type === "error"
                ? "error-outline"
                : toast.type === "warning"
                ? "warning"
                : "check-circle-outline"
            }
            size={22}
            color={
              toast.type === "error"
                ? "#EF4444"
                : toast.type === "warning"
                ? "#F59E0B"
                : "#10B981"
            }
          />
          <Text className="flex-1 ml-3 text-sm font-semibold text-white">
            {toast.message}
          </Text>
          <Pressable onPress={clearToast} className="p-1">
            <MaterialIcons name="close" size={18} color="#9CA3AF" />
          </Pressable>
        </View>
      )}
    </View>
  );
}
