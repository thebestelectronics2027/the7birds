"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { CountryCode, Money } from "@/lib/types";

type CurrencyContextValue = {
  country: CountryCode;
  setCountry: (country: CountryCode) => void;
  formatMoney: (money: Money) => string;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [country, setCountry] = useState<CountryCode>("AE");
  const value = useMemo(() => ({
    country,
    setCountry,
    formatMoney: (money: Money) => {
      const amount = Number(money.amount);
      const currency = country === "AE" ? "AED" : "USD";
      const displayAmount = money.currencyCode === currency
        ? amount
        : country === "US" ? amount / 3.6725 : amount * 3.6725;
      return new Intl.NumberFormat(country === "AE" ? "en-AE" : "en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 0
      }).format(displayAmount);
    }
  }), [country]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used inside CurrencyProvider");
  return context;
}
