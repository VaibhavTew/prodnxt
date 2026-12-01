import type { Metadata } from "next";
import ModuleTile from "@/components/ModuleTile";
import { PartnershipCTA } from "@/components/partnerships";
import { PageHero } from "@/components/ui";
import { getContent } from "@/lib/store";

export const metadata: Metadata = {
  title: "Teaching Modules",
  description: "Instructor-led Product Management and applied AI curricula for university cohorts and employee training.",
};

export default async function WorkshopsPage() {
  const { workshops } = await getContent();
  const modules = workshops.filter((workshop) => workshop.published);

  return (
    <>
      <PageHero
        eyebrow="Teaching modules"
        title={<>Product and AI skills <span className="text-accent">your learners can apply.</span></>}
        sub="Choose a complete program or work with us to select sessions for your students or employees."
      />
      <section className="section">
        <div className="container">
          {modules.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {modules.map((workshop) => <ModuleTile key={workshop.slug} w={workshop} />)}
            </div>
          ) : (
            <p className="lead">Contact us to discuss the modules available for your cohort.</p>
          )}
        </div>
      </section>
      <PartnershipCTA />
    </>
  );
}
