"use client";

import { ArrowUpRight, LayoutGrid } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";
import { links } from "@/lib/data/links";

export function PortfolioFreelance() {
  const { t } = useLanguage();

  return (
    <section id="portfolio" className="border-b border-ligne py-24 sm:py-32">
      <Container>
        <ScrollReveal className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ardoise">
            {t("portfolio.kicker")}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-encre sm:text-4xl">
            {t("portfolio.title")}
          </h2>
          <p className="mt-3 text-ardoise">{t("portfolio.subtitle")}</p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <ScrollReveal>
            <a
              href={links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group flex items-center justify-between border border-ligne bg-white p-8 transition-colors hover:border-encre/40"
            >
              <span className="flex items-center gap-4">
                <LayoutGrid size={22} className="text-terracotta" aria-hidden />
                <span className="font-display text-lg font-semibold text-encre">
                  {t("portfolio.portfolioCta")}
                </span>
              </span>
              <ArrowUpRight
                size={20}
                className="text-ardoise transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group flex items-center justify-between border border-ligne bg-white p-8 transition-colors hover:border-encre/40"
            >
              <span className="flex items-center gap-4">
                <GithubIcon size={22} className="text-terracotta" />
                <span className="font-display text-lg font-semibold text-encre">
                  {t("portfolio.githubCta")}
                </span>
              </span>
              <ArrowUpRight
                size={20}
                className="text-ardoise transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 bg-encre p-10 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-papier/60">
                {t("freelance.kicker")}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-papier">
                {t("freelance.title")}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-papier/70">
                {t("freelance.text")}
              </p>
            </div>
            <a
              href="#contact"
              className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-papier px-7 py-3.5 text-sm font-medium text-encre transition-transform hover:-translate-y-0.5"
            >
              {t("freelance.cta")}
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
