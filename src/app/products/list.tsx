import { MaterialIcons } from "@expo/vector-icons";
import { useInfiniteQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";
import ProductCard from "../../components/home/ProductCard";
import NoResults from "../../components/search/NoResults";
import { GET_HOME_PRODUCTS } from "../../graphql/home";
import { GQLProductsConnectionResponse } from "../../hooks/useHome";
import { useWishlist } from "../../hooks/useWishlist";
import { graphqlRequest } from "../../utils/graphql-client";

export default function ProductListScreen() {
  const { categorySlug, subcategorySlug, brandSlug, searchQuery, title } = useLocalSearchParams<{
    categorySlug?: string;
    subcategorySlug?: string;
    brandSlug?: string;
    searchQuery?: string;
    title?: string;
  }>();

  const filterTitle = title || searchQuery || subcategorySlug || categorySlug || brandSlug || "Products Catalog";
  const { isProductWishlisted, toggleProductWishlist } = useWishlist();

  // Query products list with full infinite pagination support
  const {
    data,
    isLoading,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["products_list", categorySlug, subcategorySlug, brandSlug],
    initialPageParam: 0,
    queryFn: ({ pageParam = 0 }) => {
      const filters: any = {};
      if (categorySlug) filters.categorySlug = categorySlug;
      if (subcategorySlug) filters.subcategorySlug = subcategorySlug;
      if (brandSlug) filters.brandSlugs = [brandSlug];

      return graphqlRequest<GQLProductsConnectionResponse>(GET_HOME_PRODUCTS, {
        filters: Object.keys(filters).length > 0 ? filters : undefined,
        sortBy: "DEFAULT",
        limit: 20, // Page size
        offset: pageParam,
      });
    },
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = allPages.reduce((acc, page) => acc + (page?.products?.items?.length || 0), 0);
      if (lastPage?.products?.hasNextPage && loadedCount < lastPage?.products?.totalCount) {
        return loadedCount; // Offset for next pageParam
      }
      return undefined;
    },
  });

  const rawItems = data?.pages.flatMap((page) => page?.products?.items || []) || [];
  
  // De-duplicate items to prevent any backend overlap rendering errors
  const uniqueRawItems = Array.from(new Map(rawItems.map((item) => [item.uid, item])).values());

  // Filter client-side if a searchQuery parameter is provided
  const items = searchQuery
    ? uniqueRawItems.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.product?.brand?.name?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : uniqueRawItems;

  const handleProductPress = (uid: string) => {
    router.push({
      pathname: "/products/[uid]",
      params: { uid },
    } as any);
  };

  const getImageUrl = (url?: string) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `https://picksystores.com${url}`;
  };

  return (
    <View className="flex-1 bg-white pt-4">
      {/* Header bar */}
      <View className="flex-row items-center bg-white px-4 pt-6 pb-4 border-b border-gray-100 gap-3">
        <Pressable 
          onPress={() => router.back()} 
          className="p-1 rounded-full active:bg-gray-150" 
          accessibilityLabel="Back Button"
          accessibilityRole="button"
        >
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </Pressable>
        
        <Text className="text-lg font-extrabold text-gray-900 capitalize flex-1" numberOfLines={1}>
          {filterTitle}
        </Text>
        
        <Pressable
          onPress={() => router.push("/search" as any)}
          className="h-10 w-10 items-center justify-center rounded-full border border-gray-150 active:bg-gray-50 bg-white"
          accessibilityLabel="Search Page Button"
          accessibilityRole="button"
        >
          <MaterialIcons name="search" size={22} color="#1F2937" />
        </Pressable>
      </View>

      {/* Main List */}
      <View className="flex-1">
        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#2563EB" />
          </View>
        ) : error ? (
          <View className="flex-1 items-center justify-center p-6">
            <MaterialIcons name="error-outline" size={48} color="#EF4444" />
            <Text className="mt-4 text-center text-lg font-bold text-gray-800">
              Oops! Something went wrong
            </Text>
            <Pressable
              onPress={() => refetch()}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 active:bg-blue-700 shadow-sm"
              accessibilityLabel="Retry loading products"
              accessibilityRole="button"
            >
              <Text className="font-bold text-white">Retry</Text>
            </Pressable>
          </View>
        ) : items.length === 0 ? (
          <NoResults />
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => item.uid}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between", paddingHorizontal: 16 }}
            contentContainerStyle={{ paddingTop: 16, paddingBottom: 80 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const price = parseFloat(item.discountedPrice || item.originalPrice) || 0;
              const oldPrice = parseFloat(item.originalPrice) || 0;
              return (
                <View style={{ width: "48%" }} className="mb-4">
                  <ProductCard
                    uid={item.uid}
                    image={getImageUrl(item.images?.[0]?.image?.url)}
                    title={item.name}
                    brand={item.product?.brand?.name || "Picksy"}
                    price={price}
                    oldPrice={oldPrice > price ? oldPrice : undefined}
                    stock={item.stock}
                    onPress={() => handleProductPress(item.uid)}
                    isWishlisted={isProductWishlisted(item.uid)}
                    onToggleWishlist={() =>
                      toggleProductWishlist(item.uid, {
                        name: item.name,
                        brand: item.product?.brand?.name || "Picksy",
                        image: getImageUrl(item.images?.[0]?.image?.url),
                        price,
                        oldPrice: oldPrice > price ? oldPrice : undefined,
                        stock: item.stock,
                      })
                    }
                  />
                </View>
              );
            }}
            onEndReached={() => {
              if (hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
              }
            }}
            onEndReachedThreshold={0.5}
            ListFooterComponent={() => {
              if (isFetchingNextPage) {
                return (
                  <View className="py-4 items-center">
                    <ActivityIndicator size="small" color="#2563EB" />
                  </View>
                );
              }
              return null;
            }}
          />
        )}
      </View>
    </View>
  );
}
