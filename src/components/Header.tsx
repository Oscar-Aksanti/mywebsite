"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Container } from "@/components/Container";

const NAV_ITEMS = [
  { href: "#accueil", key: "home" },
  { href: "#apropos", key: "about" },
  { href: "#formations", key: "formations" },
  { href: "#offres", key: "offres" },
  { href: "#portfolio", key: "portfolio" },
  { href: "#contact", key: "contact" },
] as const;

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || mobileOpen
          ? "bg-papier/90 backdrop-blur-md border-b border-ligne"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-3 focus:z-50 focus:rounded focus:bg-encre focus:px-4 focus:py-2 focus:text-papier"
      >
        {t("nav.skipToContent")}
      </a>
      <Container className="flex h-20 items-center justify-between">
        <a
          href="#accueil"
          className="focus-ring rounded font-display text-lg font-semibold tracking-tight"
        >
          Oscar Aksanti
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded text-sm text-ardoise transition-colors hover:text-encre"
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <a
            href="#offres"
            className="focus-ring rounded-full bg-encre px-5 py-2.5 text-sm font-medium text-papier transition-colors hover:bg-terracottaDeep"
          >
            {t("nav.cta")}
          </a>
        </div>

        <button
          type="button"
          className="focus-ring rounded p-2 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {mobileOpen && (
        <div className="border-t border-ligne bg-papier px-6 pb-8 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="focus-ring rounded py-3 text-base text-encre"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between border-t border-ligne pt-4">
            <LanguageSwitcher />
            <a
              href="#offres"
              onClick={() => setMobileOpen(false)}
              className="focus-ring rounded-full bg-encre px-5 py-2.5 text-sm font-medium text-papier"
            >
              {t("nav.cta")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
