"use client";

import { useRef, useState } from "react";

const challenges = [
  {
    id: "help-desk",
    title: "Campus help desk",
    problem: "Students need a quick way to find answers about campus services.",
    prototype: "Build an assistant that answers questions using a sample campus FAQ.",
    test: "Compare its answers with the FAQ and check that it flags questions the source can’t answer.",
  },
  {
    id: "study-planner",
    title: "Study planner",
    problem: "Students have to juggle deadlines across several courses.",
    prototype: "Turn a sample syllabus and a weekly schedule into a study plan students can adjust.",
    test: "Try overlapping deadlines and shorter study windows. Check that the plan still fits the time available.",
  },
  {
    id: "event-feedback",
    title: "Event feedback",
    problem: "Student organisers need to spot recurring issues across dozens of comments.",
    prototype: "Group sample feedback into themes and show a few representative comments for each.",
    test: "Compare the themes with a manual review and check how the prototype handles ambiguous comments.",
  },
];

export default function ProdathonChallenges() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  return (
    <section className="border-y border-[#e1d8ee] bg-[#ede6fa] py-12 sm:py-16" aria-labelledby="prodathon-challenges-title">
      <div className="container grid items-start gap-7 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
        <div>
          <h2 id="prodathon-challenges-title" className="marketing-heading">What could students build?</h2>
          <p className="lead mt-3 max-w-sm">Explore three sample challenges and see how a team could test each idea.</p>
        </div>
        <div className="min-w-0 rounded-[1.75rem] border border-[#d8cce9] bg-ink-800 p-4 shadow-[0_10px_25px_-18px_rgba(47,21,83,.55)] sm:p-6">
          <div ref={tabs} role="tablist" aria-label="Sample Prodathon challenges" className="grid grid-cols-3 gap-1 rounded-xl bg-[#f0eaf8] p-1 sm:gap-2">
            {challenges.map((challenge, index) => (
              <button
                key={challenge.id}
                type="button"
                id={`prodathon-tab-${challenge.id}`}
                role="tab"
                aria-controls={`prodathon-panel-${challenge.id}`}
                aria-selected={selected === index}
                tabIndex={selected === index ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => {
                  const moves: Record<string, number> = {
                    ArrowLeft: (index + challenges.length - 1) % challenges.length,
                    ArrowRight: (index + 1) % challenges.length,
                    Home: 0,
                    End: challenges.length - 1,
                  };
                  const next = moves[event.key];
                  if (typeof next !== "number") return;
                  event.preventDefault();
                  setSelected(next);
                  tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
                }}
                className={`min-h-11 rounded-lg px-1.5 py-2 text-sm font-semibold leading-tight transition sm:px-3 ${
                  selected === index ? "bg-[#34234f] text-[#fff] shadow-sm" : "text-muted hover:bg-ink-800 hover:text-white"
                }`}
              >
                {challenge.title}
              </button>
            ))}
          </div>

          {challenges.map((challenge, index) => (
            <div
              key={challenge.id}
              id={`prodathon-panel-${challenge.id}`}
              role="tabpanel"
              aria-labelledby={`prodathon-tab-${challenge.id}`}
              hidden={selected !== index}
              tabIndex={0}
              className="mt-4 rounded-xl px-2 pb-2 pt-1 sm:mt-5"
            >
              <h3 className="text-xl font-bold">{challenge.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{challenge.problem}</p>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-ink p-4">
                  <dt className="font-semibold text-accent-deep">Prototype</dt>
                  <dd className="mt-1.5 leading-relaxed text-muted">{challenge.prototype}</dd>
                </div>
                <div className="rounded-xl bg-ink p-4">
                  <dt className="font-semibold text-accent-deep">How to test it</dt>
                  <dd className="mt-1.5 leading-relaxed text-muted">{challenge.test}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
