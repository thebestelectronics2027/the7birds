import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProducts } from "@/lib/shopify";
import { ProductCard } from "@/components/product-card";

const collectionNames: Record<string, string> = {
  men: "Men", women: "Women", essentials: "The Essentials", active: "The Active", elevated: "The Elevated"
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const title = collectionNames[slug];
  return title ? { title, description: `Shop ${title} at 7BIRDS. Considered pieces, everyday versatility, quality without the label.` } : {};
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = collectionNames[slug];
  if (!title) notFound();
  const products = await getProducts("AE");
  const filtered = slug === "men" || slug === "women"
    ? products
    : products.filter((product) => product.category.toLowerCase() === title.toLowerCase().replace("the ", ""));
  const visible = filtered.length ? filtered : products;
  return <section className="collection-page section-pad">
    <p className="eyebrow">7BIRDS / COLLECTIONS</p>
    <div className="collection-heading"><h1>{title}<em>.</em></h1><p>Considered pieces. Everyday versatility.<br />Quality without the label.</p></div>
    <div className="collection-toolbar"><span>{visible.length} PRODUCTS</span><span>CURATED FOR EVERYDAY</span></div>
    <div className="product-grid">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div>
  </section>;
}
