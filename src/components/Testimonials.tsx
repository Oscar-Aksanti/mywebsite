"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Container } from "@/components/Container";
import { ScrollReveal } from "@/components/ScrollReveal";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-ligne bg-white/60 py-24 sm:py-28">
      <Container>
        <ScrollReveal className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ardoise">
            {t("testimonials.kicker")}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-encre sm:text-4xl">
            {t("testimonials.title")}
          </h2>
          <p className="mt-3 text-ardoise">{t("testimonials.subtitle")}</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:thin] snap-x snap-mandatory">
            {testimonials.map((item, i) => (
              <div
                key={item.id}
                className="shrink-0 snap-start border border-ligne bg-papier p-2"
              >
                <div className="relative h-[380px] w-auto" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
                  <Image
                    src={item.image}
                    alt={`${t("testimonials.altPrefix")} ${i + 1}`}
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
