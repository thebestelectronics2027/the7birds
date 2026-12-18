import type { Metadata } from "next";
import "./globals.css";
import "./ui.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getProducts } from "@/lib/shopify";
import type { SearchItem } from "@/lib/types";

export const metadata: Metadata = {
  title: { default: "7BIRDS — Quality Without the Label", template: "%s — 7BIRDS" },
  description: "Thoughtfully selected everyday clothing. Quality you can feel. Prices that make sense."
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const products = await getProducts("AE");
  const searchItems: SearchItem[] = products.map((product) => ({
    handle: product.handle,
    title: product.title,
    category: product.category,
    image: product.featuredImage?.url,
    price: product.price
  }));
  return (
    <html lang="en">
      <body><Providers><SiteHeader items={searchItems} /><main>{children}</main><SiteFooter /></Providers></body>
    </html>
  );
}
