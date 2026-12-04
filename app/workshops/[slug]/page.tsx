import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ModuleTile from "@/components/ModuleTile";
import { PartnershipCTA } from "@/components/partnerships";
import { Check } from "@/components/ui";
import { getContent } from "@/lib/store";
import { formatSessionDate, formatSessionTime, googleCalendarUrl, sortedSessions } from "@/lib/sessions";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { workshops } = await getContent();
  const workshop = workshops.find((item) => item.published && item.slug === slug);
  if (!workshop) return { title: "Bootcamp unavailable" };
  return { title: workshop.title, description: workshop.tagline };
}

export default async function WorkshopDetail({ params }: Props) {
  const { slug } = await params;
  const { workshops } = await getContent();
  const workshop = workshops.find((item) => item.published && item.slug === slug);
  if (!workshop) notFound();

  const others = workshops.filter((item) => item.published && item.slug !== slug).slice(0, 3);
  const agenda = (workshop.agenda ?? []).filter((item) => item.title.trim());
  const sessions = sortedSessions(workshop.sessions);
  const instructor = workshop.instructor?.name.trim() ? workshop.instructor : undefined;
  const highlights = (workshop.highlights ?? []).filter((item) => item.value.trim() && item.label.trim());
  const projects = (workshop.projects ?? []).filter((project) => project.title.trim());

  return (
    <>
      <section className="marketing-hero border-b border-line">
        <div className="container grid items-start gap-8 py-12 sm:py-16 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          <div>
            <Link href="/workshops" className="text-sm font-semibold text-accent hover:underline">All bootcamps</Link>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.06] tracking-[-.045em] sm:text-6xl">{workshop.title}</h1>
            <p className="mt-5 font-display text-xl font-semibold text-accent sm:text-2xl">{workshop.tagline}</p>
            <p className="lead mt-4 max-w-2xl">{workshop.description}</p>
          </div>
          <aside className="card p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Plan this bootcamp for your cohort</h2>
            <dl className="mt-4 divide-y divide-line text-sm">
              <div className="py-3"><dt className="font-semibold">Typical duration</dt><dd className="mt-1 text-muted">{workshop.duration}</dd></div>
              <div className="py-3"><dt className="font-semibold">Level</dt><dd className="mt-1 text-muted">{workshop.level}</dd></div>
              <div className="py-3"><dt className="font-semibold">Delivery</dt><dd className="mt-1 text-muted">Live instruction and guided practice</dd></div>
              {sessions.length === 0 && workshop.schedule && (
                <div className="py-3"><dt className="font-semibold">Scheduling</dt><dd className="mt-1 text-muted">{workshop.schedule}</dd></div>
              )}
            </dl>
            <Link href="/colleges#partner" className="btn-primary mt-5 w-full">Discuss this bootcamp</Link>
          </aside>
        </div>
      </section>

      {highlights.length > 0 && (
        <section className="border-b border-line bg-ink-800 py-8" aria-label="Example program format">
          <dl className="container grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-4">
            {highlights.map((item, index) => (
              <div key={`${item.label}-${index}`} className="flex flex-col-reverse gap-1 border-l-2 border-[#ddd5ff] pl-4">
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="font-display text-2xl font-bold text-white sm:text-3xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="section">
        <div className="container grid gap-5 lg:grid-cols-3">
          <article className="card p-6 sm:p-7">
            <h2 className="text-2xl font-bold">Learning outcomes</h2>
            <ul className="mt-5 space-y-3 leading-relaxed text-muted">{workshop.learn.map((item) => <Check key={item}>{item}</Check>)}</ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-2xl font-bold">Who it’s for</h2>
            <ul className="mt-5 space-y-3 leading-relaxed text-muted">{workshop.forWho.map((item) => <Check key={item}>{item}</Check>)}</ul>
          </article>
          <article className="rounded-2xl border border-[#dcd3fb] bg-[#eeeaff] p-6 sm:p-7">
            <h2 className="text-2xl font-bold">What learners build</h2>
            <p className="mt-5 leading-relaxed text-muted">{workshop.project}</p>
            {!!workshop.tools?.length && (
              <ul aria-label="Tools" className="mt-5 flex flex-wrap gap-2">
                {workshop.tools.map((tool) => <li key={tool} className="rounded-full border border-[#dcd3fb] bg-ink-800 px-3 py-1 text-sm font-medium">{tool}</li>)}
              </ul>
            )}
          </article>
        </div>
      </section>

      {agenda.length > 0 && (
        <section className="section border-y border-line bg-ink-800" id="agenda">
          <div className="container grid items-start gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
            <div>
              <h2 className="marketing-heading">Bootcamp topics</h2>
              <p className="lead mt-4">We’ll use these topics to plan an agenda that fits your cohort and the time available.</p>
            </div>
            <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-ink">
              {agenda.map((item, index) => (
                <details key={`${item.title}-${index}`} className="group px-5 py-4 sm:px-6 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-white">
                    <span><span className="mr-3 text-sm font-semibold text-accent">{workshop.curriculumUnit ?? "Session"} {index + 1}</span><span className="font-semibold">{item.title}</span></span>
                    <span className="text-lg font-medium text-accent group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
                    {item.topics.map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {sessions.length > 0 && (
        <section className="section border-b border-line" id="schedule">
          <div className="container">
            <h2 className="marketing-heading">Session schedule</h2>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sessions.map(({ s: session, start }, index) => {
                const title = session.title || `Session ${index + 1}`;
                return (
                  <li key={`${session.start}-${index}`} className="card p-5">
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className="mt-2 text-muted">{formatSessionDate(start)} · {formatSessionTime(start, session.durationMins)}</p>
                    <a href={googleCalendarUrl(start, session.durationMins, `${workshop.title} – ${title}`, workshop.tagline)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-accent hover:underline">Add to calendar</a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="section border-b border-line">
          <div className="container">
            <h2 className="marketing-heading">Practice projects</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {projects.map((project) => (
                <article key={project.title} className="card p-6">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{project.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {instructor && (
        <section className="section border-b border-line" id="instructor">
          <div className="container">
            <h2 className="marketing-heading">Meet the instructor</h2>
            <div className="card mt-7 flex max-w-2xl flex-wrap items-start gap-5 p-6 sm:p-8">
              {instructor.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={instructor.image} alt="" className="h-20 w-20 rounded-2xl object-cover" loading="lazy" />
              )}
              <div className="min-w-[12rem] flex-1">
                <h3 className="text-xl font-bold">{instructor.name}</h3>
                <p className="mt-1 font-medium text-accent">{[instructor.role, instructor.company].filter(Boolean).join(" · ")}</p>
                {instructor.bio && <p className="mt-3 leading-relaxed text-muted">{instructor.bio}</p>}
                {instructor.linkedin && <a href={instructor.linkedin} className="mt-3 inline-block text-sm font-semibold text-accent hover:underline">LinkedIn profile</a>}
              </div>
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="section border-b border-line">
          <div className="container">
            <h2 className="marketing-heading">More bootcamps</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {others.map((item) => <ModuleTile key={item.slug} w={item} />)}
            </div>
          </div>
        </section>
      )}
      <PartnershipCTA />
    </>
  );
}
