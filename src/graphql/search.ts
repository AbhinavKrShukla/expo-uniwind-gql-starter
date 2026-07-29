export const GET_SEARCH_SUGGESTIONS = /* GraphQL */ `
  query GetSearchSuggestions($keyword: String!) {
    searchSuggestions(keyword: $keyword) {
      type
      uid
      title
      subtitle
      image
      slug
    }
  }
`;
