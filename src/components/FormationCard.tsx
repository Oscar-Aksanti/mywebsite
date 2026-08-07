import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { type Formation, youtubeUrl } from "@/lib/data/formations";

export function FormationCard({
  formation,
  title,
  freeBadgeLabel,
  watchLabel,
  durationUnit,
}: {
  formation: Formation;
  title: string;
  freeBadgeLabel: string;
  watchLabel: string;
  durationUnit: string;
}) {
  return (
    <div className="group flex flex-col border border-ligne bg-white transition-colors hover:border-encre/40">
      <div className="relative aspect-video w-full overflow-hidden bg-encre/5">
        <Image
          src={formation.image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          {formation.durationHours && (
            <span className="rounded-sm border border-ligne px-2 py-0.5 font-mono text-[11px] text-ardoise">
              {formation.durationHours}
              {durationUnit}
            </span>
          )}
          {formation.hasCertificate && (
            <span className="rounded-sm bg-amber/15 px-2 py-0.5 font-mono text-[11px] text-encre">
              {freeBadgeLabel}
            </span>
          )}
        </div>

        <h3 className="mt-3 flex-1 font-display text-base font-semibold leading-snug text-encre">
          {title}
        </h3>

        <a
          href={youtubeUrl(formation.videoId)}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-4 inline-flex items-center gap-2 text-sm font-medium text-terracottaDeep transition-colors hover:text-encre"
        >
          <PlayCircle size={16} aria-hidden />
          {watchLabel}
        </a>
      </div>
    </div>
  );
}
