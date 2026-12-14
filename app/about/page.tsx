import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/store";
import TeamCard from "@/components/TeamCard";
import { PartnershipCTA } from "@/components/partnerships";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the founders of ProdNxt Academy, a partner for campus bootcamps and workplace training.",
};

const trainingOptions = [
  {
    audience: "For colleges and universities",
    label: "Campus bootcamps",
    href: "/colleges#colleges",
    surface: "border-[#dfd3f8] bg-[#f2ecff]",
  },
  {
    audience: "For organisations",
    label: "Workplace training",
    href: "/colleges#companies",
    surface: "border-[#d6e2ed] bg-[#edf4fa]",
  },
];

export default async function AboutPage() {
  const { team } = await getContent();
  const founderLabel = team.length === 1 ? "Meet the founder" : "Meet the founders";

  return (
    <>
      <section className="marketing-hero border-b border-line" aria-labelledby="about-heading">
        <div className="container grid items-center gap-6 py-8 sm:gap-8 sm:py-12 lg:grid-cols-[1.5fr_1fr] lg:gap-12 lg:py-14">
          <div>
            <p className="eyebrow">About ProdNxt Academy</p>
            <h1 id="about-heading" className="mt-4 max-w-2xl text-balance text-[clamp(2rem,9.2vw,2.5rem)] font-bold leading-[1.06] tracking-[-.05em] sm:text-[clamp(2.5rem,4.75vw,4rem)]">
              Hands-on training for <span className="text-accent">campuses and teams.</span>
            </h1>
            <p className="lead mt-5 max-w-xl">
              We teach product management and applied AI through live instruction. Learners practise on projects tied to their studies or work.
            </p>
            {team.length > 0 && (
              <a href="#team" className="group mt-3 inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-accent-deep">
                <span className="underline decoration-accent/40 underline-offset-4 group-hover:decoration-current">{founderLabel}</span>
                <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>

          <nav aria-label="Training options" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {trainingOptions.map(({ audience, label, href, surface }) => (
              <a key={href} href={href} className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-4 transition-colors hover:border-accent/50 sm:px-5 ${surface}`}>
                <span>
                  <span className="block text-sm font-medium text-muted">{audience}</span>
                  <span className="mt-1 block font-display text-xl font-bold leading-tight text-white">{label}</span>
                </span>
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-ink-800 text-lg text-accent-deep transition-colors group-hover:bg-accent group-hover:text-ink-800">→</span>
              </a>
            ))}
          </nav>
        </div>
      </section>
      {team.length > 0 && (
        <section className="pt-9 sm:pt-12" id="team" aria-labelledby="team-heading" tabIndex={-1}>
          <div className="container">
            <h2 id="team-heading" className="marketing-heading">{founderLabel}</h2>
            <div className="mt-5 grid gap-4 sm:mt-7 sm:gap-5 md:grid-cols-2">
              {team.map((member) => <TeamCard key={member.name} member={member} />)}
            </div>
          </div>
        </section>
      )}
      <PartnershipCTA />
    </>
  );
}
