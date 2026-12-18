export type CountryCode = "AE" | "US";

export type Money = {
  amount: string;
  currencyCode: string;
};

export type ProductImage = { url: string; altText?: string | null };

export type ProductOption = { name: string; values: string[] };

export type ProductVariant = {
  id: string;
  title: string;
  available: boolean;
  options: Record<string, string>;
  price: Money;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  featuredImage: ProductImage | null;
  images: ProductImage[];
  options: ProductOption[];
  variants: ProductVariant[];
  price: Money;
  category: string;
  badge?: string;
  /** Verified product specs (fabric, fit, etc.). Shown on the product page when provided. */
  details?: string[];
};

export type SearchItem = {
  handle: string;
  title: string;
  category: string;
  image?: string;
  price: Money;
};

export type CartLine = {
  merchandiseId: string;
  title: string;
  variantTitle?: string;
  handle: string;
  image?: string;
  price: Money;
  quantity: number;
};
