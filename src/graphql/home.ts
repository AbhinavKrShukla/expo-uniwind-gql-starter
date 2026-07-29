export const GET_HOME_FILTERS = /* GraphQL */ `
  query GetHomeFilters {
    productFilters {
      categories {
        name
        slug
        count
      }
      brands {
        name
        slug
        count
      }
    }
  }
`;

export const GET_HOME_PRODUCTS = /* GraphQL */ `
  query GetHomeProducts(
    $filters: ProductVariantFilterInput
    $sortBy: ProductSortEnum!
    $limit: Int!
    $offset: Int!
  ) {
    products(
      filters: $filters
      sortBy: $sortBy
      limit: $limit
      offset: $offset
    ) {
      items {
        id
        name
        uid
        stock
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
          }
          name
          id
        }
      }
      totalCount
      hasNextPage
    }
  }
`;

export const GET_HERO_IMAGES = /* GraphQL */ `
  query GetHeroImages {
    heroImages {
      image {
        url
      }
    }
  }
`;

export const GET_CATEGORIES = /* GraphQL */ `
  query GetCategories {
    categories {
      id
      name
      slug
      icon
      image {
        url
      }
      subcategories {
        id
        name
        slug
        image {
          url
        }
      }
    }
  }
`;
