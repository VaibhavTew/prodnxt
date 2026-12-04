import type { Metadata } from "next";
import ModuleTile from "@/components/ModuleTile";
import { PartnershipCTA } from "@/components/partnerships";
import { PageHero } from "@/components/ui";
import { getContent } from "@/lib/store";

export const metadata: Metadata = {
  title: "Bootcamps",
  description: "Short, instructor-led bootcamps in Product Management and Applied AI for colleges, universities and workplace teams.",
};

export default async function WorkshopsPage() {
  const { workshops } = await getContent();
  const bootcamps = workshops.filter((workshop) => workshop.published);

  return (
    <>
      <PageHero
        eyebrow="Live, instructor-led training"
        title={<>Product Management <span className="text-accent">and AI bootcamps.</span></>}
        sub="Choose the topics your students or employees need. We’ll teach them in a standalone bootcamp with guided exercises and a practical project."
      />
      <section className="section">
        <div className="container">
          {bootcamps.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {bootcamps.map((workshop) => <ModuleTile key={workshop.slug} w={workshop} />)}
            </div>
          ) : (
            <p className="lead">Contact us to discuss the bootcamps available for your cohort.</p>
          )}
        </div>
      </section>
      <PartnershipCTA />
    </>
  );
}
