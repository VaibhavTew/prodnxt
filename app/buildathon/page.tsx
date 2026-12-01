import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PartnershipCTA } from "@/components/partnerships";
import ProdathonChallenges from "@/components/ProdathonChallenges";

export const metadata: Metadata = {
  title: "Prodathon",
  description: "A guided campus AI buildathon where students practise product discovery, test AI prototypes, present a demo and document their work for a portfolio.",
};

const outcomes = [
  { title: "Product discovery", body: "Identify who has the problem, compare possible solutions and write a brief with a clear goal." },
  { title: "Practical AI skills", body: "Choose an AI tool for the task, refine instructions and review where its answers need a human check." },
  { title: "Team collaboration", body: "Divide work across research, building and testing, then bring it together in one demo." },
  { title: "Prototype testing", body: "Try the prototype on example inputs, record what breaks and improve the parts that matter most." },
  { title: "Demo & feedback", body: "Explain the problem, show the prototype in action and use instructor feedback to plan what to improve." },
  { title: "A portfolio project", body: "Document the brief, prototype and what changed during testing so students can discuss their work in interviews." },
];

const stages = [
  { title: "Define the challenge", body: "Teams agree on who they’re building for, narrow the scope and decide what a useful first version should do." },
  { title: "Build and test", body: "Students turn the brief into a working proof of concept, try it on sample cases and get guidance when they’re stuck." },
  { title: "Demo and reflect", body: "Teams present what they built, explain what testing revealed and choose the next improvement." },
];

export default function BuildathonPage() {
  return (
    <>
      <section className="prodathon-hero">
        <div className="container grid items-center gap-8 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:py-20">
          <div>
            <p className="eyebrow text-[#d5c4ff]">Campus AI buildathon</p>
            <h1 className="h-display mt-4 text-[#fff]">
              Prodathon<span className="block text-[#d5c4ff]">Build, test, demo.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#eee5ff]">
              A guided sprint for colleges and universities. Student teams solve a problem, test an AI prototype and explain their decisions in a live demo.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/colleges#partner" className="btn bg-[#eee5ff] text-[#271943] hover:bg-[#fff]">Bring Prodathon to campus</Link>
              <a href="#student-outcomes" className="btn border border-[#a18abf] text-[#fff] hover:bg-[#35264b]">See student outcomes</a>
            </div>
          </div>
          <Image
            src="/partnerships/prodathon-student-team.webp"
            alt="Illustration of three students collaborating on a laptop in a campus lab"
            width={1248}
            height={832}
            sizes="(min-width: 1024px) 580px, calc(100vw - 40px)"
            priority
            className="aspect-[3/2] w-full rounded-[1.75rem] border border-[#6f5689] object-cover shadow-2xl"
          />
        </div>
      </section>

      <section className="section" id="student-outcomes" aria-labelledby="student-outcomes-title">
        <div className="container">
          <h2 id="student-outcomes-title" className="marketing-heading">What students take away</h2>
          <p className="lead mt-3 max-w-2xl">Teams leave with a prototype, a demo, and a record of how they made and tested their decisions.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {outcomes.map((outcome) => (
              <article key={outcome.title} className="rounded-2xl border border-[#e1d8ee] bg-ink-800 p-5 shadow-[0_8px_20px_-18px_rgba(48,24,90,.45)] sm:p-6">
                <h3 className="border-l-2 border-[#8a61ee] pl-3 text-xl font-bold">{outcome.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{outcome.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProdathonChallenges />

      <section className="section border-b border-line bg-ink-800" aria-labelledby="prodathon-process-title">
        <div className="container grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
          <div>
            <h2 id="prodathon-process-title" className="marketing-heading">How the sprint works</h2>
          </div>
          <ol className="grid gap-4">
            {stages.map((stage, index) => (
              <li key={stage.title} className="grid grid-cols-[2.25rem_1fr] items-start gap-4 rounded-2xl border border-line bg-ink p-5 sm:p-6">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#eee7ff] font-display text-lg font-bold text-accent-deep" aria-hidden>{index + 1}</span>
                <div>
                  <h3 className="text-xl font-bold">{stage.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{stage.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-[#eeeaff] py-10 sm:py-12">
        <div className="container flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-2xl">
            <h2 className="h-section">Use Prodathon as a course capstone</h2>
            <p className="lead mt-3">Pair the sprint with Product Management or Applied AI teaching so students can use what they learned in class on a problem their team chooses.</p>
          </div>
          <Link href="/workshops" className="btn-ghost">Explore teaching modules</Link>
        </div>
      </section>
      <PartnershipCTA title="Plan a Prodathon for your campus." />
    </>
  );
}
