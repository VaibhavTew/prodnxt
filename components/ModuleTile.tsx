import Link from "next/link";
import type { Workshop } from "@/lib/types";
import { formatPrice } from "@/lib/format";

export default function ModuleTile({ w, currency, index = 0 }: { w: Workshop; currency: string; index?: number }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-800 transition duration-200 hover:border-accent/40 hover:shadow-[0_8px_30px_-16px_rgba(30,25,70,.15)]">
      <Link href={`/workshops/${w.slug}`} className="absolute inset-0 z-10 rounded-2xl" aria-label={`${w.title} — details`} />
      <div className="relative h-40 overflow-hidden sm:h-44 border-b border-line">
        {w.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={w.image} alt="" className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center p-5" style={{ backgroundColor: ["#EEEBFC", "#EDF2F5", "#F3F0E9"][index % 3] }} aria-hidden>
            <svg viewBox="0 0 64 64" className="h-16 w-16 text-accent/25" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="8" y="8" width="36" height="36" rx="8" /><rect x="20" y="20" width="36" height="36" rx="8" /><path d="M26 39l7-7-7-7m12 14h7" />
            </svg>
          </div>
        )}
        {w.tag && <span className="absolute left-4 top-4 rounded-md border border-line bg-ink-800 px-2.5 py-1 text-xs font-medium text-white">{w.tag}</span>}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-xs font-medium text-muted">{w.level}</p>
        <h3 className="mt-2 text-2xl font-semibold leading-snug">{w.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{w.tagline}</p>
        {w.tools && w.tools.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools you will use">
            {w.tools.slice(0, 5).map((tool) => <li key={tool} className="rounded-full border border-line bg-ink px-3 py-1 text-xs text-muted">{tool}</li>)}
          </ul>
        )}
        <p className="mt-5 text-xs text-muted">{w.duration}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-line pt-4">
          <div>
            <p className="flex flex-wrap items-baseline gap-x-2 font-display">
              <span className="text-xl font-semibold text-white">{formatPrice(w.price, currency)}</span>
              {w.compareAtPrice && w.compareAtPrice > w.price && <span className="text-xs text-muted line-through">{formatPrice(w.compareAtPrice, currency)}</span>}
            </p>
            {w.emiPerMonth && <p className="mt-1 text-xs text-muted">EMI from {formatPrice(w.emiPerMonth, currency)}/mo</p>}
          </div>
          <span className="shrink-0 text-sm font-semibold text-accent" aria-hidden>View program →</span>
        </div>
      </div>
    </article>
  );
}
