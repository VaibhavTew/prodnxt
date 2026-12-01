import type { TeamMember } from "@/lib/types";

export default function TeamCard({ m }: { m: TeamMember }) {
  const initials = m.name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase();

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-800">
      <div className="grid items-center gap-6 border-b border-line bg-[#eeeaff] px-6 py-6 sm:grid-cols-[8rem_1fr] sm:px-8">
        <div className="grid aspect-square w-28 place-items-center overflow-hidden rounded-2xl bg-ink-800 text-3xl font-bold text-accent sm:w-32">
          {m.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={m.image} alt="" width={128} height={128} className="h-full w-full object-cover object-[50%_25%]" loading="lazy" />
          ) : initials}
        </div>
        <div>
          {m.tag && <p className="eyebrow">{m.tag}</p>}
          <h3 className="mt-2 text-3xl font-bold">{m.name}</h3>
          <p className="mt-2 font-medium text-muted">{m.role}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="leading-relaxed text-muted">{m.bio}</p>
        {!!m.highlights?.length && (
          <ul aria-label="Areas of expertise" className="mt-5 flex flex-wrap gap-2">
            {m.highlights.map((item) => <li key={item} className="rounded-full bg-[#f2eeff] px-3 py-1 text-sm font-medium text-accent">{item}</li>)}
          </ul>
        )}
        {m.education && <p className="mt-5 text-sm text-muted"><span className="font-semibold text-white">Education</span> · {m.education}</p>}
        {!!m.companies?.length && (
          <div className="mt-auto pt-6">
            <div className="border-t border-line pt-5">
              <p className="text-sm font-semibold text-white">Professional experience</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {m.companies.map((company) => (
                  <li key={company.name} className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-2 text-sm text-muted">
                    {company.logo && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={company.logo} alt="" className="h-5 w-7 object-contain" loading="lazy" />
                    )}
                    {company.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {m.linkedin && <a href={m.linkedin} className="mt-5 self-start text-sm font-semibold text-accent hover:underline">LinkedIn profile</a>}
      </div>
    </article>
  );
}
