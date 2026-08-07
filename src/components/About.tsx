"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";

export function About() {
  const { t, dict } = useLanguage();

  return (
    <section id="apropos" className="border-b border-ligne py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ardoise">
              {t("about.kicker")}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-encre sm:text-4xl">
              {t("about.title")}
            </h2>
          </ScrollReveal>

          <div className="lg:col-span-7 lg:col-start-6">
            {dict.about.paragraphs.map((paragraph, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <p className="mb-6 max-w-2xl text-balance text-base leading-relaxed text-ardoise last:mb-0">
                  {paragraph}
                </p>
              </ScrollReveal>
            ))}

            <ScrollReveal delay={0.15}>
              <p className="mt-10 max-w-2xl border-l-2 border-terracotta pl-6 font-display text-xl font-medium leading-snug text-encre">
                {t("about.mission")}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="mt-10 flex items-center gap-3 border-t border-ligne pt-6">
                <span className="font-mono text-xs uppercase tracking-wide text-ardoise">
                  {t("about.credentialsLabel")}
                </span>
                <span className="h-px w-8 bg-ligne" aria-hidden />
                <span className="text-sm text-encre">{t("about.credentials")}</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
