import Link from "next/link";

export function PartnershipProcess() {
  const steps = [
    {
      title: "Discovery call",
      body: "We learn about your students or employees, their experience, and what they need to be able to do by the end of the program.",
    },
    {
      title: "Batch size and modules",
      body: "We confirm how many learners will attend and choose the modules and practical exercises that suit their level.",
    },
    {
      title: "Dates and session schedule",
      body: "We agree on a start date, session days and times, and the length of each session around your academic or work calendar.",
    },
    {
      title: "Batch pricing agreement",
      body: "ProdNxt shares a quote for the agreed batch size and program. We confirm the total price, what it covers, and payment terms before kickoff.",
    },
    {
      title: "Batch kickoff",
      body: "We share the final timetable, session access details, and any prep work with your team. The first session starts on the agreed date.",
    },
    {
      title: "Live delivery and feedback",
      body: "ProdNxt instructors teach the modules, guide hands-on work, and give learners feedback on their projects.",
    },
  ];

  return (
    <section className="section" aria-labelledby="partnership-process-title">
      <div className="container">
        <h2 id="partnership-process-title" className="marketing-heading">How a ProdNxt partnership works</h2>
        <ol className="partnership-timeline mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border border-[#e2d8f3] bg-ink-800 p-5 shadow-[0_8px_24px_-20px_rgba(54,31,100,.5)] sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eee6fc] font-display font-bold text-accent-deep" aria-hidden>
                  {index + 1}
                </span>
                <h3 className="text-xl font-bold">{step.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function PartnershipCTA({ title = "Let’s design your next training program." }: { title?: string }) {
  return (
    <section className="section">
      <div className="container">
        <div className="partnership-cta flex flex-wrap items-end justify-between gap-7 rounded-[2rem] px-6 py-9 sm:px-10 sm:py-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#fff] sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-[#e1dbff]">Share your learners’ goals, cohort size and timing. We’ll suggest a format and modules that fit.</p>
          </div>
          <Link href="/colleges#partner" className="btn bg-[#fff] text-[#301e73] hover:bg-[#ece5ff]">Send a partnership enquiry</Link>
        </div>
      </div>
    </section>
  );
}
