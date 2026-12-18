"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import type { ProductImage } from "@/lib/types";

export function ProductGallery({ images, title }: { images: ProductImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const total = images.length;

  useEffect(() => {
    if (!zoomed) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomed(false);
      if (event.key === "ArrowRight") setActive((i) => (i + 1) % total);
      if (event.key === "ArrowLeft") setActive((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomed, total]);

  if (!total) return <div className="gallery"><div className="gallery-main gallery-empty" /></div>;
  const current = images[active];

  return (
    <div className="gallery">
      <button type="button" className="gallery-main" onClick={() => setZoomed(true)} aria-label={`Zoom image of ${title}`}>
        <Image src={current.url} alt={current.altText || title} fill priority sizes="(max-width: 800px) 100vw, 55vw" />
        <span className="gallery-zoom" aria-hidden="true"><ZoomIn size={16} /></span>
      </button>

      {total > 1 && (
        <div className="gallery-thumbs">
          {images.map((image, index) => (
            <button
              key={image.url}
              type="button"
              className={index === active ? "active" : ""}
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1} of ${total}`}
              aria-pressed={index === active}
            >
              <Image src={image.url} alt="" fill sizes="90px" />
            </button>
          ))}
        </div>
      )}

      {zoomed && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title} image`} onClick={() => setZoomed(false)}>
          <button type="button" className="lightbox-close" aria-label="Close image" onClick={() => setZoomed(false)}><X size={22} /></button>
          <div className="lightbox-image">
            <Image src={current.url} alt={current.altText || title} fill sizes="100vw" />
          </div>
        </div>
      )}
    </div>
  );
}
