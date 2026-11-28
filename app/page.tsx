import Link from "next/link";
import { getContent } from "@/lib/store";
import { getProgress } from "@/lib/progress";
import ProgressBar from "@/components/ProgressBar";
import ModuleTile from "@/components/ModuleTile";
import Reveal from "@/components/Reveal";
import { SectionHeading } from "@/components/ui";
import { CTABand, HowItWorks, SocialProof } from "@/components/sections";

export default async function Home() {
  const [content, progress] = await Promise.all([getContent(), getProgress()]);
  const workshops = content.workshops.filter((w) => w.published);
  const prizes = content.hackathon.prizes.slice(0, 2);

  return (
    <>
      <section className="border-b border-line">
        <div className="container grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">Free AI buildathon · For students</p>
            <h1 className="h-display mt-6 max-w-2xl">
              Build with AI.<br /><span className="text-accent">Make it real.</span>
            </h1>
            <p className="lead mt-6 max-w-lg">
              Turn an idea into a working AI product, solo or with a team. Top entries present to industry judges and compete for prizes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/register" target="_blank" rel="noopener noreferrer" className="btn-primary">Register free <span aria-hidden>↗</span></a>
              <Link href="/workshops" className="btn-ghost">Explore bootcamps</Link>
            </div>
            <p className="mt-5 text-sm text-muted">Online · Teams of 1–4 · All experience levels</p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-line bg-ink-800 shadow-[0_16px_60px_-32px_rgba(30,25,70,.2)]">
            <div className="bg-accent/[.035] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="eyebrow">Prodathon</p>
                <span className="text-sm text-muted">{content.hackathon.dateLabel}</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{prizes.length > 0 ? "Buildathon prizes" : "Buildathon details"}</h2>
              {prizes.length > 0 && <dl className="mt-4 divide-y divide-line">
                {prizes.map((prize) => (
                  <div key={prize.place} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <dt className="text-sm text-muted">{prize.place} prize</dt>
                    <dd className="font-display text-xl font-semibold text-white">{prize.reward.split(" — ")[0]}</dd>
                  </div>
                ))}
              </dl>}
              <Link href="/buildathon" className="mt-5 inline-block text-sm font-semibold text-accent hover:underline">View event details</Link>
            </div>
            {progress && <ProgressBar data={progress} variant="compact" className="border-t border-line p-6 sm:p-8" />}
          </div>
        </div>
      </section>

      <HowItWorks />

      {workshops.length > 0 && <section className="section border-y border-line bg-ink-900" id="workshops">
        <div className="container">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading eyebrow="Live programs" title="Build skills you can show." sub="Work with instructors and turn what you learn into a project for your portfolio." />
            <Link href="/workshops" className="shrink-0 text-sm font-semibold text-accent hover:underline">All programs <span aria-hidden>→</span></Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {workshops.map((w, i) => (
              <Reveal key={w.slug} delay={i * 60}><ModuleTile w={w} currency={content.site.currency} index={i} /></Reveal>
            ))}
          </div>
        </div>
      </section>}

      <SocialProof content={content} />
      <CTABand />
    </>
  );
}
