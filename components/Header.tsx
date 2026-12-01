"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

const nav = [
  { href: "/colleges", label: "Partnerships" },
  { href: "/workshops", label: "Teaching modules" },
  { href: "/buildathon", label: "Prodathon" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink-800/95 backdrop-blur-xl">
      <div className="container flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition hover:bg-[#f3efff] hover:text-accent ${
                pathname.startsWith(item.href) ? "bg-[#f3efff] text-accent" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/colleges#partner" className="btn-primary btn-sm hidden lg:inline-flex">Partner with us</Link>
        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="btn-ghost btn-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? "Close menu" : "Menu"}
        </button>
      </div>
      <nav id="mobile-nav" hidden={!open} className="border-t border-line bg-ink-800 lg:hidden" aria-label="Mobile">
        <div className="container py-4">
          <ul className="grid gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                  className="block rounded-lg px-3 py-3 font-semibold text-white hover:bg-[#f3efff] aria-[current=page]:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/colleges#partner" onClick={() => setOpen(false)} className="btn-primary my-3">Partner with us</Link>
        </div>
      </nav>
    </header>
  );
}
