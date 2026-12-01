import Link from "next/link";
import type { Workshop } from "@/lib/types";

export default function ModuleTile({ w }: { w: Workshop }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-800 transition hover:border-accent/40 hover:shadow-glow focus-within:border-accent/40">
      {w.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={w.image} alt="" className="aspect-[3/1] w-full border-b border-line object-cover" loading="lazy" />
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-sm font-medium text-muted">{w.duration}</p>
        <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
          <Link href={`/workshops/${w.slug}`} className="after:absolute after:inset-0">
            {w.title}
          </Link>
        </h3>
        <p className="mb-5 mt-3 leading-relaxed text-muted">{w.tagline}</p>
        <span className="mt-auto text-sm font-semibold text-accent group-hover:underline" aria-hidden>View curriculum</span>
      </div>
    </article>
  );
}
