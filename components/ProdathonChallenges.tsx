"use client";

import { useRef, useState } from "react";

const challenges = [
  {
    id: "returns-triage",
    title: "Returns triage",
    prototype: "Build an agent that checks order history and return policies, drafts a response and routes exceptions to support staff.",
    test: "Try a missing receipt and conflicting rules. Check that unresolved cases go to staff.",
  },
  {
    id: "inventory-planning",
    title: "Inventory planning",
    prototype: "Build an agent that uses sales, stock levels and supplier lead times to recommend what to reorder within budget.",
    test: "Simulate a demand spike and supplier delay. Check that the agent replans within budget and flags likely stockouts.",
  },
  {
    id: "product-insights",
    title: "Product insights",
    prototype: "Build an agent that combines customer feedback with usage data, ranks feature requests and cites evidence for each recommendation.",
    test: "Check that duplicate feedback doesn’t inflate rankings and that conflicting usage trends are flagged.",
  },
];

export default function ProdathonChallenges() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  return (
    <section className="border-y border-[#e1d8ee] bg-[#ede6fa] py-10 sm:py-14" aria-labelledby="prodathon-challenges-title">
      <div className="container grid items-start gap-7 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
        <h2 id="prodathon-challenges-title" className="marketing-heading">Sample challenges</h2>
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
              <dl className="grid gap-3 sm:grid-cols-2">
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
