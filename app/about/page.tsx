import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import TeamCard from "@/components/TeamCard";
import { PartnershipCTA } from "@/components/partnerships";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the founders of ProdNxt Academy, a partner for campus bootcamps and workplace training.",
};

export default async function AboutPage() {
  const { team } = await getContent();

  return (
    <>
      <PageHero
        eyebrow="About ProdNxt Academy"
        title={<>A training partner for <span className="text-accent">campuses and teams.</span></>}
        sub="We bring product management and AI engineering experience to campus bootcamps and workplace training. Learners practise what we teach on a problem relevant to them."
      />
      {team.length > 0 && (
        <section className="section" id="team">
          <div className="container">
            <h2 className="marketing-heading">Meet {team.length === 1 ? "the founder" : "the founders"}.</h2>
            <div className={`mt-8 grid gap-6 ${team.length === 1 ? "max-w-2xl" : "md:grid-cols-2"}`}>
              {team.map((member) => <TeamCard key={member.name} m={member} />)}
            </div>
          </div>
        </section>
      )}
      <PartnershipCTA />
    </>
  );
}
