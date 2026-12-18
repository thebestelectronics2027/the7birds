"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useCurrency } from "./currency-provider";
import { useCart } from "./cart-context";
import { MobileMenu } from "./mobile-menu";
import { SearchOverlay } from "./search-overlay";
import { mainNav } from "@/lib/site-config";
import type { SearchItem } from "@/lib/types";

export function SiteHeader({ items }: { items: SearchItem[] }) {
  const { country, setCountry } = useCurrency();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  return (
    <>
      <div className="announcement">GOOD CLOTHES. HONEST PRICES. &nbsp;—&nbsp; QUALITY WITHOUT THE LABEL.</div>
      <header className="site-header">
        <button className="icon-button mobile-menu" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Menu size={20} /></button>
        <nav className="desktop-nav">
          {mainNav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <Link href="/" className="wordmark">7BIRDS</Link>
        <div className="header-actions">
          <label className="currency-select">
            <span className="sr-only">Currency</span>
            <select value={country} onChange={(e) => setCountry(e.target.value as "AE" | "US")} aria-label="Choose currency">
              <option value="AE">AED</option>
              <option value="US">USD</option>
            </select>
          </label>
          <button className="icon-button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(true)}><Search size={19} /></button>
          <Link className="icon-button" href="/cart" aria-label={count ? `Shopping bag, ${count} items` : "Shopping bag"}>
            <ShoppingBag size={19} />
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
      {searchOpen && <SearchOverlay items={items} onClose={closeSearch} />}
    </>
  );
}
