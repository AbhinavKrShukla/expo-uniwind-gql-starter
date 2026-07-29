import { useQuery } from "@tanstack/react-query";
import { useCallback } from "react";
import {
  GET_HERO_IMAGES,
  GET_HOME_FILTERS,
  GET_HOME_PRODUCTS,
  GET_CATEGORIES,
} from "../graphql/home";
import { graphqlRequest } from "../utils/graphql-client";

export interface GQLFilterOption {
  name: string;
  slug: string;
  count: number;
}

export interface GQLProductFiltersResponse {
  productFilters: {
    categories: GQLFilterOption[];
    brands: GQLFilterOption[];
  };
}

export interface GQLCategory {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image?: {
    url: string;
  };
  subcategories?: {
    id: string;
    name: string;
    slug: string;
    image?: {
      url: string;
    };
  }[];
}

export interface GQLCategoriesResponse {
  categories: GQLCategory[];
}

export interface GQLProductItem {
  id: string;
  name: string;
  uid: string;
  stock: number;
  originalPrice: string;
  discountedPrice?: string;
  images: {
    image: {
      url: string;
    };
  }[];
  product: {
    brand: {
      name: string;
    };
    name: string;
    id: string;
  };
}

export interface GQLProductsConnectionResponse {
  products: {
    items: GQLProductItem[];
    totalCount: number;
    hasNextPage: boolean;
  };
}

export interface GQLHeroImage {
  image: {
    url: string;
  };
}

export interface GQLHeroImagesResponse {
  heroImages: GQLHeroImage[];
}

export interface BannerItem {
  id: string;
  title?: string;
  subtitle?: string;
  tag?: string;
  bgColor?: string;
  image: string;
}

const transformHeroImagesToBanners = (
  heroImages: GQLHeroImage[],
): BannerItem[] => {
  return heroImages.map((item) => ({
    id: `hero_${item.image.url}`,
    image: item.image.url.startsWith("http")
      ? item.image.url
      : `https://picksystores.com${item.image.url}`,
  }));
};

export function useHome() {
  // Query 1: Hero Images (Banners)
  const heroImagesQuery = useQuery({
    queryKey: ["home_hero_images"],
    queryFn: () => graphqlRequest<GQLHeroImagesResponse>(GET_HERO_IMAGES),
  });

  // Query 2: Categories and Brands (Filters)
  const filtersQuery = useQuery({
    queryKey: ["home_filters"],
    queryFn: () => graphqlRequest<GQLProductFiltersResponse>(GET_HOME_FILTERS),
  });

  // Query 2.5: Full Categories
  const categoriesQuery = useQuery({
    queryKey: ["home_categories"],
    queryFn: () => graphqlRequest<GQLCategoriesResponse>(GET_CATEGORIES),
  });

  // Query 3: Featured Products
  const featuredQuery = useQuery({
    queryKey: ["home_products_featured"],
    queryFn: () =>
      graphqlRequest<GQLProductsConnectionResponse>(GET_HOME_PRODUCTS, {
        sortBy: "DEFAULT",
        limit: 6,
        offset: 0,
      }),
  });

  // Query 4: Trending Products
  const trendingQuery = useQuery({
    queryKey: ["home_products_trending"],
    queryFn: () =>
      graphqlRequest<GQLProductsConnectionResponse>(GET_HOME_PRODUCTS, {
        sortBy: "HIGHEST_DISCOUNT",
        limit: 6,
        offset: 0,
      }),
  });

  // Query 5: Best Sellers
  const bestSellersQuery = useQuery({
    queryKey: ["home_products_bestsellers"],
    queryFn: () =>
      graphqlRequest<GQLProductsConnectionResponse>(GET_HOME_PRODUCTS, {
        sortBy: "DEFAULT",
        limit: 6,
        offset: 6, // Offset to fetch different products
      }),
  });

  const isLoading =
    heroImagesQuery.isLoading ||
    filtersQuery.isLoading ||
    categoriesQuery.isLoading ||
    featuredQuery.isLoading ||
    trendingQuery.isLoading ||
    bestSellersQuery.isLoading;

  const isError =
    heroImagesQuery.isError ||
    filtersQuery.isError ||
    categoriesQuery.isError ||
    featuredQuery.isError ||
    trendingQuery.isError ||
    bestSellersQuery.isError;

  const isRefetching =
    heroImagesQuery.isRefetching ||
    filtersQuery.isRefetching ||
    categoriesQuery.isRefetching ||
    featuredQuery.isRefetching ||
    trendingQuery.isRefetching ||
    bestSellersQuery.isRefetching;

  const refetch = useCallback(() => {
    // Don't await - let refetches happen in background without blocking component
    heroImagesQuery.refetch().catch(() => {});
    filtersQuery.refetch().catch(() => {});
    categoriesQuery.refetch().catch(() => {});
    featuredQuery.refetch().catch(() => {});
    trendingQuery.refetch().catch(() => {});
    bestSellersQuery.refetch().catch(() => {});
  }, [
    heroImagesQuery,
    filtersQuery,
    categoriesQuery,
    featuredQuery,
    trendingQuery,
    bestSellersQuery,
  ]);

  return {
    isLoading,
    isError,
    isRefetching,
    refetch,
    data: {
      banners: heroImagesQuery.data?.heroImages
        ? transformHeroImagesToBanners(heroImagesQuery.data.heroImages)
        : [],
      categories: categoriesQuery.data?.categories || [],
      brands: filtersQuery.data?.productFilters?.brands || [],
      featuredProducts: featuredQuery.data?.products?.items || [],
      trendingProducts: trendingQuery.data?.products?.items || [],
      bestSellers: bestSellersQuery.data?.products?.items || [],
    },
  };
}
