"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import clsx from "clsx";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={clsx(
        "inline-flex items-center gap-1 rounded-full border border-ligne p-0.5 font-mono text-xs",
        className,
      )}
      role="group"
      aria-label="Language / Langue"
    >
      {(["fr", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
          className={clsx(
            "focus-ring rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors",
            locale === code
              ? "bg-encre text-papier"
              : "text-ardoise hover:text-encre",
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
