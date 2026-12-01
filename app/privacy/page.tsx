import type { Metadata } from "next";
import { getContent } from "@/lib/store";

export const metadata: Metadata = { title: "Privacy Policy" };

// TEMPLATE — have this reviewed by a lawyer before launch (e.g. for India's DPDP Act 2023 / GDPR).
export default async function PrivacyPage() {
  const { site } = await getContent();
  return (
    <section className="section">
      <div className="container prose-legal max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Privacy Policy</h1>

        <p>
          This policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;) handles data from website visits and partnership enquiries, as well as records from earlier events and enrollments.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li><strong>Partnership enquiries:</strong> your name, work email, institution or organisation, and any additional details you provide.</li>
          <li><strong>Technical data:</strong> basic logs (such as IP address and browser type) needed to run and secure the site.</li>
          <li><strong>Records from earlier events and enrollments:</strong> information submitted through event forms, enrollment and optional Zoom details, and payment references and statuses.</li>
        </ul>

        <h2>How we use it</h2>
        <ul>
          <li>To respond to your messages and partnership enquiries.</li>
          <li>To coordinate past enrollments as needed, including session invitations, receipts and certificates.</li>
          <li>To prevent fraud and keep the platform secure.</li>
        </ul>

        <h2>Sharing</h2>
        <p>
          We don&apos;t sell your personal data. We share it only with service providers who help us run ProdNxt Academy (including hosting,
          data storage, email delivery, payments and video conferencing), with partner colleges for event coordination where applicable, or when required by law.
        </p>

        <h2>Retention</h2>
        <p>We keep your data for as long as needed to handle your enquiry, administer training or event records, and meet legal and accounting obligations.</p>

        <h2>Your rights</h2>
        <p>
          You can ask to access, correct or delete your personal data, or withdraw consent to marketing emails, by writing to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>Changes</h2>
        <p>We may update this policy. Material changes will be posted on this page with a new &quot;last updated&quot; date.</p>

        <h2>Contact</h2>
        <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </section>
  );
}
