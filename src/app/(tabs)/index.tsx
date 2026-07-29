import { ScrollView, View, Text, Pressable, RefreshControl } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";

// Hooks & Context
import { useHome } from "../../hooks/useHome";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../hooks/useWishlist";

// Components
import HomeHeader from "../../components/home/HomeHeader";
import SearchBar from "../../components/home/SearchBar";
import BannerCarousel from "../../components/home/BannerCarousel";
import CategorySection from "../../components/home/CategorySection";
import FlashSale from "../../components/home/FlashSale";
import ProductSection from "../../components/home/ProductSection";
import ProductCard from "../../components/home/ProductCard";
import BrandSection from "../../components/home/BrandSection";
import LoadingSkeleton from "../../components/home/LoadingSkeleton";

export default function Home() {
  const { data, isLoading, isError, isRefetching, refetch } = useHome();
  const { toast, clearToast } = useCart();
  const { isProductWishlisted, toggleProductWishlist } = useWishlist();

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

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (isError || !data) {
    return (
      <View className="flex-1 items-center justify-center bg-white p-6">
        <MaterialIcons name="cloud-off" size={48} color="#EF4444" />
        <Text className="mt-4 text-center text-lg font-bold text-gray-800">
          Oops! Something went wrong
        </Text>
        <Text className="mt-2 text-center text-sm text-gray-500 max-w-[280px]">
          We had trouble fetching the home screen data. Please check your internet connection and try again.
        </Text>
        <Pressable
          onPress={() => refetch()}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 active:bg-blue-700 shadow-sm"
        >
          <Text className="font-bold text-white">Retry Connection</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white pt-6">
      {/* Sticky Header & Search Bar */}
      <HomeHeader
        onAddressPress={() => router.push("/profile/addresses" as any)}
        onNotificationPress={() => router.push("/profile/notifications" as any)}
      />
      <SearchBar onPress={() => router.push("/search" as any)} />

      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-10"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            colors={["#2563EB"]}
            tintColor="#2563EB"
          />
        }
      >
        {/* Banner Carousel */}
        <BannerCarousel
          banners={data.banners}
          onBannerPress={(banner) => console.log("Banner clicked:", banner.title)}
        />

        {/* Categories Section */}
        <CategorySection
          categories={data.categories}
          onCategoryPress={(cat) => console.log("Category clicked:", cat.name)}
        />

        {/* Flash Sale */}
        <FlashSale
          products={data.trendingProducts.slice(0, 4)}
          onProductPress={(item) => handleProductPress(item.uid)}
        />

        {/* Featured Products */}
        {data.featuredProducts.length > 0 && (
          <ProductSection title="Featured Products" onSeeAll={() => console.log("See all featured")}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="pb-1">
              {data.featuredProducts.map((item) => {
                const price = parseFloat(item.discountedPrice || item.originalPrice) || 0;
                const oldPrice = parseFloat(item.originalPrice) || 0;
                return (
                  <ProductCard
                    key={item.uid}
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
                );
              })}
            </ScrollView>
          </ProductSection>
        )}

        {/* Trending Products */}
        {data.trendingProducts.length > 0 && (
          <ProductSection title="Trending Products" onSeeAll={() => console.log("See all trending")}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="pb-1">
              {data.trendingProducts.map((item) => {
                const price = parseFloat(item.discountedPrice || item.originalPrice) || 0;
                const oldPrice = parseFloat(item.originalPrice) || 0;
                return (
                  <ProductCard
                    key={item.uid}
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
                );
              })}
            </ScrollView>
          </ProductSection>
        )}

        {/* Shop by Brand Section */}
        <BrandSection
          brands={data.brands}
          onBrandPress={(brand) => console.log("Brand clicked:", brand.name)}
        />

        {/* Best Sellers Section */}
        {data.bestSellers.length > 0 && (
          <ProductSection title="Best Sellers" onSeeAll={() => console.log("See all best sellers")}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="pb-1">
              {data.bestSellers.map((item) => {
                const price = parseFloat(item.discountedPrice || item.originalPrice) || 0;
                const oldPrice = parseFloat(item.originalPrice) || 0;
                return (
                  <ProductCard
                    key={item.uid}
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
                );
              })}
            </ScrollView>
          </ProductSection>
        )}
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
