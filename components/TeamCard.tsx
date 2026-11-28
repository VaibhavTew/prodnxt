import type { TeamMember } from "@/lib/types";

const initials = (name: string) => name.split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

export default function TeamCard({ m }: { m: TeamMember }) {
  const companies = m.companies ?? [];
  return (
    <article className="card flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center gap-4">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-ink-900">
          {m.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={m.image} alt={m.name} width={80} height={80} className="h-full w-full object-cover object-[50%_20%]" loading="lazy" />
          ) : <div className="grid h-full w-full place-items-center text-2xl font-semibold text-accent">{initials(m.name)}</div>}
        </div>
        <div className="min-w-0">
          {m.tag && <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-muted">{m.tag}</p>}
          <h3 className="mt-1 text-xl font-semibold">{m.name}</h3>
          <p className="mt-1 text-sm font-medium leading-snug text-accent">{m.role}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{m.bio}</p>
      {companies.length > 0 && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-muted">Experience at</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {companies.map((company) => (
              <li key={company.name} className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-2">
                {company.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={company.logo} alt="" className="h-5 w-7 object-contain" loading="lazy" />
                )}
                <span className="text-xs font-medium text-zinc-300">{company.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {m.education && <p className="mt-3 text-xs text-muted"><span className="font-medium text-zinc-300">Education</span> · {m.education}</p>}
      {m.highlights && m.highlights.length > 0 && (
        <ul aria-label="Expertise" className="mt-auto flex flex-wrap gap-x-3 gap-y-1.5 pt-4">
          {m.highlights.map((highlight) => <li key={highlight} className="text-xs text-accent">{highlight}</li>)}
        </ul>
      )}
    </article>
  );
}
