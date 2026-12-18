# 7BIRDS custom storefront — starter

A custom Next.js storefront foundation for 7BIRDS, using Shopify as the commerce backend.

## What's included
- Editorial, responsive storefront homepage
- Men, women and curated collection routes
- Product detail route
- Brand philosophy page
- AED / USD display selector
- Local demo cart foundation
- Shopify Storefront API product-query adapter
- Demo product fallback so the site can be previewed before Shopify is connected

## Requirements
- Node.js 20.11+
- npm
- A Shopify store

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

The starter runs in demo mode by default. It uses sample product content and photography to let you review the design before connecting real inventory.

## Connect Shopify
1. Create a Shopify store.
2. In Shopify Admin, create a custom app with Storefront API access.
3. Grant the required Storefront API scopes for reading products and collections and managing carts.
4. Copy `.env.example` to `.env.local`.
5. Set `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_ACCESS_TOKEN`, and `SHOPIFY_API_VERSION`.
6. Set `SHOPIFY_ENABLED=true`.
7. Configure Shopify Markets for the UAE and United States, including the currencies and catalog/pricing rules you intend to use.

The Storefront API token is server-side only. Do not add it to a `NEXT_PUBLIC_` variable or commit `.env.local`.

## Store content you need to confirm
Shared store content lives in `lib/site-config.ts` and drives the trust strip, product page, FAQs and the shipping & returns page.
These values are **placeholder defaults, not real policies**. Check them before launch:
- Free-delivery threshold, delivery estimate, return window and return condition (`siteConfig`)
- Contact email, WhatsApp number and hours (`siteConfig.contact`). The contact page only shows what you fill in.
- The size chart in `app/size-guide/page.tsx` is a generic body-measurement table. Replace it with your supplier's chart.
- Product detail bullets: add a `details` array to a product (or fill product descriptions in Shopify) with verified fabric and fit facts.

## Important current limitations
This is a development starter, not a launch-ready commerce system:
- The current cart is local React state. It does not yet create a Shopify Cart or redirect to Shopify checkout.
- Product sizes, variants, availability, inventory, real collections and product-specific image galleries still need to be wired to Shopify.
- AED/USD switching currently formats the displayed demo prices. Production pricing must come from Shopify Markets via `@inContext(country: ...)`, not a hand-calculated exchange rate.
- Newsletter, search, customer account, order tracking, policies, shipping rates, taxes, payment methods and analytics are not connected.
- Collection routes currently use a starter product-category filter; they need to query actual Shopify collections.
- Product copy and product quality claims must be replaced with verified supplier/product specifications.
- Sample images are illustrative remote images; replace them with licensed brand photography or supplier-approved assets.

## Recommended next development steps
1. Connect Shopify products, collections, variants and Markets.
2. Replace the local cart with Shopify Cart API (`cartCreate`, `cartLinesAdd`, `cartLinesUpdate`, `cartLinesRemove`) and use the returned `checkoutUrl`.
3. Add size/color selectors backed by actual product variants.
4. Configure UAE payment provider, shipping zones, taxes and returns policies.
5. Add proper product photography, accessibility checks, SEO metadata and end-to-end checkout testing.

## Deployment
Deploy the Next.js app to Vercel or another Node-compatible host. Add the Shopify environment variables in the hosting provider's secret/environment settings. Use a production Shopify domain and test the complete checkout journey before public launch.
