"use client";

import { useEffect, useRef, useState } from "react";
import { AUDIENCES, type Audience, type PartnerOffering } from "@/lib/partners";

const ORDER: Audience[] = ["college", "company"];

const offeringIcons: Record<string, React.ReactNode> = {
  "future-ready-skills": <><path d="M8 21h8m-4-5v5M7 3h10v7a5 5 0 0 1-10 0V3Z" /><path d="M7 5H4v2a4 4 0 0 0 3 4m10-6h3v2a4 4 0 0 1-3 4" /></>,
  "placement-readiness": <><path d="M12 6a8 8 0 0 0-9-2v14a8 8 0 0 1 9 2 8 8 0 0 1 9-2V4a8 8 0 0 0-9 2Zm0 0v14" /><path d="M6 8h2m8 0h2m-12 4h2m8 0h2" /></>,
  "ai-auditing": <><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
};

function OfferingIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {offeringIcons[id] ?? <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4m-4-8 3-3-3-3m6 6h3" /></>}
    </svg>
  );
}

export default function PartnerExplorer({ email, partnerColleges }: { email: string; partnerColleges: string[] }) {
  const [audience, setAudience] = useState<Audience>("college");
  const [offeringId, setOfferingId] = useState("");
  const formRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const info = AUDIENCES[audience];

  useEffect(() => {
    const syncAudience = () => {
      const hash = window.location.hash;
      if (hash === "#colleges" || hash === "#companies") {
        setAudience(hash === "#companies" ? "company" : "college");
        setOfferingId("");
      }
    };
    syncAudience();
    window.addEventListener("hashchange", syncAudience);
    return () => window.removeEventListener("hashchange", syncAudience);
  }, []);

  function chooseAudience(value: Audience) {
    setAudience(value);
    setOfferingId("");
    window.history.replaceState(window.history.state, "", value === "company" ? "#companies" : "#colleges");
  }

  function discuss(type: Audience, offering: PartnerOffering) {
    setAudience(type);
    setOfferingId(offering.id);
    formRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  return (
    <>
          <section className="section border-b border-line">
            <div className="container">
              <div className="relative scroll-mt-24">
                <span id="colleges" className="absolute top-0 scroll-mt-24" aria-hidden />
                <span id="companies" className="absolute top-0 scroll-mt-24" aria-hidden />
                <div ref={tabsRef} role="tablist" aria-label="Partnership audience" className="mb-8 grid w-full max-w-xl grid-cols-2 gap-1 rounded-2xl border border-line bg-ink-900 p-1">
                  {ORDER.map((type) => (
                    <button key={type} type="button" id={`audience-${type}`} role="tab" aria-selected={audience === type} aria-controls="partner-offerings" tabIndex={audience === type ? 0 : -1}
                      onClick={() => chooseAudience(type)}
                      onKeyDown={(event) => {
                        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                        event.preventDefault();
                        const next = event.key === "Home" ? "college" : event.key === "End" ? "company" : audience === "college" ? "company" : "college";
                        chooseAudience(next);
                        tabsRef.current?.querySelector<HTMLButtonElement>(`#audience-${next}`)?.focus();
                      }}
                      className={`min-h-12 rounded-xl px-3 py-3 text-sm font-semibold transition ${audience === type ? "bg-ink-800 text-accent shadow-sm" : "text-muted hover:text-white"}`}>
                      {AUDIENCES[type].label}
                    </button>
                  ))}
                </div>
              </div>
              <div id="partner-offerings" role="tabpanel" aria-labelledby={`audience-${audience}`} tabIndex={0}>
              <div className="max-w-2xl">
                <p className="eyebrow">For {info.label.toLowerCase()}</p>
                <h2 className="h-section mt-3">{info.title}</h2>
                <p className="mt-4 leading-relaxed text-muted">{info.description}</p>
              </div>
              <div className={`mt-8 grid gap-5 ${audience === "company" ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                {info.offerings.map((offering, index) => (
                  <article key={offering.id} className="card flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/[.07] text-accent"><OfferingIcon id={offering.id} /></span>
                      {audience === "company" && <span className="font-display text-xs text-muted">0{index + 1}</span>}
                    </div>
                    <h3 className="mt-5 text-xl font-semibold sm:text-2xl">{offering.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{offering.description}</p>
                    <ul className="mb-6 mt-5 space-y-2.5">
                      {offering.points.map((point) => <li key={point} className="flex gap-2.5 text-sm text-zinc-300"><span className="text-accent" aria-hidden>✓</span>{point}</li>)}
                    </ul>
                    {audience === "company" && (
                      <button type="button" onClick={() => discuss(audience, offering)} className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-accent hover:underline">
                        Let&apos;s talk <span aria-hidden>→</span><span className="sr-only"> about {offering.title}</span>
                      </button>
                    )}
                  </article>
                ))}
              </div>
              </div>
            </div>
          </section>

      <section className="section" id="partner">
        <div ref={formRef} className="container grid scroll-mt-24 items-start gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 className="h-section mt-3">What can we help you build?</h2>
            <p className="lead mt-4 max-w-md">Tell us what your campus or team needs. We&apos;ll get back within two working days.</p>
            {partnerColleges.length > 0 && <div className="mt-6"><p className="text-xs font-semibold uppercase tracking-wider text-muted">Partner colleges</p><p className="mt-2 text-sm text-zinc-300">{partnerColleges.join(" · ")}</p></div>}
            <a href={`mailto:${email}?subject=Partnership`} className="mt-6 inline-block break-all text-sm font-semibold text-accent hover:underline">{email}</a>
          </div>
          <PartnerForm audience={audience} offeringId={offeringId} onAudience={chooseAudience} onOffering={setOfferingId} />
        </div>
      </section>
    </>
  );
}

function PartnerForm({ audience, offeringId, onAudience, onOffering }: { audience: Audience; offeringId: string; onAudience: (value: Audience) => void; onOffering: (value: string) => void }) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");
  const offerings = AUDIENCES[audience].offerings;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setError("");
    const fields = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "partner", name: fields.name, email: fields.email, phone: fields.phone, organization: fields.organization, role: fields.role, website: fields.website, partnerType: audience, offering: offeringId, message: fields.message }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Couldn't send your enquiry. Please try again.");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send your enquiry. Please try again.");
      setState("idle");
    }
  }

  if (state === "done") return <div className="card p-8" role="status"><span className="grid h-10 w-10 place-items-center rounded-full bg-accent/10 text-accent" aria-hidden>✓</span><h3 className="mt-4 text-xl font-semibold">Enquiry received.</h3><p className="mt-2 text-sm text-muted">We&apos;ll be in touch within two working days.</p></div>;

  return (
    <form onSubmit={onSubmit} className="card grid gap-4 p-5 sm:p-7">
      <fieldset>
        <legend className="label">I represent a</legend>
        <div className="grid grid-cols-2 gap-3">
          {ORDER.map((type) => <label key={type} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium ${audience === type ? "border-accent bg-accent/[.04] text-accent" : "border-line text-zinc-300"}`}><input type="radio" name="partnerType" value={type} checked={audience === type} onChange={() => onAudience(type)} className="accent-[#5B3DF5]" />{type === "college" ? "College" : "Company / startup"}</label>)}
        </div>
      </fieldset>
      <div>
        <label htmlFor="pf-offering" className="label">Interested in</label>
        <select id="pf-offering" name="offering" className="field" value={offeringId} onChange={(event) => onOffering(event.target.value)}>
          <option value="">General enquiry</option>
          {offerings.map((offering) => <option key={offering.id} value={offering.id}>{offering.title}</option>)}
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="pf-name" className="label">Your name</label><input id="pf-name" name="name" className="field" required maxLength={100} autoComplete="name" /></div>
        <div><label htmlFor="pf-email" className="label">Work email</label><input id="pf-email" name="email" className="field" type="email" required maxLength={160} autoComplete="email" /></div>
        <div><label htmlFor="pf-org" className="label">{audience === "college" ? "College / institution" : "Company"}</label><input id="pf-org" name="organization" className="field" required maxLength={160} autoComplete="organization" /></div>
        <div><label htmlFor="pf-role" className="label">Your role <span className="text-xs text-muted">(optional)</span></label><input id="pf-role" name="role" className="field" maxLength={100} autoComplete="organization-title" /></div>
      </div>
      <div><label htmlFor="pf-phone" className="label">Phone <span className="text-xs text-muted">(optional)</span></label><input id="pf-phone" name="phone" className="field" type="tel" inputMode="tel" autoComplete="tel" /></div>
      <div><label htmlFor="pf-message" className="label">What do you have in mind? <span className="text-xs text-muted">(optional)</span></label><textarea id="pf-message" name="message" className="field resize-y" maxLength={2500} rows={3} placeholder="Your goals, team size, or a challenge you're exploring" /></div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {error && <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
      <button type="submit" className="btn-primary mt-1 sm:justify-self-start" disabled={state === "loading"}>{state === "loading" ? "Sending…" : "Send enquiry"}</button>
    </form>
  );
}
