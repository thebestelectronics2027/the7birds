import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/shopify";
import { ProductCard } from "@/components/product-card";
import { TrustStrip } from "@/components/trust-strip";
import { FaqList } from "@/components/faq-list";
import { faqs } from "@/lib/faqs";

export default async function HomePage() {
  const products = await getProducts("AE");
  return (
    <>
      <section className="hero">
        <Image src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=90" alt="7BIRDS minimalist fashion campaign" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">THE EVERYDAY COLLECTION — 001</p>
          <h1>LESS LOGO.<br /><em>MORE QUALITY.</em></h1>
          <p>Thoughtfully selected clothing.<br />Quality you can feel. Prices that make sense.</p>
          <Link href="/collections/essentials" className="button button-light">SHOP THE COLLECTION <span>↗</span></Link>
        </div>
        <span className="hero-index">01 / 04 — EVERYDAY, ELEVATED</span>
      </section>

      <TrustStrip />

      <section className="intro-section section-pad">
        <p className="eyebrow">A DIFFERENT KIND OF LABEL</p>
        <h2>Good clothes should<br />speak for <em>themselves.</em></h2>
        <p className="intro-copy">We believe in considered design, everyday comfort and quality that earns its place in your wardrobe. No noise. No unnecessary markups. Just better clothing.</p>
        <Link href="/our-philosophy" className="text-link">DISCOVER OUR PHILOSOPHY <span>↗</span></Link>
      </section>

      <section className="category-section">
        <div className="section-heading section-pad"><div><p className="eyebrow">FIND YOUR EVERYDAY</p><h2>Made to move<br /><em>with you.</em></h2></div><p>Different days. Different ways.<br />One considered wardrobe.</p></div>
        <div className="category-grid">
          <Link href="/collections/men" className="category-tile men-tile"><Image src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85" alt="Men's contemporary fashion" fill sizes="50vw" /><span>01 — MEN</span><strong>EVERYDAY<br />FORM, REFINED.</strong><b>EXPLORE ↗</b></Link>
          <Link href="/collections/women" className="category-tile women-tile"><Image src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=85" alt="Women's contemporary fashion" fill sizes="50vw" /><span>02 — WOMEN</span><strong>SIMPLICITY<br />IN MOTION.</strong><b>EXPLORE ↗</b></Link>
        </div>
      </section>

      <section className="products-section section-pad">
        <div className="section-heading"><div><p className="eyebrow">THE STARTING POINT</p><h2>Considered <em>essentials.</em></h2></div><Link href="/collections/essentials" className="text-link">VIEW ALL PRODUCTS ↗</Link></div>
        <div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="manifesto">
        <p className="eyebrow light">THE 7BIRDS POINT OF VIEW</p>
        <h2>Wear what matters.<br /><em>Leave the rest.</em></h2>
        <Link href="/our-philosophy" className="button button-outline-light">OUR PHILOSOPHY <span>↗</span></Link>
      </section>

      <section className="fit-band section-pad">
        <div><p className="eyebrow">FIND YOUR FIT</p><h2>Not sure about <em>your size?</em></h2></div>
        <div><p>Measure yourself in a minute and compare with our size guide.</p><Link href="/size-guide" className="button button-dark">SIZE GUIDE <span>↗</span></Link></div>
      </section>

      <section className="home-faq section-pad">
        <div><p className="eyebrow">GOOD TO KNOW</p><h2>Quick <em>answers.</em></h2><Link href="/faq" className="text-link">ALL FAQS ↗</Link></div>
        <FaqList items={faqs.slice(0, 4)} />
      </section>

      <section className="newsletter section-pad">
        <div><p className="eyebrow">A NOTE FROM 7BIRDS</p><h2>Good things,<br /><em>occasionally.</em></h2><p>New releases, considered edits and a little inspiration. No noise.</p></div>
        <form className="newsletter-form" action="#"><label htmlFor="email">YOUR EMAIL ADDRESS</label><div><input id="email" type="email" placeholder="you@example.com" /><button type="submit" aria-label="Subscribe">JOIN ↗</button></div><small>By subscribing, you agree to receive occasional updates from 7BIRDS.</small></form>
      </section>
    </>
  );
}
