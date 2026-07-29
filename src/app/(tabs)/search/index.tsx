import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Animated, Keyboard, ScrollView, TouchableWithoutFeedback, View } from "react-native";

// Hooks
import { useHome } from "../../../hooks/useHome";
import { useSearch } from "../../../hooks/useSearch";

// Components
import PopularCategories from "../../../components/search/PopularCategories";
import RecentSearches from "../../../components/search/RecentSearches";
import SearchHeader from "../../../components/search/SearchHeader";
import { CategoryGridSkeleton } from "../../../components/search/SearchSkeleton";
import SuggestionPanel from "../../../components/search/SuggestionPanel";
import TrendingSearches from "../../../components/search/TrendingSearches";

export default function SearchScreen() {
  const {
    searchQuery,
    setSearchQuery,
    debouncedQuery,
    suggestions,
    isSuggestionsLoading,
    history,
    setIsFocused,
    submitSearch,
    removeHistoryItem,
    clearHistory,
  } = useSearch();

  // Load popular categories dynamically from Home query cache
  const { data: homeData, isLoading: isHomeLoading } = useHome();
  const categories = homeData?.categories || [];

  const showSuggestions = searchQuery.trim().length > 0;

  // Animation values for fading and sliding transitions
  const [defaultFadeAnim] = useState(() => new Animated.Value(1));
  const [suggestionFadeAnim] = useState(() => new Animated.Value(0));
  const [suggestionSlideAnim] = useState(() => new Animated.Value(-12));

  // Trigger animations on state change
  useEffect(() => {
    if (showSuggestions) {
      // Fade in and slide down SuggestionPanel
      Animated.parallel([
        Animated.timing(suggestionFadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(suggestionSlideAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Fade in default content
      Animated.timing(defaultFadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
      
      // Reset suggestions animation state
      suggestionFadeAnim.setValue(0);
      suggestionSlideAnim.setValue(-12);
    }
  }, [showSuggestions, defaultFadeAnim, suggestionFadeAnim, suggestionSlideAnim]);

  const handleSelectProduct = (uid: string) => {
    Keyboard.dismiss();
    router.push({
      pathname: "/products/[uid]",
      params: { uid },
    } as any);
  };

  const handleSelectCategory = (slug: string, title: string) => {
    Keyboard.dismiss();
    submitSearch(title); // Cache keyword in history
    router.push({
      pathname: "/products/list",
      params: { categorySlug: slug, title },
    } as any);
  };

  const handleSelectBrand = (slug: string, title: string) => {
    Keyboard.dismiss();
    submitSearch(title); // Cache keyword in history
    router.push({
      pathname: "/products/list",
      params: { brandSlug: slug, title },
    } as any);
  };

  const handleSelectKeyword = (keyword: string) => {
    Keyboard.dismiss();
    submitSearch(keyword); // Cache keyword in history
    router.push({
      pathname: "/products/list",
      params: { searchQuery: keyword, title: keyword },
    } as any);
  };

  const handleManualSubmit = (term: string) => {
    if (!term.trim()) return;
    handleSelectKeyword(term);
  };

  const handleClearQuery = () => {
    setSearchQuery("");
    setIsFocused(false);
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={() => { Keyboard.dismiss(); setIsFocused(false); }}>
      <View className="flex-1 bg-white mt-4">
        {/* Search Bar Header (Sticky at top) */}
        <SearchHeader
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            if (text) {
              setIsFocused(true);
            } else {
              setIsFocused(false);
            }
          }}
          onFocus={() => setIsFocused(true)}
          onSubmit={handleManualSubmit}
          onBack={() => router.back()}
        />

        {/* Main View Area */}
        <View className="flex-1">
          {showSuggestions ? (
            <Animated.View 
              style={{
                flex: 1,
                opacity: suggestionFadeAnim,
                transform: [{ translateY: suggestionSlideAnim }],
              }}
            >
              <SuggestionPanel
                suggestions={suggestions}
                isLoading={isSuggestionsLoading}
                searchQuery={searchQuery}
                debouncedQuery={debouncedQuery}
                onSelectProduct={handleSelectProduct}
                onSelectCategory={handleSelectCategory}
                onSelectBrand={handleSelectBrand}
                onSelectKeyword={handleSelectKeyword}
                onClearQuery={handleClearQuery}
              />
            </Animated.View>
          ) : (
            <Animated.View style={{ flex: 1, opacity: defaultFadeAnim }}>
              <ScrollView 
                keyboardShouldPersistTaps="handled" 
                showsVerticalScrollIndicator={false} 
                className="flex-1 bg-white"
              >
                <RecentSearches
                  history={history}
                  onSelect={handleSelectKeyword}
                  onRemove={removeHistoryItem}
                  onClearAll={clearHistory}
                />
                
                <TrendingSearches onSelect={handleSelectKeyword} />
                
                {isHomeLoading ? (
                  <View className="mt-6">
                    <Animated.Text className="text-sm font-bold text-gray-900 mb-3.5 px-4 tracking-tight">
                      Popular Categories
                    </Animated.Text>
                    <CategoryGridSkeleton />
                  </View>
                ) : (
                  <PopularCategories 
                    categories={categories} 
                    onSelect={(cat) => handleSelectCategory(cat.slug, cat.name)} 
                  />
                )}
              </ScrollView>
            </Animated.View>
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
