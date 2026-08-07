"use client";

import { ArrowUpRight } from "lucide-react";
import { YoutubeIcon } from "@/components/icons/BrandIcons";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FormationCard } from "@/components/FormationCard";
import { formations } from "@/lib/data/formations";
import { links } from "@/lib/data/links";

export function Formations() {
  const { t } = useLanguage();

  return (
    <section id="formations" className="border-b border-ligne py-24 sm:py-32">
      <Container>
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ardoise">
            {t("formations.kicker")}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-encre sm:text-4xl">
            {t("formations.title")}
          </h2>
          <p className="mt-3 text-balance text-ardoise">{t("formations.subtitle")}</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-encre bg-encre p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="font-display text-xl font-semibold text-papier">
                {t("formations.signupTitle")}
              </h3>
              <p className="mt-2 max-w-md text-sm text-papier/70">
                {t("formations.signupSubtitle")}
              </p>
            </div>
            <a
              href={links.freeSignup}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-amber px-7 py-3.5 text-sm font-medium text-encre transition-transform hover:-translate-y-0.5"
            >
              {t("formations.signupCta")}
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {formations.map((formation, i) => (
            <ScrollReveal key={formation.id} delay={(i % 4) * 0.05}>
              <FormationCard
                formation={formation}
                title={t(`formations.items.${formation.id}.title`)}
                freeBadgeLabel={t("formations.freeBadge")}
                watchLabel={t("formations.watchCta")}
                durationUnit={t("formations.durationUnit")}
              />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 flex justify-center">
            <a
              href={links.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-encre px-7 py-3.5 text-sm font-medium text-encre transition-colors hover:bg-encre hover:text-papier"
            >
              <YoutubeIcon size={18} />
              {t("formations.channelCta")}
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
