"use client";

import { Mail, MessageCircle, Send } from "lucide-react";
import { LinkedinIcon, YoutubeIcon } from "@/components/icons/BrandIcons";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/Container";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { links } from "@/lib/data/links";

const NAV_ITEMS = [
  { href: "#accueil", key: "home" },
  { href: "#apropos", key: "about" },
  { href: "#formations", key: "formations" },
  { href: "#offres", key: "offres" },
  { href: "#portfolio", key: "portfolio" },
  { href: "#contact", key: "contact" },
] as const;

const SOCIAL_LINKS = [
  { key: "email", icon: Mail, href: `mailto:${links.email}` },
  { key: "whatsapp", icon: MessageCircle, href: links.whatsapp },
  { key: "linkedin", icon: LinkedinIcon, href: links.linkedin },
  { key: "youtube", icon: YoutubeIcon, href: links.youtubeChannel },
  { key: "telegram", icon: Send, href: links.telegram },
] as const;

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-ligne bg-white/60">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-encre">
              Oscar Aksanti
            </p>
            <p className="mt-3 max-w-xs text-sm text-ardoise">{t("footer.tagline")}</p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-ardoise">
              {t("footer.navTitle")}
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="focus-ring rounded text-sm text-encre transition-colors hover:text-terracottaDeep"
                  >
                    {t(`nav.${item.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-ardoise">
              {t("footer.socialTitle")}
            </p>
            <ul className="mt-4 flex items-center gap-4">
              {SOCIAL_LINKS.map(({ key, icon: Icon, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    target={key === "email" ? undefined : "_blank"}
                    rel={key === "email" ? undefined : "noopener noreferrer"}
                    aria-label={key}
                    className="focus-ring flex text-ardoise transition-colors hover:text-terracotta"
                  >
                    <Icon size={18} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ligne pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ardoise">{t("footer.rights")}</p>
          <LanguageSwitcher />
        </div>
      </Container>
    </footer>
  );
}
