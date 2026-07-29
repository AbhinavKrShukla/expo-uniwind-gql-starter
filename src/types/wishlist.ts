export interface WishlistItem {
  uid: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  oldPrice?: number;
  stock?: number;
}
