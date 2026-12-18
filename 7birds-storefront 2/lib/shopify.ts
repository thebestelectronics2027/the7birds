import { demoProducts } from "./demo-products";
import type { CountryCode, Money, Product } from "./types";

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = process.env.SHOPIFY_API_VERSION || "2025-01";
const enabled = process.env.SHOPIFY_ENABLED === "true";

const endpoint = domain ? `https://${domain}/api/${apiVersion}/graphql.json` : "";

async function shopifyRequest<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  if (!endpoint || !token) throw new Error("Shopify environment variables are missing.");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 }
  });
  if (!response.ok) throw new Error(`Shopify request failed: ${response.status}`);
  const result = await response.json();
  if (result.errors?.length) throw new Error(result.errors[0].message);
  return result.data as T;
}

const PRODUCT_FIELDS = `
  id handle title description productType
  featuredImage { url altText }
  images(first: 8) { edges { node { url altText } } }
  options { name values }
  variants(first: 100) {
    edges { node { id title availableForSale price { amount currencyCode } selectedOptions { name value } } }
  }
  priceRange { minVariantPrice { amount currencyCode } }
`;

function mapProduct(raw: any, category = "Essentials"): Product {
  const images = (raw.images?.edges ?? []).map((edge: any) => edge.node);
  const variants = (raw.variants?.edges ?? []).map(({ node }: any) => ({
    id: node.id,
    title: node.title,
    available: node.availableForSale,
    price: node.price,
    options: Object.fromEntries(node.selectedOptions.map((o: any) => [o.name, o.value]))
  }));
  // Shopify adds a placeholder "Title: Default Title" option to products without real options.
  const options = (raw.options ?? []).filter(
    (o: any) => !(o.name === "Title" && o.values.length === 1 && o.values[0] === "Default Title")
  );
  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    description: raw.description,
    featuredImage: raw.featuredImage,
    images: images.length ? images : raw.featuredImage ? [raw.featuredImage] : [],
    options,
    variants,
    price: raw.priceRange.minVariantPrice,
    category: raw.productType || category
  };
}

function localizeDemo(product: Product, country: CountryCode): Product {
  if (country !== "US") return product;
  const toUsd = (money: Money): Money => ({ amount: (Number(money.amount) / 3.6725).toFixed(2), currencyCode: "USD" });
  return {
    ...product,
    price: toUsd(product.price),
    variants: product.variants.map((variant) => ({ ...variant, price: toUsd(variant.price) }))
  };
}

export async function getProducts(country: CountryCode = "AE"): Promise<Product[]> {
  if (!enabled) {
    return demoProducts.map((product) => localizeDemo(product, country));
  }

  try {
    const data = await shopifyRequest<{ products: { edges: { node: any }[] } }>(
      `query Products($country: CountryCode!) @inContext(country: $country) {
        products(first: 24, sortKey: BEST_SELLING) {
          edges { node { ${PRODUCT_FIELDS} } }
        }
      }`,
      { country }
    );
    return data.products.edges.map(({ node }) => mapProduct(node));
  } catch (error) {
    console.error("Shopify product fetch failed; using demo products.", error);
    return demoProducts;
  }
}

export async function getProduct(handle: string, country: CountryCode = "AE"): Promise<Product | null> {
  if (!enabled) {
    return (await getProducts(country)).find((product) => product.handle === handle) ?? null;
  }

  try {
    const data = await shopifyRequest<{ product: any | null }>(
      `query Product($handle: String!, $country: CountryCode!) @inContext(country: $country) {
        product(handle: $handle) { ${PRODUCT_FIELDS} }
      }`,
      { handle, country }
    );
    return data.product ? mapProduct(data.product) : null;
  } catch (error) {
    console.error("Shopify product fetch failed.", error);
    return null;
  }
}
