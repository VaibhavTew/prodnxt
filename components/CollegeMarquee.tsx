import Image from "next/image";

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
  return (
    <section className="border-b border-line bg-ink-800 py-7" aria-labelledby="college-partners-title">
      <div className="container">
        <h2 id="college-partners-title" className="mb-4 font-sans text-base font-semibold">Partners</h2>
        <div className="college-window" role="group" aria-label="College logos" tabIndex={0}>
          <div className="college-track">
            <CollegeList />
            <CollegeList copy />
          </div>
        </div>
      </div>
    </section>
  );
}
