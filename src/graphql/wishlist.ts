export const GET_WISHLIST = /* GraphQL */ `
  query GetWishlist {
    wishlist {
      items {
        uid
        name
        price
        originalPrice
        discountedPrice
        stock
        images {
          image {
            url
          }
        }
        product {
          brand {
            name
          }
        }
      }
    }
  }
`;

export const ADD_TO_WISHLIST = /* GraphQL */ `
  mutation AddToWishlist($productUid: String!) {
    addToWishlist(productUid: $productUid) {
      success
      message
    }
  }
`;

export const REMOVE_FROM_WISHLIST = /* GraphQL */ `
  mutation RemoveFromWishlist($productUid: String!) {
    removeFromWishlist(productUid: $productUid) {
      success
      message
    }
  }
`;

export const CHECK_WISHLIST_STATUS = /* GraphQL */ `
  query CheckWishlistStatus($productUid: String!) {
    checkWishlistStatus(productUid: $productUid) {
      isWishlisted
    }
  }
`;
