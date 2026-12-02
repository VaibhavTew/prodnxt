import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProdathonChallenges from "@/components/ProdathonChallenges";

export const metadata: Metadata = {
  title: "Prodathon",
  description: "At Prodathon, an on-campus agentic AI hackathon, student teams build AI agents and pitch to judges. Winning teams share a ₹3 lakh total prize pool.",
};

const benefits = [
  { title: "Hands-on agentic AI skills", body: "Design an agentic workflow and test how your agent uses tools to complete tasks." },
  { title: "Teamwork and pitching", body: "Share the work, explain your decisions and get feedback from judges." },
  { title: "A portfolio project", body: "Turn your agent and pitch deck into a case study you can share in interviews." },
];

const stages = [
  { title: "Pick a problem", body: "Decide who you’re building for and what they need." },
  { title: "Build an AI agent", body: "Set up the agent’s workflow and test it on sample cases." },
  { title: "Pitch to judges", body: "Create a PowerPoint (PPT) pitch deck and present it with a live demo." },
];

export default function BuildathonPage() {
  return (
    <>
      <section className="prodathon-hero">
        <div className="container grid items-center gap-8 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:py-20">
          <div>
            <p className="eyebrow text-[#d5c4ff]">On-campus agentic AI hackathon</p>
            <h1 className="h-display mt-3 text-[#fff]">Prodathon</h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-[#eee5ff]">
              Student teams build AI agents, prepare pitch decks and present to a panel of judges.
            </p>
            <p className="mt-6 border-l-2 border-[#ffd892] pl-4">
              <strong className="block font-display text-4xl font-bold tracking-tight text-[#ffd892] sm:text-5xl">₹3 lakh</strong>
              <span className="mt-1 block text-sm font-medium text-[#eee5ff]">Total prize pool for winning teams</span>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/colleges#partner" className="btn bg-[#eee5ff] text-[#271943] hover:bg-[#fff]">Host a Prodathon</Link>
              <a href="#student-outcomes" className="btn border border-[#a18abf] text-[#fff] hover:bg-[#35264b]">Student benefits</a>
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

      <section className="py-10 sm:py-14" id="student-outcomes" aria-labelledby="student-outcomes-title">
        <div className="container">
          <h2 id="student-outcomes-title" className="marketing-heading">What students gain</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-3 md:gap-4">
            {benefits.map((benefit) => (
              <li key={benefit.title} className="rounded-2xl border border-[#e1d8ee] bg-ink-800 p-5 shadow-[0_8px_20px_-18px_rgba(48,24,90,.45)] sm:p-6">
                <h3 className="border-l-2 border-[#8a61ee] pl-3 text-xl font-bold">{benefit.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{benefit.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-ink-800 py-10 sm:py-14" aria-labelledby="prodathon-process-title">
        <div className="container">
          <h2 id="prodathon-process-title" className="marketing-heading">How it works</h2>
          <ol className="mt-5 grid gap-5 md:grid-cols-3 md:gap-6">
            {stages.map((stage, index) => (
              <li key={stage.title} className="grid grid-cols-[2.25rem_1fr] items-start gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#eee7ff] font-display text-lg font-bold text-accent-deep" aria-hidden>{index + 1}</span>
                <div>
                  <h3 className="text-xl font-bold">{stage.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{stage.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProdathonChallenges />

      <section className="py-10 sm:py-14">
        <div className="container">
          <div className="partnership-cta flex flex-wrap items-center justify-between gap-5 rounded-[2rem] px-6 py-7 sm:px-10 sm:py-10">
            <h2 className="h-section text-[#fff]">Bring Prodathon to your college</h2>
            <Link href="/colleges#partner" className="btn bg-[#fff] text-[#301e73] hover:bg-[#ece5ff]">Send a partnership enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
