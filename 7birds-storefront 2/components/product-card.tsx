"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { useCurrency } from "./currency-provider";

export function ProductCard({ product }: { product: Product }) {
  const { formatMoney } = useCurrency();
  return (
    <Link href={`/products/${product.handle}`} className="product-card">
      <div className="product-image-wrap">
        {product.featuredImage && <Image src={product.featuredImage.url} alt={product.featuredImage.altText || product.title} fill sizes="(max-width: 640px) 50vw, 25vw" className="product-image" />}
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="quick-view">VIEW PRODUCT <span>↗</span></span>
      </div>
      <div className="product-meta"><div><h3>{product.title}</h3><p>{product.category}</p></div><span>{formatMoney(product.price)}</span></div>
    </Link>
  );
}
