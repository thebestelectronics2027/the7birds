import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link href="/" className="footer-wordmark">7BIRDS</Link>
          <p className="footer-statement">Quality without the label.<br />Good clothes. Honest prices.</p>
        </div>
        <div className="footer-links">
          <div><strong>EXPLORE</strong><Link href="/collections/men">Men</Link><Link href="/collections/women">Women</Link><Link href="/collections/essentials">Essentials</Link></div>
          <div><strong>ABOUT</strong><Link href="/our-philosophy">Our philosophy</Link><Link href="/contact">Contact</Link><Link href="/faq">FAQs</Link></div>
          <div><strong>HELP</strong><Link href="/shipping-returns">Shipping & returns</Link><Link href="/size-guide">Size guide</Link><Link href="/track-order">Track order</Link></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} 7BIRDS</span><span>DESIGNED AROUND WHAT MATTERS.</span><span>UAE · AED / USD</span></div>
    </footer>
  );
}
