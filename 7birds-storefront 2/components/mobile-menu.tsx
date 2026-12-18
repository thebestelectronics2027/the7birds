"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { helpNav, mainNav } from "@/lib/site-config";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const firstRender = useRef(true);

  // Close the drawer after navigating to another page.
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    onClose();
  }, [pathname, onClose]);

  // Lock page scroll and allow Escape to close while open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      <div className={`panel-backdrop${open ? " open" : ""}`} onClick={onClose} aria-hidden="true" />
      <aside className={`menu-drawer${open ? " open" : ""}`} aria-label="Main menu" aria-hidden={!open} inert={!open}>
        <div className="menu-drawer-head">
          <Link href="/" className="wordmark">7BIRDS</Link>
          <button className="icon-button" aria-label="Close menu" onClick={onClose}><X size={21} /></button>
        </div>
        <nav className="menu-primary">
          {mainNav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <nav className="menu-secondary">
          {helpNav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
      </aside>
    </>
  );
}
