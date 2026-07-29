import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { graphqlRequest } from "../utils/graphql-client";
import { GET_HOME_PRODUCTS } from "../graphql/home";
import { GET_SEARCH_SUGGESTIONS } from "../graphql/search";
import { GQLProductsConnectionResponse } from "./useHome";

const HISTORY_KEY = "recent_searches_history";

export interface GQLSuggestionItem {
  type: "product" | "brand" | "category" | "subcategory" | "history" | "trending";
  uid?: string;
  title: string;
  subtitle?: string;
  image?: string;
  slug?: string;
  originalPrice?: string;
  discountedPrice?: string;
}

export function useSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [isFocused, setIsFocused] = useState(false);

  // Debounce the search input by 300ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const handleQueryChange = (text: string) => {
    setSearchQuery(text);
    if (submittedQuery) {
      setSubmittedQuery("");
    }
  };

  // Query 1: Auto-complete suggestions (matching products, categories, brands)
  const suggestionsQuery = useQuery({
    queryKey: ["search_suggestions", debouncedQuery],
    queryFn: () =>
      graphqlRequest<{ searchSuggestions: GQLSuggestionItem[] }>(GET_SEARCH_SUGGESTIONS, {
        keyword: debouncedQuery,
      }),
    enabled: debouncedQuery.trim().length > 0 && !submittedQuery,
  });

  // Query 2: Fetch product catalog for listings and final submissions
  const catalogQuery = useQuery({
    queryKey: ["search_catalog"],
    queryFn: () =>
      graphqlRequest<GQLProductsConnectionResponse>(GET_HOME_PRODUCTS, {
        sortBy: "DEFAULT",
        limit: 100,
        offset: 0,
      }),
  });

  // Load search history cache on mount
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const cached = await AsyncStorage.getItem(HISTORY_KEY);
        if (cached) {
          setHistory(JSON.parse(cached));
        }
      } catch (e) {
        console.error("Failed to load search history", e);
      }
    };
    loadHistory();
  }, []);

  const addSearchTerm = async (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    const nextHistory = [trimmed, ...history.filter((h) => h !== trimmed)].slice(0, 8);
    setHistory(nextHistory);
    try {
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
    } catch (e) {
      console.error("Failed to save search history", e);
    }
  };

  const removeHistoryItem = async (term: string) => {
    const nextHistory = history.filter((h) => h !== term);
    setHistory(nextHistory);
    try {
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
    } catch (e) {
      console.error("Failed to update search history", e);
    }
  };

  const clearHistory = async () => {
    setHistory([]);
    try {
      await AsyncStorage.removeItem(HISTORY_KEY);
    } catch (e) {
      console.error("Failed to clear search history", e);
    }
  };

  // Filter submitted catalog results locally as a fallback
  const catalogItems = catalogQuery.data?.products?.items || [];
  const searchResults = submittedQuery.trim()
    ? catalogItems.filter(
        (item) =>
          item.name.toLowerCase().includes(submittedQuery.toLowerCase()) ||
          item.product?.brand?.name?.toLowerCase().includes(submittedQuery.toLowerCase())
      )
    : [];

  const handleSearchSubmit = (term: string) => {
    const trimmed = term.trim();
    setSubmittedQuery(trimmed);
    setSearchQuery(trimmed);
    if (trimmed) {
      addSearchTerm(trimmed);
    }
  };

  return {
    searchQuery,
    setSearchQuery: handleQueryChange,
    debouncedQuery,
    submittedQuery,
    setSubmittedQuery,
    searchResults,
    suggestions: suggestionsQuery.data?.searchSuggestions || [],
    isSuggestionsLoading: suggestionsQuery.isLoading || suggestionsQuery.isFetching,
    history,
    isLoading: catalogQuery.isLoading,
    isError: catalogQuery.isError,
    isFocused,
    setIsFocused,
    refetch: catalogQuery.refetch,
    submitSearch: handleSearchSubmit,
    removeHistoryItem,
    clearHistory,
  };
}
