"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { CartLine } from "@/lib/types";

type CartContextValue = {
  lines: CartLine[];
  add: (line: Omit<CartLine, "quantity">) => void;
  update: (merchandiseId: string, quantity: number) => void;
  remove: (merchandiseId: string) => void;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const value = useMemo(() => ({
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    add: (line: Omit<CartLine, "quantity">) => setLines((current) => {
      const existing = current.find((item) => item.merchandiseId === line.merchandiseId);
      return existing
        ? current.map((item) => item.merchandiseId === line.merchandiseId ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...line, quantity: 1 }];
    }),
    update: (merchandiseId: string, quantity: number) => setLines((current) =>
      quantity <= 0
        ? current.filter((line) => line.merchandiseId !== merchandiseId)
        : current.map((line) => line.merchandiseId === merchandiseId ? { ...line, quantity } : line)
    ),
    remove: (merchandiseId: string) => setLines((current) => current.filter((line) => line.merchandiseId !== merchandiseId))
  }), [lines]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
