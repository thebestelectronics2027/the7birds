import Link from "next/link";

export default function PhilosophyPage() {
  return <section className="philosophy-page section-pad">
    <p className="eyebrow">WHY 7BIRDS EXISTS</p>
    <h1>Quality should<br />never need a <em>logo.</em></h1>
    <p className="philosophy-lead">We believe what you wear should be defined by how it feels, how it fits and how it lasts — not by the name printed across it.</p>
    <div className="philosophy-columns"><div><span>01</span><h2>Considered quality.</h2><p>We look beyond the first impression. Fabric, construction, fit and finish should all earn their place.</p></div><div><span>02</span><h2>Honest value.</h2><p>We want the price to make sense for the product. Less spend on status, more focus on what you actually wear.</p></div><div><span>03</span><h2>Everyday design.</h2><p>Versatile pieces that work across your day, your plans and your own way of dressing.</p></div></div>
    <Link href="/collections/essentials" className="button button-dark">DISCOVER THE COLLECTION <span>↗</span></Link>
  </section>;
}
