import { GraphQLClient } from "graphql-request";

const client = new GraphQLClient("https://picksystores.com/graphql/");

const SUGGESTIONS_PRODUCTS_QUERY = /* GraphQL */ `
  query GetSuggestionsProducts($sortBy: ProductSortEnum!, $limit: Int!, $offset: Int!) {
    products(sortBy: $sortBy, limit: $limit, offset: $offset) {
      items {
        uid
        name
        originalPrice
        discountedPrice
        images {
          image {
            url
          }
        }
        product {
          brand {
            name
            slug
          }
          category {
            name
            slug
          }
        }
      }
    }
  }
`;

export async function graphqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  if (query.includes("searchSuggestions")) {
    const keyword = (variables?.keyword as string || "").trim().toLowerCase();
    if (!keyword) {
      return { searchSuggestions: [] } as unknown as T;
    }

    try {
      const data = await client.request<{ products: { items: any[] } }>(SUGGESTIONS_PRODUCTS_QUERY, {
        sortBy: "DEFAULT",
        limit: 100,
        offset: 0,
      });
      const items = data?.products?.items || [];
      const suggestions: any[] = [];

      // 1. Match Categories
      const categoriesSeen = new Set<string>();
      items.forEach((item) => {
        const cat = item.product?.category;
        if (cat && cat.slug && cat.name && !categoriesSeen.has(cat.slug)) {
          if (cat.name.toLowerCase().includes(keyword) || cat.slug.toLowerCase().includes(keyword)) {
            categoriesSeen.add(cat.slug);
            suggestions.push({
              type: "category",
              title: cat.name,
              subtitle: "Category",
              slug: cat.slug,
            });
          }
        }
      });

      // 2. Match Brands
      const brandsSeen = new Set<string>();
      items.forEach((item) => {
        const brand = item.product?.brand;
        if (brand && brand.slug && brand.name && !brandsSeen.has(brand.slug)) {
          if (brand.name.toLowerCase().includes(keyword) || brand.slug.toLowerCase().includes(keyword)) {
            brandsSeen.add(brand.slug);
            suggestions.push({
              type: "brand",
              title: brand.name,
              subtitle: "Brand",
              slug: brand.slug,
            });
          }
        }
      });

      // 3. Match Products
      items.forEach((item) => {
        if (item.name.toLowerCase().includes(keyword)) {
          suggestions.push({
            type: "product",
            uid: item.uid,
            title: item.name,
            subtitle: item.product?.brand?.name ? `Brand: ${item.product.brand.name}` : "Product",
            image: item.images?.[0]?.image?.url || "",
            originalPrice: item.originalPrice,
            discountedPrice: item.discountedPrice,
          });
        }
      });

      return { searchSuggestions: suggestions.slice(0, 8) } as unknown as T;
    } catch (e) {
      console.error("Dynamic suggestions fetch error:", e);
      return { searchSuggestions: [] } as unknown as T;
    }
  }

  return client.request<T>(query, variables);
}
