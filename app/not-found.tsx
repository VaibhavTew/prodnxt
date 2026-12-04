import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container max-w-xl text-center">
        <p className="eyebrow">404 error</p>
        <h1 className="mt-4 text-4xl font-bold">Page unavailable</h1>
        <p className="lead mt-3">The link may be outdated or the address may have changed.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back to home</Link>
          <Link href="/workshops" className="btn-ghost">Browse bootcamps</Link>
        </div>
      </div>
    </section>
  );
}
