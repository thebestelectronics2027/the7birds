 "use client";
import { CurrencyProvider } from "./currency-provider";
import { CartProvider } from "./cart-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return <CurrencyProvider><CartProvider>{children}</CartProvider></CurrencyProvider>;
}
