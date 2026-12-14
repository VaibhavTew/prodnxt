import { vaibhavPortrait } from "@/lib/defaults";
import type { TeamMember } from "@/lib/types";

const companyList = new Intl.ListFormat("en", { type: "conjunction" });

export default function TeamCard({ member }: { member: TeamMember }) {
  const { name, role, tag, image, bio, linkedin, companies } = member;
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase();
  const employers = companyList.format(companies?.map((company) => company.name) ?? []);
  const portraitFraming = image === vaibhavPortrait ? "origin-[50%_12%] scale-[1.35]" : "";

  return (
    <article className="card flex min-w-0 flex-col gap-4 break-words rounded-3xl p-4 shadow-sm sm:gap-5 sm:p-5 lg:p-6">
      <header className="flex items-center gap-4 lg:gap-6">
        <div className="relative grid size-20 shrink-0 place-items-center self-start overflow-hidden rounded-xl bg-[#eeeaff] min-[375px]:size-24 lg:size-32 lg:rounded-2xl">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover object-[50%_12%] ${portraitFraming}`}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <span aria-hidden="true" className="text-3xl font-bold text-accent-deep">{initials}</span>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="text-2xl font-bold leading-tight sm:text-3xl">{name}</h3>
          {tag && <p className="mt-1 text-sm font-semibold text-accent-deep">{tag}</p>}
          {role && <p className="mt-1 text-sm leading-snug text-muted">{role}</p>}
        </div>
      </header>
      {bio && <p className="leading-relaxed text-zinc-300">{bio}</p>}
      {(employers || linkedin) && (
        <div className="mt-auto border-t border-line pt-3 sm:pt-4">
          {employers && (
            <p className="text-sm leading-relaxed text-muted"><span className="font-semibold text-white">Experience at</span> {employers}</p>
          )}
          {linkedin && (
            <a href={linkedin} aria-label={`LinkedIn profile for ${name}`} className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-accent-deep underline underline-offset-4">
              LinkedIn profile
            </a>
          )}
        </div>
      )}
    </article>
  );
}
