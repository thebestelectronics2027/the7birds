"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-context";
import { useCurrency } from "@/components/currency-provider";
import { AED_PER_USD, siteConfig } from "@/lib/site-config";

export default function CartPage() {
  const { lines, update, remove, count } = useCart();
  const { formatMoney } = useCurrency();

  const subtotalAED = lines.reduce((sum, line) => {
    const amount = Number(line.price.amount) * line.quantity;
    return sum + (line.price.currencyCode === "USD" ? amount * AED_PER_USD : amount);
  }, 0);
  const threshold = siteConfig.freeShippingThresholdAED;
  const remaining = Math.max(0, threshold - subtotalAED);
  const progress = Math.min(100, (subtotalAED / threshold) * 100);

  return (
    <section className="cart-page section-pad">
      <p className="eyebrow">7BIRDS / YOUR BAG</p>
      <h1>Your bag<span>.</span></h1>
      {!count ? (
        <div className="empty-cart">
          <p>Your bag is currently empty.</p>
          <Link href="/collections/essentials" className="button button-dark">EXPLORE THE COLLECTION ↗</Link>
        </div>
      ) : (
        <div className="cart-lines">
          <div className="ship-progress-wrap">
            <p>
              {remaining > 0
                ? <>You are <strong>{formatMoney({ amount: remaining.toFixed(2), currencyCode: "AED" })}</strong> away from free delivery on UAE orders.</>
                : <>You have unlocked <strong>free delivery</strong> on UAE orders.</>}
            </p>
            <div className="ship-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><span style={{ width: `${progress}%` }} /></div>
          </div>

          {lines.map((line) => (
            <div className="cart-row" key={line.merchandiseId}>
              <Link href={`/products/${line.handle}`} className="cart-thumb">
                {line.image && <Image src={line.image} alt={line.title} fill sizes="90px" />}
              </Link>
              <div className="cart-info">
                <Link href={`/products/${line.handle}`}><strong>{line.title}</strong></Link>
                {line.variantTitle && <p>{line.variantTitle}</p>}
                <div className="qty" aria-label={`Quantity for ${line.title}`}>
                  <button aria-label="Decrease quantity" onClick={() => update(line.merchandiseId, line.quantity - 1)}>−</button>
                  <span>{line.quantity}</span>
                  <button aria-label="Increase quantity" onClick={() => update(line.merchandiseId, line.quantity + 1)}>+</button>
                </div>
              </div>
              <div className="cart-price">
                <span>{formatMoney({ amount: (Number(line.price.amount) * line.quantity).toString(), currencyCode: line.price.currencyCode })}</span>
                <button onClick={() => remove(line.merchandiseId)}>REMOVE</button>
              </div>
            </div>
          ))}

          <div className="cart-subtotal"><span>SUBTOTAL</span><strong>{formatMoney({ amount: subtotalAED.toFixed(2), currencyCode: "AED" })}</strong></div>
          <p className="cart-demo-note">This starter cart is local to this browser session. Shopify cart and checkout connection is the next integration step.</p>
          <button className="button button-dark" disabled>CHECKOUT — COMING IN INTEGRATION PHASE</button>
        </div>
      )}
    </section>
  );
}
