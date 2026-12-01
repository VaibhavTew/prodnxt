import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <section className="marketing-hero border-b border-line">
      <div className="container py-12 sm:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-.045em] sm:text-6xl">{title}</h1>
        {sub && <p className="lead mt-5 max-w-2xl">{sub}</p>}
        {children}
      </div>
    </section>
  );
}

export function Check({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-xs text-accent" aria-hidden>✓</span>
      <span>{children}</span>
    </li>
  );
}
