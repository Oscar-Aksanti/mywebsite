"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import fr from "./fr.json";
import en from "./en.json";

export type Locale = "fr" | "en";

const dictionaries = { fr, en } as const;

// Dictionary shape is identical across locales — infer it from the French one.
export type Dictionary = typeof fr;

const STORAGE_KEY = "datalendo-lang";

function getNestedString(dict: Dictionary, path: string): string {
  const value = path
    .split(".")
    .reduce<unknown>(
      (acc, key) =>
        acc && typeof acc === "object" ? (acc as Record<string, unknown>)[key] : undefined,
      dict,
    );
  return typeof value === "string" ? value : path;
}

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Dot-path string lookup, e.g. t("hero.ctaPrimary") */
  t: (path: string) => string;
  /** Full dictionary for the current locale — use for arrays/objects (lists, paragraphs). */
  dict: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  // Runs once after hydration — never during the server render, so there is
  // no hydration mismatch, only a normal post-mount state update.
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "fr" || stored === "en") {
      setLocaleState(stored);
      return;
    }
    if (window.navigator.language?.toLowerCase().startsWith("en")) {
      setLocaleState("en");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const t = useCallback(
    (path: string) => getNestedString(dictionaries[locale], path),
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, t, dict: dictionaries[locale] }),
    [locale, setLocale, t],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
