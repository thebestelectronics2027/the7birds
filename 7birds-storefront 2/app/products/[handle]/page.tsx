import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@/lib/shopify";
import { ProductGallery } from "@/components/product-gallery";
import { ProductPurchase } from "@/components/product-purchase";
import { ProductCard } from "@/components/product-card";

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle, "AE");
  if (!product) return {};
  return {
    title: product.title,
    description: product.description,
    openGraph: { title: product.title, description: product.description, images: product.featuredImage ? [product.featuredImage.url] : [] }
  };
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const product = await getProduct(handle, "AE");
  if (!product) notFound();
  const related = (await getProducts("AE")).filter((item) => item.handle !== product.handle).slice(0, 4);

  return (
    <>
      <section className="pdp section-pad">
        <ProductGallery images={product.images} title={product.title} />
        <div className="pdp-info">
          <p className="eyebrow">7BIRDS / {product.category.toUpperCase()}</p>
          <h1>{product.title}</h1>
          <ProductPurchase product={product} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="related section-pad">
          <div className="section-heading"><div><p className="eyebrow">KEEP EXPLORING</p><h2>You may also <em>like.</em></h2></div></div>
          <div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </section>
      )}
    </>
  );
}
