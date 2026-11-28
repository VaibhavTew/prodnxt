import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex shrink-0 items-center gap-2 ${className}`} aria-label="ProdNxt Academy home">
      <Image src="/icon.svg" alt="" width={40} height={40} unoptimized className="shrink-0" />
      <span className="flex flex-col gap-1">
        <span className="font-display text-[25px] font-bold leading-[.9] tracking-[-.055em] text-white">
          Prod<span className="text-[#4932C8]">Nxt</span>
        </span>
        <span className="pl-px text-[10px] font-semibold uppercase leading-none tracking-[.24em] text-muted">Academy</span>
      </span>
    </Link>
  );
}
