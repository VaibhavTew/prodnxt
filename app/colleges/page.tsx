import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/store";
import PartnerExplorer from "@/components/PartnerExplorer";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Learning Partnerships",
  description: "Partner with ProdNxt Academy on campus teaching, placement preparation, résumé workshops and employer training in Product Management and AI.",
};

export default async function PartnerPage() {
  const { site, colleges, workshops } = await getContent();
  const modules = workshops
    .filter((workshop) => workshop.published)
    .map(({ slug, title, duration, learn }) => ({ slug, title, duration, learn: learn.slice(0, 3) }));

  return (
    <>
      <PageHero
        eyebrow="Learning partnerships"
        title={<>Build a program <span className="text-accent">around your learners.</span></>}
        sub="We work with colleges on teaching and placement preparation, and with organisations on practical Product Management and AI training for employees."
      >
        <Link href="#partner" className="btn-primary mt-7">Send a partnership enquiry</Link>
      </PageHero>

      <PartnerExplorer email={site.email} partnerColleges={colleges.map((college) => college.name)} modules={modules} />
    </>
  );
}
