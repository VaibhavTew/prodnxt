# ProdNxt Academy

ProdNxt Academy partners with universities to teach Product Management and applied AI, and with organisations to upskill employees. The Next.js website presents teaching modules and the Prodathon campus buildathon format. Institutions and employers can send partnership enquiries.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` to configure email or the admin panel. Set `ADMIN_PASSWORD` to sign in at http://localhost:3000/admin.

## Site content

- **Teaching modules** can be added, edited, reordered or hidden from the admin panel. Modules support learning outcomes, tools, curriculum topics, projects, instructors and session dates.
- **College partners** may be listed on the Partnerships page by adding verified institutions in admin. The homepage logo strip features four illustrative examples of Indian MBA institutions.
- **All content (JSON)** includes contact details and founder profiles. Admin saves are written to `data/content.json` by default. New installations use `lib/defaults.ts`.
- **Submissions** includes partnership enquiries and historical records with CSV export.

## Enquiry storage

Partnership enquiries on a writable server save to `partners.json` in `DATA_DIR` and trigger an email to `help@prodnxt.in`. On Vercel or when the filesystem denies the write, the inbox receives the enquiry and the form reports success once Resend accepts it.

Set `RESEND_API_KEY` in the deployment and verify the sender domain in Resend. Partnership emails use `ProdNxt Academy <help@prodnxt.in>` when `EMAIL_FROM` is unset. The admin panel reads and exports only records in `DATA_DIR`. Use a persistent writable directory and a single app instance for file-based records.

`/register` opens the public Prodathon overview. Older enrollment URLs lead to the relevant curriculum, and older payment confirmations can still be processed.

## Checks

```bash
npm run typecheck
npm run test:partner
npm run test:registration
npm run build
```
