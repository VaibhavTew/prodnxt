import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/store";
import ModuleTile from "@/components/ModuleTile";
import Reveal from "@/components/Reveal";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Programs & Bootcamps",
  description: "Choose Product Management or our all-in-one AI Tools & Builder Bootcamp. Live sessions, guided projects, and a completion certificate.",
};

export default async function WorkshopsPage() {
  const content = await getContent();
  const workshops = content.workshops.filter((w) => w.published);
  return (
    <>
      <PageHero eyebrow="Programs & bootcamps" title={<>Practical skills. <span className="text-accent">Real projects.</span></>} sub="Learn product management or build with AI through live classes and guided project work.">
        <p className="mt-6 text-sm text-muted">Live on Zoom · Guided projects · Certificate included</p>
      </PageHero>
      <section className="section scroll-mt-24 pt-10 sm:pt-12" id="modules">
        <div className="container">
          <h2 className="h-section">Explore live programs</h2>
          {workshops.length > 0 ? <div className="mt-6 grid gap-5 md:grid-cols-2">
            {workshops.map((w, i) => <Reveal key={w.slug} delay={i * 60}><ModuleTile w={w} currency={content.site.currency} index={i} /></Reveal>)}
          </div> : <div className="mt-6">
            <p className="lead">Contact us for updates on the next cohort.</p>
            <Link href="/contact" className="btn-primary mt-5">Contact us</Link>
          </div>}
        </div>
      </section>
      <section className="border-t border-line py-10" id="why">
        <div className="container grid gap-8 md:grid-cols-3">
          {[
            ["Learn live", "Ask questions and build alongside an instructor."],
            ["Apply what you learn", "Leave with a project or portfolio-ready work."],
            ["Keep learning", "Revisit session recordings after class."],
          ].map(([title, body]) => <div key={title}><h2 className="text-lg font-semibold">{title}</h2><p className="mt-2 text-sm leading-relaxed text-muted">{body}</p></div>)}
        </div>
      </section>
    </>
  );
}
