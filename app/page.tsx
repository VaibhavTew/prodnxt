import Image from "next/image";
import Link from "next/link";
import CollegeMarquee from "@/components/CollegeMarquee";
import ModuleTile from "@/components/ModuleTile";
import { PartnershipCTA, PartnershipProcess } from "@/components/partnerships";
import { getContent } from "@/lib/store";

export default async function Home() {
  const { workshops } = await getContent();
  const programs = workshops.filter((workshop) => workshop.published);

  return (
    <>
      <section className="marketing-hero border-b border-line">
        <div className="container grid items-center gap-10 pb-14 pt-12 sm:py-16 lg:grid-cols-[1.02fr_1fr] lg:gap-12 lg:py-20">
          <div>
            <p className="eyebrow">Learning & development partnerships</p>
            <h1 className="mt-5 max-w-xl font-display text-[clamp(2.625rem,5.3vw,4.65rem)] font-bold leading-[1.04] tracking-[-.06em]">
              Empowering Colleges to Build{" "}
              <span className="block text-accent">AI-Ready Talent</span>
            </h1>
            <p className="lead mt-6 max-w-lg">
              We partner with colleges and universities to run short, standalone bootcamps in Product Management and Applied AI. We also train employees through hands-on programs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/colleges#partner" className="btn-primary">Partner with us</Link>
              <Link href="/workshops" className="btn-ghost">Explore bootcamps</Link>
            </div>
          </div>
          <div className="hero-visual">
            <Image
              src="/partnerships/live-workshop.webp"
              alt="Illustration of a facilitator guiding a group through a hands-on workshop"
              width={1250}
              height={833}
              sizes="(min-width: 1024px) 560px, calc(100vw - 40px)"
              priority
              className="h-full w-full object-cover object-center"
            />
            <div className="hero-caption">
              <span className="block font-display text-lg font-semibold">Live, instructor-led learning</span>
              <span className="text-sm text-[#e1dbff]">Case studies, guided labs and applied projects</span>
            </div>
          </div>
        </div>
      </section>

      <CollegeMarquee />

      <section className="section">
        <div className="container">
          <h2 className="marketing-heading">Training for campuses and teams.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="audience-card bg-[#eeeaff]">
              <p className="eyebrow">For colleges & universities</p>
              <h3 className="mt-4 text-3xl font-bold">Host a bootcamp on your campus.</h3>
              <p className="mt-4 max-w-md leading-relaxed text-muted">Give students a few days of guided practice and project work. We agree on the topics and schedule with your college, and can also run résumé workshops and placement preparation.</p>
              <Link href="/colleges#colleges" className="btn-ghost mt-auto self-start">Campus partnerships</Link>
            </article>
            <article className="audience-card bg-[#edf4f7]">
              <p className="eyebrow">For organisations</p>
              <h3 className="mt-4 text-3xl font-bold">Help employees apply new skills at work.</h3>
              <p className="mt-4 max-w-md leading-relaxed text-muted">Build training around your team’s roles and workflows. Employees learn through live instruction, guided practice and a project drawn from their work.</p>
              <Link href="/colleges#companies" className="btn-ghost mt-auto self-start">Employee training</Link>
            </article>
          </div>
        </div>
      </section>

      {programs.length > 0 && (
        <section className="section border-y border-line bg-ink-800" id="modules">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <h2 className="marketing-heading">Explore our bootcamps.</h2>
                <p className="lead mt-4 max-w-2xl">Give learners a chance to practise product decisions, build AI workflows and present working prototypes.</p>
              </div>
              <Link href="/workshops" className="btn-ghost">View all bootcamps</Link>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-2">
              {programs.map((workshop) => <ModuleTile key={workshop.slug} w={workshop} />)}
            </div>
          </div>
        </section>
      )}

      <PartnershipProcess />

      <section className="border-t border-line bg-[#eeeaff] py-10 sm:py-12">
        <div className="container flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="h-section">Prodathon</h2>
            <p className="lead mt-3 max-w-2xl">A guided campus buildathon where students go from an idea to an AI prototype and explain how it works.</p>
          </div>
          <Link href="/buildathon" className="btn-ghost">See how it works</Link>
        </div>
      </section>

      <PartnershipCTA />
    </>
  );
}
