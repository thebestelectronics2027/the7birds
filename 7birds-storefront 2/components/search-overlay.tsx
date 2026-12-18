"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import type { SearchItem } from "@/lib/types";
import { useCurrency } from "./currency-provider";

export function SearchOverlay({ items, onClose }: { items: SearchItem[]; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const firstRender = useRef(true);
  const { formatMoney } = useCurrency();

  useEffect(() => {
    inputRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    onClose();
  }, [pathname, onClose]);

  const categories = useMemo(() => Array.from(new Set(items.map((item) => item.category))), [items]);
  const term = query.trim().toLowerCase();
  const results = term ? items.filter((item) => `${item.title} ${item.category}`.toLowerCase().includes(term)) : [];

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
      <div className="search-bar">
        <Search size={20} aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products"
          aria-label="Search products"
        />
        <button className="icon-button" aria-label="Close search" onClick={onClose}><X size={21} /></button>
      </div>

      {!term && (
        <div className="search-suggest">
          <p className="eyebrow">BROWSE</p>
          <div className="search-chips">
            {categories.map((category) => <button key={category} onClick={() => setQuery(category)}>{category}</button>)}
          </div>
          <div className="search-links">
            <Link href="/collections/men" onClick={onClose}>Men ↗</Link>
            <Link href="/collections/women" onClick={onClose}>Women ↗</Link>
            <Link href="/collections/essentials" onClick={onClose}>Essentials ↗</Link>
            <Link href="/collections/active" onClick={onClose}>Active ↗</Link>
          </div>
        </div>
      )}

      {term && results.length > 0 && (
        <div className="search-results">
          {results.map((item) => (
            <Link key={item.handle} href={`/products/${item.handle}`} className="search-result" onClick={onClose}>
              <div className="search-result-image">
                {item.image && <Image src={item.image} alt={item.title} fill sizes="200px" />}
              </div>
              <h3>{item.title}</h3>
              <p>{formatMoney(item.price)}</p>
            </Link>
          ))}
        </div>
      )}

      {term && results.length === 0 && (
        <p className="search-empty">No results for “{query.trim()}”. Try another word, or browse the collections.</p>
      )}
    </div>
  );
}
