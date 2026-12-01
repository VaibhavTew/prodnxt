"use client";

import Image from "next/image";
import { useState } from "react";

const colleges = [
  { name: "Indira Institute of Management", location: "Pune", logo: "/logos/colleges/indira.png" },
  { name: "Pune Institute of Business Management", location: "Pune", logo: "/logos/colleges/pibm.webp" },
  { name: "ASBM University", location: "Bhubaneswar", logo: "/logos/colleges/asbm.png" },
  { name: "Acharya Bangalore B-School", location: "Bengaluru", logo: "/logos/colleges/abbs.jpg" },
];

function CollegeList({ copy = false }: { copy?: boolean }) {
  return (
    <ul className={`college-list${copy ? " college-list-copy" : ""}`} aria-hidden={copy || undefined}>
      {colleges.map((college) => (
        <li key={college.name} className="college-tile">
          <Image src={college.logo} alt="" width={78} height={44} className="h-11 w-[78px] shrink-0 object-contain" unoptimized />
          <div>
            <p className="text-sm font-semibold leading-snug text-white">{college.name}</p>
            <p className="mt-1 text-xs text-muted">{college.location}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function CollegeMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="border-b border-line bg-ink-800 py-7" aria-labelledby="college-examples">
      <div className="container">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id="college-examples" className="font-sans text-sm font-semibold">Examples of Indian MBA institutions</h2>
          <button
            type="button"
            className="college-motion-button shrink-0 rounded-full border border-line px-3 py-1.5 text-sm font-medium text-muted hover:border-accent hover:text-accent"
            onClick={() => setPaused((current) => !current)}
            aria-controls="college-logo-strip"
          >
            {paused ? "Play motion" : "Pause motion"}
          </button>
        </div>
        <div id="college-logo-strip" className="college-window" data-paused={paused}>
          <div className="college-track">
            <CollegeList />
            <CollegeList copy />
          </div>
        </div>
      </div>
    </section>
  );
}
