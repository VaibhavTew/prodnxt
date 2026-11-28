import { supportingTeam } from "@/lib/team";

const examples = {
  Aanchal: {
    quote: "I used to finish user interviews with a page of notes and no idea what to do next. The fellowship helped me figure out which problem to tackle first.",
    program: "Product Management Fellowship",
  },
  Anushka: {
    quote: "My AI assistant had been an idea in my notes for weeks. By the end of the workshop, I had a rough version I could actually hand to someone to try.",
    program: "AI Builders Workshop",
  },
  Rachit: {
    quote: "My demo worked great on the one example I’d built it for. At the workshop, I tried it on messier inputs and finally saw what I needed to fix.",
    program: "AI Builders Workshop",
  },
  Saksham: {
    quote: "I used to jump straight into pitching features. Now I start with who’s having the problem and what they’re doing about it today.",
    program: "Product Management Fellowship",
  },
  Prakhar: {
    quote: "The best part was trying it with my own data. Once I could ask a question and check the answer against the source, it clicked.",
    program: "AI Builders Workshop",
  },
} satisfies Record<(typeof supportingTeam)[number]["name"], { quote: string; program: string }>;

export default function Testimonials() {
  return (
    <section id="testimonials" className="mt-12 scroll-mt-24 border-t border-line pt-8" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="text-2xl font-semibold sm:text-3xl">Testimonials</h2>
      <div className="testimonial-window mt-5" tabIndex={0} role="group" aria-labelledby="testimonials-heading">
        <div className="testimonial-track flex w-max">
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className={`flex gap-4 pr-4 ${duplicate ? "testimonial-copy" : ""}`}>
              {supportingTeam.map(({ name, image, companies }) => {
                const { quote, program } = examples[name];
                const company = name === "Saksham" ? companies[0] : companies[companies.length - 1];

                return (
                  <li key={name} className="w-[min(20rem,80vw)] shrink-0 snap-start">
                    <figure className="card flex h-full flex-col p-5">
                      <blockquote className="flex-1 leading-relaxed text-white">“{quote}”</blockquote>
                      <figcaption className="mt-4 flex items-center gap-3 border-t border-line pt-3 text-sm">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={image} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 shrink-0 self-start rounded-full object-cover object-top" />
                        <div>
                          <span className="block font-semibold text-white">{name}</span>
                          <span className="block font-medium text-accent">{program}</span>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={company.logo} alt={`Experience at ${company.name}`} width={96} height={24} loading="lazy" className="mt-2 h-6 w-24 object-contain object-left" />
                        </div>
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
