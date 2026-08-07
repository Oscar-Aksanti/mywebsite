"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PricingCard } from "@/components/PricingCard";
import { offres } from "@/lib/data/offres";

export function Offres() {
  const { t, dict } = useLanguage();

  return (
    <section id="offres" className="border-b border-ligne bg-white/60 py-24 sm:py-32">
      <Container>
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ardoise">
            {t("offres.kicker")}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-encre sm:text-4xl">
            {t("offres.title")}
          </h2>
          <p className="mt-3 text-balance text-ardoise">{t("offres.subtitle")}</p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
          {offres.map((offre, i) => {
            const copy = dict.offres.items[offre.id as keyof typeof dict.offres.items];
            return (
              <ScrollReveal key={offre.id} delay={i * 0.08}>
                <PricingCard
                  offre={offre}
                  name={copy.name}
                  idealIf={copy.idealIf}
                  included={copy.included}
                  idealIfLabel={t("offres.idealIfLabel")}
                  includedLabel={t("offres.includedLabel")}
                  oneTimeLabel={t("offres.oneTime")}
                  ctaLabel={t("offres.ctaLabel")}
                  popularBadge={t("offres.popularBadge")}
                />
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
