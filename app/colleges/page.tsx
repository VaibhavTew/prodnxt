import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import PartnerExplorer from "@/components/PartnerExplorer";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Partner With Us",
  description: "AI learning for colleges. Hands-on AI training bootcamps and AI auditing for companies and startups.",
};

export default async function PartnerPage() {
  const content = await getContent();

  return (
    <>
      <PageHero
        eyebrow="Partner with us"
        title={<>Build AI capability. <span className="text-accent">Together.</span></>}
        sub="Hands-on learning for colleges. AI training and auditing for companies and startups."
      />

      <PartnerExplorer email={content.site.email} partnerColleges={content.colleges.map((c) => c.name)} />
    </>
  );
}
