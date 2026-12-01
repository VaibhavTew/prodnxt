# ProdNxt Academy

ProdNxt Academy partners with universities to teach Product Management and applied AI, and with organisations to upskill employees. The Next.js website presents teaching modules and the Prodathon campus buildathon format. Institutions and employers can send partnership enquiries.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` if you need to configure Supabase or the admin panel. Set `ADMIN_PASSWORD` to sign in at http://localhost:3000/admin.

## Site content

- **Teaching modules** can be added, edited, reordered or hidden from the admin panel. Modules support learning outcomes, tools, curriculum topics, projects, instructors and session dates.
- **College partners** may be listed on the Partnerships page by adding verified institutions in admin. The homepage logo strip features four illustrative examples of Indian MBA institutions.
- **All content (JSON)** includes contact details and founder profiles. Admin saves are written to `data/content.json` by default. New installations use `lib/defaults.ts`.
- **Submissions** includes partnership enquiries and historical records with CSV export.

## Enquiry storage

Partnership enquiries save to `public.partner` in Supabase using server-only `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. See [partnership setup and field mapping](docs/partner-supabase.md). `ADMIN_EMAIL`, `RESEND_API_KEY` and `EMAIL_FROM` configure optional email notifications.

Historical records and editable content use the filesystem in `DATA_DIR`. Use persistent storage for that directory in production.

`/register` opens the public Prodathon overview. Older enrollment URLs lead to the relevant curriculum, and older payment confirmations can still be processed.

## Checks

```bash
npm run typecheck
npm run test:partner
npm run test:registration
npm run build
```
