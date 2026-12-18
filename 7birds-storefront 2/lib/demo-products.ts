import type { Product } from "./types";

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

const demoSizes = ["XS", "S", "M", "L", "XL"];

// Demo products get a Size option so the product page can be reviewed before
// Shopify variants are connected. Real variants come from Shopify.
function withSizes(base: Omit<Product, "images" | "options" | "variants">): Product {
  return {
    ...base,
    images: base.featuredImage ? [base.featuredImage] : [],
    options: [{ name: "Size", values: demoSizes }],
    variants: demoSizes.map((size) => ({
      id: `${base.id}-${size.toLowerCase()}`,
      title: size,
      available: true,
      options: { Size: size },
      price: base.price
    }))
  };
}

export const demoProducts: Product[] = [
  withSizes({
    id: "demo-tee",
    handle: "everyday-heavyweight-tee",
    title: "Everyday Heavyweight Tee",
    description: "A considered everyday essential with a relaxed silhouette. Designed to feel substantial, soft and easy to wear.",
    featuredImage: { url: img("photo-1521572163474-6864f9cf17ab"), altText: "Off-white heavyweight T-shirt" },
    price: { amount: "89.00", currencyCode: "AED" },
    category: "Essentials",
    badge: "BESTSELLER"
  }),
  withSizes({
    id: "demo-shirt",
    handle: "relaxed-overshirt",
    title: "Relaxed Overshirt",
    description: "An easy layer for changing plans and changing seasons. Clean lines, versatile styling and an understated finish.",
    featuredImage: { url: img("photo-1598033129183-c4f50c736f10"), altText: "Minimal relaxed overshirt" },
    price: { amount: "169.00", currencyCode: "AED" },
    category: "Elevated",
    badge: "NEW"
  }),
  withSizes({
    id: "demo-active",
    handle: "everyday-active-top",
    title: "Everyday Active Top",
    description: "A streamlined active layer made for movement and the rest of the day. Simple, versatile and comfortable.",
    featuredImage: { url: img("photo-1506629905607-d9d7f5f4f5b1"), altText: "Minimal activewear top" },
    price: { amount: "119.00", currencyCode: "AED" },
    category: "Active"
  }),
  withSizes({
    id: "demo-trouser",
    handle: "relaxed-everyday-trouser",
    title: "Relaxed Everyday Trouser",
    description: "A versatile wardrobe foundation with an easy shape that works across casual and more considered looks.",
    featuredImage: { url: img("photo-1473966968600-fa801b869a1a"), altText: "Neutral relaxed trousers" },
    price: { amount: "149.00", currencyCode: "AED" },
    category: "Essentials"
  })
];
