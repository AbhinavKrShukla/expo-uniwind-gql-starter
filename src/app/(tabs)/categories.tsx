import { useState, useMemo } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { useQuery } from "@tanstack/react-query";

// Graphql & Helpers
import { graphqlRequest } from "../../utils/graphql-client";
import { GET_CATEGORIES } from "../../graphql/home";
import { GQLCategoriesResponse } from "../../hooks/useHome";

// Components
import CategoryHeader from "../../components/category/CategoryHeader";
import CategorySidebar from "../../components/category/CategorySidebar";
import CategoryContent from "../../components/category/CategoryContent";
import LoadingSkeleton from "../../components/category/LoadingSkeleton";
import EmptyState from "../../components/category/EmptyState";

export default function CategoriesScreen() {
  const [activeSlug, setActiveSlug] = useState("");

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["categories_full"],
    queryFn: () => graphqlRequest<GQLCategoriesResponse>(GET_CATEGORIES),
  });

  const categories = useMemo(() => data?.categories || [], [data]);

  const currentActiveSlug = activeSlug || (categories.length > 0 ? categories[0].slug : "");

  const handleSelectSubCategory = (subSlug: string, name: string) => {
    router.push({
      pathname: "/products/list",
      params: { subcategorySlug: subSlug, title: name },
    } as any);
  };

  return (
    <View className="flex-1 bg-white pt-4">
      {/* Category header panel with Cart badges */}
      <CategoryHeader />

      {/* Main vertical split layout */}
      <View className="flex-1 flex-row">
        {isLoading ? (
          <LoadingSkeleton />
        ) : error ? (
          <EmptyState onRetry={refetch} />
        ) : (
          <>
            {/* Left sidebar category scroll panel */}
            <CategorySidebar
              categories={categories}
              activeSlug={currentActiveSlug}
              onSelectCategory={setActiveSlug}
            />

            {/* Right content display panel */}
            {currentActiveSlug ? (
              <CategoryContent
                category={categories.find((c) => c.slug === currentActiveSlug)}
                onSelectSubCategory={handleSelectSubCategory}
              />
            ) : (
              <View className="flex-1 bg-white" />
            )}
          </>
        )}
      </View>
    </View>
  );
}
