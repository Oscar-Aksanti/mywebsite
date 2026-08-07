"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/Container";
import { DataRevealChart } from "@/components/DataRevealChart";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { RotatingTagline } from "@/components/RotatingTagline";
import { stats } from "@/lib/data/stats";

export function Hero() {
  const { t, dict } = useLanguage();

  return (
    <section id="accueil" className="dot-grid relative border-b border-ligne pt-32 pb-20 sm:pt-40">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ardoise">
              {t("hero.eyebrow")}
            </p>

            <RotatingTagline
              taglines={dict.hero.taglines}
              className="mt-5 min-h-[120px] font-display text-4xl font-semibold leading-[1.08] tracking-tight text-encre sm:min-h-[160px] sm:text-5xl lg:min-h-[180px] lg:text-[3.4rem]"
            />

            <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-ardoise">
              {t("hero.subtitle")}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#formations"
                className="focus-ring rounded-full bg-terracottaDeep px-7 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                {t("hero.ctaPrimary")}
              </a>
              <a
                href="#contact"
                className="focus-ring rounded-full border border-encre px-7 py-3.5 text-sm font-medium text-encre transition-colors hover:bg-encre hover:text-papier"
              >
                {t("hero.ctaSecondary")}
              </a>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-ligne pt-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <AnimatedCounter
                  key={stat.id}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={t(`stats.${stat.id}`)}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <DataRevealChart />

            <div className="relative ml-6 mt-8 sm:ml-10">
              <div
                aria-hidden
                className="absolute -left-4 -top-4 h-full w-full border border-terracotta/50"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-ligne bg-white">
                <Image
                  src="/images/oscar-hero.png"
                  alt={t("hero.photoAlt")}
                  fill
                  priority
                  sizes="(min-width: 1024px) 360px, 80vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
