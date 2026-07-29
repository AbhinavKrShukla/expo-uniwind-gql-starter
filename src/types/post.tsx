export type Post = { id: string; title: string; body: string };
export type Post2 = {
  additionalDetails: string;
  product: {
    additionalDetails: string;
    canBeReplaced: boolean;
    createdAt: string;
    description: string;
    details: string;
    id: string;
    isActive: boolean;
    name: string;
    brand: { name: string };
    variants: {
      id: string;
      uid: string;
      images: { image: { url: string } }[];
      name: string;
    }[];
  };
  originalPrice: number;
  stock: number;
  uid: string;
};
export type ProductByUidResponse = {
  productByUid: ProductByUid;
};

export type ProductByUid = {
  originalPrice: string;
  discountedPrice?: string;
  stock: number;
  uid: string;
  additionalDetails: AdditionalDetail[];
  product: Product;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  isActive: boolean;
  canBeReplaced: boolean;
  brand: Brand;
  category?: {
    name: string;
    slug: string;
  };
  details: ProductDetail[];
  variants: ProductVariant[];
};

export type Brand = {
  name: string;
  slug?: string;
};

export type ProductDetail = {
  attribute: string;
  value: string;
};

export type ProductVariant = {
  id: string;
  uid: string;
  name: string;
  images: ProductImage[];
};

export type ProductImage = {
  image: ImageFile;
};

export type ImageFile = {
  url: string;
};

export type AdditionalDetail = unknown;
