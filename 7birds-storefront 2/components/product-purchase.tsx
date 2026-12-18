"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "./cart-context";
import { useCurrency } from "./currency-provider";
import { siteConfig } from "@/lib/site-config";

export function ProductPurchase({ product }: { product: Product }) {
  const { add } = useCart();
  const { formatMoney } = useCurrency();
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.options.filter((o) => o.values.length === 1).map((o) => [o.name, o.values[0]]))
  );
  const [added, setAdded] = useState(false);
  const [showError, setShowError] = useState(false);

  const missing = product.options.find((option) => !selected[option.name]);
  const variant = useMemo(
    () => missing ? undefined : product.variants.find((v) => product.options.every((o) => v.options[o.name] === selected[o.name])),
    [missing, product.variants, product.options, selected]
  );

  // A value is selectable if some in-stock variant has it together with the other current choices.
  const isAvailable = (name: string, value: string) =>
    product.variants.some((v) =>
      v.available && v.options[name] === value &&
      Object.entries(selected).every(([key, chosen]) => key === name || v.options[key] === chosen)
    );

  function choose(name: string, value: string) {
    setSelected((current) => ({ ...current, [name]: value }));
    setShowError(false);
    setAdded(false);
  }

  function handleAdd() {
    if (!variant) { setShowError(true); return; }
    if (!variant.available) return;
    add({
      merchandiseId: variant.id,
      title: product.title,
      variantTitle: variant.title === "Default Title" ? undefined : variant.title,
      handle: product.handle,
      image: product.featuredImage?.url,
      price: variant.price
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  const soldOut = variant && !variant.available;
  const label = soldOut ? "SOLD OUT" : added ? "ADDED TO BAG ✓" : missing ? `SELECT ${missing.name.toUpperCase()}` : "ADD TO BAG";
  const threshold = formatMoney({ amount: String(siteConfig.freeShippingThresholdAED), currencyCode: "AED" });
  const details = product.details?.length ? product.details : [
    "Designed for everyday versatility",
    "Fit and fabric details confirmed per product"
  ];

  return (
    <>
      <p className="detail-price">{formatMoney(variant?.price ?? product.price)}</p>
      <p className="detail-description">{product.description}</p>

      {product.options.map((option) => (
        <div className="option-group" key={option.name}>
          <div className="option-head">
            <span className="eyebrow">{option.name.toUpperCase()}{selected[option.name] ? ` — ${selected[option.name]}` : ""}</span>
            {option.name.toLowerCase() === "size" && <Link href="/size-guide" className="option-link">SIZE GUIDE</Link>}
          </div>
          <div className="option-values" role="group" aria-label={option.name}>
            {option.values.map((value) => (
              <button
                key={value}
                type="button"
                className="option-btn"
                aria-pressed={selected[option.name] === value}
                disabled={!isAvailable(option.name, value)}
                onClick={() => choose(option.name, value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      ))}

      {showError && missing && <p className="option-error" role="alert">Please choose a {missing.name.toLowerCase()}.</p>}

      <button type="button" className="button button-dark add-button" onClick={handleAdd} disabled={Boolean(soldOut)}>
        {label} <span>↗</span>
      </button>
      {added && <Link href="/cart" className="text-link view-bag">VIEW BAG ↗</Link>}

      <ul className="purchase-notes">
        <li>Free delivery on UAE orders over {threshold}</li>
        <li>Delivery: {siteConfig.deliveryEstimate}</li>
        <li>{siteConfig.returnWindowDays}-day returns</li>
      </ul>

      <div className="accordion">
        <details open>
          <summary>Details</summary>
          <ul>{details.map((line) => <li key={line}>{line}</li>)}</ul>
        </details>
        <details>
          <summary>Shipping &amp; returns</summary>
          <p>
            UAE orders arrive in {siteConfig.deliveryEstimate}. You can return items within {siteConfig.returnWindowDays} days
            of delivery if they are {siteConfig.returnCondition}. <Link href="/shipping-returns">Read the full policy</Link>.
          </p>
        </details>
        <details>
          <summary>Care</summary>
          <p>Care instructions are supplied with the garment. Follow the label inside each piece.</p>
        </details>
      </div>
    </>
  );
}
