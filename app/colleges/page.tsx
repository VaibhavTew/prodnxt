import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/store";
import PartnerExplorer from "@/components/PartnerExplorer";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Learning Partnerships",
  description: "Host a standalone Product Management or Applied AI bootcamp on campus, or partner with ProdNxt Academy on placement preparation and employee training.",
};

export default async function PartnerPage() {
  const { site, colleges, workshops } = await getContent();
  const bootcamps = workshops
    .filter((workshop) => workshop.published)
    .map(({ slug, title, duration, learn }) => ({ slug, title, duration, learn: learn.slice(0, 3) }));

  return (
    <>
      <PageHero
        eyebrow="Learning partnerships"
        title={<>Bring hands-on bootcamps <span className="text-accent">to your campus.</span></>}
        sub="We partner with colleges to teach Product Management and Applied AI in short, standalone bootcamps. We also offer placement preparation and employee training."
      >
        <Link href="#partner" className="btn-primary mt-7">Send a partnership enquiry</Link>
      </PageHero>

      <PartnerExplorer email={site.email} partnerColleges={colleges.map((college) => college.name)} bootcamps={bootcamps} />
    </>
  );
}
