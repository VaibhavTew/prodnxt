"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AUDIENCES, type Audience } from "@/lib/partners";
import type { Workshop } from "@/lib/types";

type BootcampSummary = Pick<Workshop, "slug" | "title" | "duration" | "learn">;

const ORDER: Audience[] = ["college", "company"];

const offeringIcons: Record<string, React.ReactNode> = {
  "future-ready-skills": <><path d="M12 6a8 8 0 0 0-9-2v14a8 8 0 0 1 9 2 8 8 0 0 1 9-2V4a8 8 0 0 0-9 2Zm0 0v14" /><path d="M6 8h2m8 0h2m-12 4h2m8 0h2" /></>,
  "product-development": <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4m-4-8 3-3-3-3m6 6h3" /></>,
  "placement-readiness": <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12a21 21 0 0 0 18 0m-9 0v3" /></>,
  "resume-training": <><path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Zm0 0v7h7M8 14h8m-8 3h5" /></>,
  "doubt-clearing": <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5h-2L5 21v-4a7.5 7.5 0 1 1 15-5.5Z" /><path d="M10 9.5a2 2 0 1 1 3.1 1.7c-.7.4-1.1.7-1.1 1.6m0 2.6h.01" /></>,
  "ai-news": <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 8h8m-8 4h3m-3 4h3m3-2h2m-1-1v2" /></>,
  "product-training": <><path d="M4 7h16M4 17h16M8 4v6m8 4v6" /><circle cx="8" cy="7" r="2" fill="currentColor" /><circle cx="16" cy="17" r="2" fill="currentColor" /></>,
};

function OfferingIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {offeringIcons[id] ?? <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4m-4-8 3-3-3-3m6 6h3" /></>}
    </svg>
  );
}

export default function PartnerExplorer({ email, partnerColleges, bootcamps }: {
  email: string;
  partnerColleges: string[];
  bootcamps: BootcampSummary[];
}) {
  const [audience, setAudience] = useState<Audience>("college");
  const [offeringId, setOfferingId] = useState("");
  const tabsRef = useRef<HTMLDivElement>(null);
  const info = AUDIENCES[audience];
  const isCollege = audience === "college";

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

  function chooseAudience(value: Audience, updateHash = true) {
    setAudience(value);
    setOfferingId("");
    if (updateHash) window.history.replaceState(window.history.state, "", value === "company" ? "#companies" : "#colleges");
  }

  return (
    <>
      <section className="border-b border-line bg-ink-800 py-10 sm:py-14">
        <div className="container">
          <div className="relative">
            <span id="colleges" className="absolute top-0" aria-hidden />
            <span id="companies" className="absolute top-0" aria-hidden />
            <div ref={tabsRef} role="tablist" aria-label="Partnership audience" className="grid w-full max-w-xl grid-cols-2 gap-1.5 rounded-2xl border border-line bg-ink p-1.5">
              {ORDER.map((type) => (
                <button
                  key={type}
                  type="button"
                  id={"audience-" + type}
                  role="tab"
                  aria-selected={audience === type}
                  aria-controls="partner-offerings"
                  tabIndex={audience === type ? 0 : -1}
                  onClick={() => chooseAudience(type)}
                  onKeyDown={(event) => {
                    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                    event.preventDefault();
                    const next = event.key === "Home" ? "college" : event.key === "End" ? "company" : isCollege ? "company" : "college";
                    chooseAudience(next);
                    tabsRef.current?.querySelector<HTMLButtonElement>("#audience-" + next)?.focus();
                  }}
                  className={"min-h-12 rounded-xl px-3 py-2.5 text-sm font-semibold transition " +
                    (audience === type ? "bg-accent text-ink-800 shadow-sm" : "text-muted hover:bg-ink-900 hover:text-white")}
                >
                  {AUDIENCES[type].label}
                </button>
              ))}
            </div>
          </div>

          <div id="partner-offerings" role="tabpanel" aria-labelledby={"audience-" + audience} tabIndex={0} className="mt-7 rounded-[2rem]">
            <div className="flex flex-wrap items-end justify-between gap-5 rounded-[1.75rem] border border-[#e1d8f5] bg-[#f4efff] px-5 py-7 sm:px-8">
              <div className="max-w-2xl">
                <h2 className="h-section">{info.title}</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">{info.description}</p>
              </div>
              {isCollege && bootcamps.length > 0 && (
                <a href="#modules-covered" className="btn-ghost">See campus bootcamps</a>
              )}
            </div>

            <div key={audience} className={"mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 " + (isCollege ? "lg:grid-cols-3" : "")}>
              {info.offerings.map((offering, index) => (
                <article key={offering.id} className="partner-tile" style={{ animationDelay: `${index * 45}ms` }}>
                  <div className="flex items-center gap-3">
                    <span className="partner-tile-icon"><OfferingIcon id={offering.id} /></span>
                    <h3 className="text-lg font-bold leading-tight">{offering.title}</h3>
                  </div>
                  <p className="mt-3 leading-relaxed text-[#49445c]">{offering.description}</p>
                </article>
              ))}
            </div>

            {isCollege && bootcamps.length > 0 && <CampusBootcamps bootcamps={bootcamps} />}
            {isCollege && <SampleCertificate />}
          </div>
        </div>
      </section>

      <section className="section" id="partner">
        <div className="container grid items-start gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 className="h-section mt-3">Plan a learning partnership.</h2>
            <p className="lead mt-4 max-w-md">Tell us who you are training, what they need to learn and when you want to start.</p>
            {partnerColleges.length > 0 && <div className="mt-6"><p className="text-xs font-semibold uppercase tracking-wider text-muted">Partner colleges</p><p className="mt-2 text-sm text-zinc-300">{partnerColleges.join(" · ")}</p></div>}
            <a href={"mailto:" + email + "?subject=Partnership"} className="mt-6 inline-block break-all text-sm font-semibold text-accent hover:underline">{email}</a>
          </div>
          <PartnerForm audience={audience} offeringId={offeringId} onAudience={(value) => chooseAudience(value, false)} onOffering={setOfferingId} />
        </div>
      </section>
    </>
  );
}

function SampleCertificate() {
  const image = "/partnerships/sample-certificate.webp";

  return (
    <section aria-labelledby="sample-certificate-title" className="mt-10 grid items-center gap-7 rounded-[2rem] border border-[#e1d8f5] bg-[#f8f5ff] p-5 sm:mt-14 sm:p-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-10 lg:p-10">
      <div>
        <h3 id="sample-certificate-title" className="h-section">Certificate of completion</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          Students who complete a bootcamp receive a certificate featuring ProdNxt Academy and their college name.
        </p>
        <a href={image} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5">
          View sample certificate<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <Image
        src={image}
        alt="Sample certificate of completion for Sample Learner, featuring ProdNxt Academy and the placeholder Your College Name"
        width={1440}
        height={1000}
        loading="lazy"
        unoptimized
        className="h-auto w-full rounded-lg border border-[#dcd1ef] shadow-[0_16px_30px_-22px_rgba(66,40,113,.55)]"
      />
    </section>
  );
}

function CampusBootcamps({ bootcamps }: { bootcamps: BootcampSummary[] }) {
  return (
    <section id="modules-covered" aria-labelledby="campus-bootcamps-title" className="mt-10 rounded-[2rem] border border-[#dcd3fb] bg-[#f4f0ff] px-5 py-7 sm:mt-14 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 id="campus-bootcamps-title" className="h-section">Campus bootcamps</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">Explore what students can learn and choose topics for your bootcamp.</p>
        </div>
        <Link href="/workshops" className="btn-ghost">View all bootcamps</Link>
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {bootcamps.map((workshop) => (
          <li key={workshop.slug} className="flex flex-col rounded-2xl border border-line bg-ink-800 p-5 sm:p-6">
            <h4 className="text-xl font-bold">{workshop.title}</h4>
            {workshop.duration && <p className="mt-1 text-sm font-medium text-accent-deep">{workshop.duration}</p>}
            {workshop.learn.length > 0 && (
              <ul className="mb-4 mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                {workshop.learn.map((topic, index) => <li key={index}>{topic}</li>)}
              </ul>
            )}
            <Link href={"/workshops/" + workshop.slug} className="mt-auto inline-flex min-h-11 items-center self-start rounded-md text-sm font-semibold text-accent hover:underline">
              View bootcamp<span className="sr-only"> for {workshop.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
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
          {ORDER.map((type) => <label key={type} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium ${audience === type ? "border-accent bg-accent/[.04] text-accent" : "border-line text-zinc-300"}`}><input type="radio" name="partnerType" value={type} checked={audience === type} onChange={() => onAudience(type)} className="accent-[#5B3DF5]" />{type === "college" ? "College / university" : "Organisation"}</label>)}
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
      <div>
        <label htmlFor="pf-phone" className="label">Phone number <span className="text-xs text-muted">(required)</span></label>
        <input id="pf-phone" name="phone" className="field" type="tel" inputMode="tel" autoComplete="tel" required />
      </div>
      <div><label htmlFor="pf-message" className="label">What do you have in mind? <span className="text-xs text-muted">(optional)</span></label><textarea id="pf-message" name="message" className="field resize-y" maxLength={2500} rows={3} placeholder="Your goals, team size, or a challenge you're exploring" /></div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {error && <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
      <button type="submit" className="btn-primary mt-1 sm:justify-self-start" disabled={state === "loading"}>{state === "loading" ? "Sending…" : "Send enquiry"}</button>
    </form>
  );
}
