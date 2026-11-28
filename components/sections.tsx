import Link from "next/link";
import type { Content, Logo as LogoT } from "@/lib/types";
import Reveal from "./Reveal";
import { SectionHeading } from "./ui";

export function HowItWorks() {
  const steps = [
    { n: "01", title: "Register free", body: "Sign up for event dates and the full rulebook.", href: "/register", cta: "Register" },
    { n: "02", title: "Learn at your pace", body: "Prepare on your own or join an optional paid bootcamp.", href: "/workshops", cta: "Explore bootcamps" },
    { n: "03", title: "Build & compete", body: "Submit an AI project for a chance to present on demo day.", href: "/buildathon", cta: "See the format" },
  ];
  return (
    <section className="section" id="how">
      <div className="container">
        <SectionHeading eyebrow="How it works" title="From idea to demo." />
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 80}>
              <div className="flex h-full flex-col border-t border-line pt-5">
                <span className="font-display text-sm font-semibold text-accent">{s.n}</span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 max-w-sm flex-1 leading-relaxed text-muted">{s.body}</p>
                <Link href={s.href} target={s.href === "/register" ? "_blank" : undefined} rel={s.href === "/register" ? "noopener noreferrer" : undefined} className="mt-5 text-sm font-semibold text-accent hover:underline">{s.cta} <span aria-hidden>→</span></Link>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function LogoWall({ title, logos }: { title: string; logos: LogoT[] }) {
  if (!logos.length) return null;
  return (
    <div>
      <h3 className="mb-5 text-xs font-semibold uppercase tracking-[.16em] text-muted">{title}</h3>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {logos.map((logo) => {
          const inner = logo.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo.image} alt={logo.name} className="max-h-10 w-auto max-w-[140px] object-contain" loading="lazy" />
          ) : <span className="font-display font-semibold text-white">{logo.name}</span>;
          const cls = "flex min-h-24 items-center justify-center rounded-xl border border-line bg-ink-800 p-5 text-center";
          return logo.url ? <a key={logo.name} href={logo.url} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a> : <div key={logo.name} className={cls}>{inner}</div>;
        })}
      </div>
    </div>
  );
}

export function SocialProof({ content }: { content: Content }) {
  const { colleges, sponsors, testimonials } = content;
  if (!colleges.length && !sponsors.length && !testimonials.length) return null;
  return (
    <section className="section border-b border-line" id="proof">
      <div className="container space-y-10">
        <LogoWall title="Partner colleges" logos={colleges} />
        <LogoWall title="Sponsors & supporters" logos={sponsors} />
        {testimonials.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name + i}>
                <figure className="card flex h-full flex-col p-7">
                  <blockquote className="flex-1 text-lg leading-relaxed text-zinc-200">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm text-muted"><span className="font-semibold text-white">{t.name}</span> · {t.role}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function CTABand() {
  return (
    <section className="section" id="join">
      <div className="container grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="lg:pt-6">
          <p className="eyebrow">Join the buildathon</p>
          <h2 className="h-section mt-3">Your next project starts here.</h2>
          <p className="lead mt-4 max-w-md">Register free. We&apos;ll email you the dates, themes, and next steps.</p>
          <Link href="/buildathon" className="mt-6 inline-block text-sm font-semibold text-accent hover:underline">View event details <span aria-hidden>→</span></Link>
        </div>
        <div className="card p-6 sm:p-8">
          <h3 className="mb-6 text-xl font-semibold">Register for Prodathon</h3>
          <p className="text-sm leading-relaxed text-muted">Complete your free registration on Google Forms.</p>
          <a href="/register" target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 w-full">Open registration form <span aria-hidden>&#8599;</span></a>
        </div>
      </div>
    </section>
  );
}
