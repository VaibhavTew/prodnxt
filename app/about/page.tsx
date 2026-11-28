import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/store";
import Reveal from "@/components/Reveal";
import TeamCard from "@/components/TeamCard";
import Testimonials from "@/components/Testimonials";
import { PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "Why we built ProdNxt Academy — and who's behind it." };

export default async function AboutPage() {
  const content = await getContent();
  const values = [
    { t: "Learn by building", b: "Put ideas into practice with a working AI project." },
    { t: "Open to students", b: "Free buildathon entry, across branches and experience levels." },
    { t: "Practical outcomes", b: "Projects and skills you can take into your next role." },
  ];
  return (
    <>
      <PageHero
        eyebrow="About ProdNxt Academy"
        title={<>A place for <span className="text-accent">AI builders.</span></>}
        sub="We help students and professionals learn product management and build with AI."
      />

      {/* FOUNDERS: first thing after the hero */}
      <section className="section" id="team">
        <div className="container">
          <SectionHeading
            eyebrow={content.team.length === 1 ? "The founder" : "The founders"}
            title={content.team.length === 1 ? "The person behind ProdNxt Academy" : "The people behind ProdNxt Academy"}
            sub="Product strategy and hands-on AI engineering."
          />
          <div className={`mt-8 grid gap-5 ${content.team.length === 1 ? "max-w-lg" : "max-w-5xl md:grid-cols-2"}`}>
            {content.team.map((m, i) => (
              <Reveal key={m.name + i} delay={i * 100}>
                <TeamCard m={m} />
              </Reveal>
            ))}
          </div>
          <Testimonials />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Our mission" title="Make AI practical and accessible." />
          <Reveal className="space-y-5 text-lg leading-relaxed text-zinc-300">
            <p>
              Our flagship buildathon, Prodathon, gives students a challenge, a deadline, and a stage to build with AI.
            </p>
            <p>
              The buildathon is free. Optional paid bootcamps offer guided practice for students and professionals.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section border-t border-line bg-ink-900">
        <div className="container">
          <SectionHeading eyebrow="What we believe" title="Our values" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 80}>
                <div className="card h-full p-7">
                  <h3 className="text-2xl font-bold text-accent">{v.t}</h3>
                  <p className="mt-2 text-zinc-300">{v.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container">
          <Reveal className="flex flex-col gap-3 sm:flex-row">
            <a href="/register" target="_blank" rel="noopener noreferrer" className="btn-primary">Register free</a>
            <Link href="/workshops" className="btn-ghost">Explore Bootcamps</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
