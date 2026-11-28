# ProdNxt Academy

Product management and AI training, plus the free Prodathon AI buildathon.
Next.js 15 (App Router) + Tailwind CSS. Buildathon registrations open an external Google Form. Partnership enquiries use Supabase.

## Quick start

```bash
npm install
cp .env.example .env.local     # set FORM_ID and ADMIN_PASSWORD
npm run dev                    # http://localhost:3000
```

Admin panel: **http://localhost:3000/admin**. Sign in with the password in `ADMIN_PASSWORD`.

## The funnel

| Step | Where | What happens |
|---|---|---|
| Free registration | Register buttons -> `/register` -> Google Forms | Responses are collected by the Google Form configured in `FORM_ID`. |
| Paid enrollment | `/workshops` → `/workshops/[slug]` → `/enroll/[slug]` | Checkout via Razorpay / Stripe / mock |
| Post-payment | `/enroll/success` + confirmation email | Captures Zoom email, time zone, experience, goals |

## Editing content (no code)

Everything editable lives in `/admin`:

- **Progress bar**: manually enter the Google Form response count, goal, display settings and event date label. There is no automatic response sync.
- **Workshops**: add, edit, reorder, hide or delete modules. Each one automatically gets a tile, a detail page at `/workshops/<slug>`, a checkout page and a sitemap entry. Each workshop can also have:
  - an instructor (hidden until a name is set)
  - a session-by-session agenda
  - tools chips
  - real session dates in IST. Once dates are set, the page shows a schedule with "Add to calendar" links, and the price card shows the start date instead of the schedule text.
- **Logos & testimonials**: partner colleges, sponsors and quotes. These layouts handle small numbers: 0 logos shows an invite card, 1–5 shows a grid plus a "Your college next?" tile, and 6 or more shows a scrolling marquee. 0 testimonials hides the block and 1 shows a large featured quote.
- **All content (JSON)**: site email, phone, socials, currency, buildathon format, eligibility, prizes, rules, FAQ, and team.
- **Submissions**: partners (Supabase), enrollments and other leads, with CSV export. Buildathon responses are viewed in Google Forms.

Images: drop files into `public/logos/` or `public/workshops/` and reference them as `/logos/x.png`, or paste any https URL.

Admin saves go to `data/content.json`. Until the first save, the site uses the seed content in `lib/defaults.ts`.

## Payments

Set `PAYMENT_PROVIDER` to `razorpay`, `stripe` or `mock`. If you leave it empty, the provider is picked based on which keys are set.

- **Razorpay**: set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. Checkout opens on the page. The server verifies the HMAC signature before marking an order paid.
- **Stripe**: set `STRIPE_SECRET_KEY`. Customers are redirected to Stripe Checkout, and the server checks the session when they come back.
- **mock**: marks orders paid with no charge, for testing. **It is blocked in production** unless `ALLOW_MOCK_PAYMENTS=true`. If no real provider is configured in production, checkout pages show "Reserve a seat → Contact" instead.

Prices always come from server-side content. The browser can't change them. To add a gateway, extend `createPayment` and `verifyPayment` in `lib/payments.ts`.

**Webhook (set this up before going live):** point your provider at `https://<your-domain>/api/payments/webhook`. That way a payment still gets confirmed if the student closes the tab mid-redirect.

- Razorpay: subscribe to `order.paid` and set `RAZORPAY_WEBHOOK_SECRET`.
- Stripe: subscribe to `checkout.session.completed` and set `STRIPE_WEBHOOK_SECRET`.

Signatures are verified, and confirmation is idempotent, so the browser flow and the webhook can't double-send emails.

## Registration and storage

Set `FORM_ID` in `.env.local` to your full Google Forms responder URL, such as
`https://docs.google.com/forms/d/e/FORM_ID/viewform` or a `https://forms.gle/...`
link. A published form ID beginning with `1FAIpQL` is also supported. Restart the
dev server after changing environment variables. On Vercel, set `FORM_ID` in the
project environment and redeploy.

Every Register action opens `/register`, which redirects to that Google Form.
No buildathon registration form is rendered on the website. The app does not
collect, store or email buildathon signup data. Configure response receipts and
notifications in Google Forms if desired. Missing/invalid `FORM_ID` returns a
friendly unavailable message rather than redirecting somewhere unexpected.

Buildathon database storage and signup APIs have been removed.
Existing database records are not changed. The progress bar uses a manually
maintained count from Google Forms, and there is no local registration export.

Partnership enquiries save to `public.partner` in Supabase using server-only `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. See [partnership setup and field mapping](docs/partner-supabase.md). The admin Submissions tab includes a Partners view and CSV export. Run `npm run test:partner` for its regression checks.

Enrollments, contact/sponsor leads and admin-edited content still use JSON files in `DATA_DIR`.
Those separate features need persistent storage when deployed; the Google Form
registration flow itself does not need a database or writable disk.
`FORM_WEBHOOK_URL` can mirror remaining enrollments and local leads to an external service.

Run `npm run test:registration` and `npm run typecheck` for checks.

## Email

Set `RESEND_API_KEY` and `EMAIL_FROM` to send through [Resend](https://resend.com). Without a key, emails are logged to the console. Emails sent:

- enrollment confirmation
- internal notifications to `ADMIN_EMAIL` for new leads and enrollments

## Before launch checklist

- [ ] Replace placeholder copy: prizes, team, socials, contact email (`/admin` → All content)
- [ ] Have a lawyer review `/privacy` and `/terms` (DPDP Act / GDPR), especially the refund policy
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain
- [ ] Configure payment keys and send a live test payment
- [ ] Configure Resend and verify your sending domain
- [ ] Set a strong `ADMIN_PASSWORD`
- [ ] Add an OG image at `app/opengraph-image.png` (1200×630)

## Re-skinning

The accent color is set in one place: `accent` in `tailwind.config.ts` (currently `#C6FF3D`). Fonts are loaded in `app/layout.tsx`.
