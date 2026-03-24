"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import en from "./locales/en.json";
import km from "./locales/km.json";

export type Locale = "en" | "km";
export type Currency = "USD" | "KHR";

type TranslationValue = string | { [key: string]: TranslationValue };
type TranslationMap = { [key: string]: TranslationValue };

const translations: Record<Locale, TranslationMap> = { en, km };

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, vars?: Record<string, string>) => string;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function resolve(obj: TranslationMap, path: string): string {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current == null || typeof current !== "object") return path;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === "string" ? current : path;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [currency, setCurrencyState] = useState<Currency>("USD");

  useEffect(() => {
    const storedLocale = localStorage.getItem("samki-locale") as Locale | null;
    if (storedLocale === "en" || storedLocale === "km") {
      setLocaleState(storedLocale);
    }
    const storedCurrency = localStorage.getItem("samki-currency") as Currency | null;
    if (storedCurrency === "USD" || storedCurrency === "KHR") {
      setCurrencyState(storedCurrency);
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    localStorage.setItem("samki-locale", next);
  }, []);

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next);
    localStorage.setItem("samki-currency", next);
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string>) => {
      let result = resolve(translations[locale], key);
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          result = result.replace(`{${k}}`, v);
        }
      }
      return result;
    },
    [locale],
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, currency, setCurrency }}>
      <div className={locale === "km" ? "font-khmer [&_*]:font-khmer" : undefined}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useTranslation must be used within LanguageProvider");
  return ctx;
}

export function useCurrency() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useCurrency must be used within LanguageProvider");
  return { currency: ctx.currency, setCurrency: ctx.setCurrency };
}
