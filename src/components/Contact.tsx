"use client";

import { Mail, MessageCircle, Send } from "lucide-react";
import { LinkedinIcon, YoutubeIcon } from "@/components/icons/BrandIcons";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ContactForm } from "@/components/ContactForm";
import { links } from "@/lib/data/links";

const DIRECT_LINKS = [
  { key: "email", icon: Mail, href: `mailto:${links.email}`, display: links.email },
  { key: "whatsapp", icon: MessageCircle, href: links.whatsapp, display: "WhatsApp" },
  { key: "linkedin", icon: LinkedinIcon, href: links.linkedin, display: "LinkedIn" },
  { key: "youtube", icon: YoutubeIcon, href: links.youtubeChannel, display: "YouTube" },
  { key: "telegram", icon: Send, href: links.telegram, display: "Telegram" },
] as const;

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ardoise">
              {t("contact.kicker")}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-encre sm:text-4xl">
              {t("contact.title")}
            </h2>
            <p className="mt-3 max-w-md text-ardoise">{t("contact.subtitle")}</p>
            <div className="relative mt-10 max-w-md">
              <ContactForm />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ardoise">
              {t("contact.directTitle")}
            </p>
            <ul className="mt-6 flex flex-col gap-1 border-t border-ligne">
              {DIRECT_LINKS.map(({ key, icon: Icon, href, display }) => (
                <li key={key} className="border-b border-ligne">
                  <a
                    href={href}
                    target={key === "email" ? undefined : "_blank"}
                    rel={key === "email" ? undefined : "noopener noreferrer"}
                    className="focus-ring group flex items-center gap-4 py-4 text-sm text-encre transition-colors hover:text-terracottaDeep"
                  >
                    <Icon size={18} className="text-ardoise group-hover:text-terracotta" aria-hidden />
                    <span className="font-medium">{t(`contact.links.${key}`)}</span>
                    <span className="ml-auto text-ardoise">{display}</span>
                  </a>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
