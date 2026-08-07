import { Check } from "lucide-react";
import clsx from "clsx";
import { type Offre } from "@/lib/data/offres";

export function PricingCard({
  offre,
  name,
  idealIf,
  included,
  idealIfLabel,
  includedLabel,
  oneTimeLabel,
  ctaLabel,
  popularBadge,
}: {
  offre: Offre;
  name: string;
  idealIf: string;
  included: string[];
  idealIfLabel: string;
  includedLabel: string;
  oneTimeLabel: string;
  ctaLabel: string;
  popularBadge: string;
}) {
  return (
    <div
      className={clsx(
        "relative flex h-full flex-col border bg-white p-8",
        offre.featured
          ? "border-terracotta lg:-translate-y-3 lg:shadow-[0_0_0_1px_rgba(217,119,87,0.15)]"
          : "border-ligne",
      )}
    >
      {offre.featured && (
        <span className="absolute -top-3 left-8 rounded-full bg-terracottaDeep px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-white">
          {popularBadge}
        </span>
      )}

      <h3 className="font-display text-lg font-semibold text-encre">{name}</h3>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-mono text-4xl font-semibold text-encre">
          {offre.currency}
          {offre.price}
        </span>
        <span className="text-sm text-ardoise">{oneTimeLabel}</span>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-ardoise">
        <span className="font-medium text-encre">{idealIfLabel}</span> {idealIf}
      </p>

      <div className="mt-6 border-t border-ligne pt-6">
        <p className="font-mono text-xs uppercase tracking-wide text-ardoise">
          {includedLabel}
        </p>
        <ul className="mt-4 flex flex-col gap-3">
          {included.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-encre">
              <Check size={16} className="mt-0.5 shrink-0 text-terracotta" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={offre.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={clsx(
          "focus-ring mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition-transform hover:-translate-y-0.5",
          offre.featured
            ? "bg-terracottaDeep text-white"
            : "border border-encre text-encre hover:bg-encre hover:text-papier",
        )}
      >
        {ctaLabel}
      </a>
    </div>
  );
}
