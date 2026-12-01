import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/store";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Contact", description: "Contact ProdNxt Academy about campus collaborations and employee training." };

export default async function ContactPage() {
  const { site } = await getContent();
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to ProdNxt Academy."
        sub="Tell us what your college, university or organisation wants learners to be able to do."
      />
      <section className="section">
        <div className="container grid gap-5 md:grid-cols-2">
          <article className="card p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Partnership enquiries</h2>
            <p className="mt-3 max-w-md leading-relaxed text-muted">Share your cohort, training goals and timing so we can discuss the best fit for you.</p>
            <Link href="/colleges#partner" className="btn-primary mt-6">Send an enquiry</Link>
          </article>
          <article className="card p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Email us directly</h2>
            <a href={`mailto:${site.email}`} className="mt-3 inline-block break-all font-semibold text-accent hover:underline">{site.email}</a>
            {site.phone && <p className="mt-3"><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-muted hover:text-accent">{site.phone}</a></p>}
            {site.location && <p className="mt-3 text-muted">{site.location}</p>}
            {site.socials.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-4">
                {site.socials.map((social) => <li key={social.label}><a href={social.url} className="text-sm font-semibold text-accent hover:underline">{social.label}</a></li>)}
              </ul>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
