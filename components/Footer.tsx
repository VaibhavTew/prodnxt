import Link from "next/link";
import Logo from "./Logo";
import type { Content } from "@/lib/types";

const groups = [
  {
    title: "Partnerships",
    links: [
      { href: "/colleges#colleges", label: "Colleges & universities" },
      { href: "/colleges#companies", label: "Employee training" },
      { href: "/colleges#partner", label: "Partnership enquiry" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/workshops", label: "Teaching modules" },
      { href: "/buildathon", label: "Prodathon" },
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer({ site }: { site: Content["site"] }) {
  return (
    <footer className="border-t border-line bg-ink-900">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.2fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 leading-relaxed text-muted">{site.tagline}</p>
          <a href={`mailto:${site.email}`} className="mt-4 inline-block break-all font-semibold text-white hover:text-accent">{site.email}</a>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="font-sans text-sm font-semibold">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {link.href.includes("#") ? (
                      <a href={link.href} className="text-sm text-muted hover:text-accent">{link.label}</a>
                    ) : (
                      <Link href={link.href} className="text-sm text-muted hover:text-accent">{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container flex flex-wrap justify-between gap-4 py-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-accent">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-accent">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
