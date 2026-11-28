# Partner with us: Supabase

Only partnership enquiries (`type: "partner"` at `/api/lead`) are stored in the
existing `public.partner` table. The page submits structured audience and offering
values; the server validates them against `lib/partners.ts` and derives the service
title. The form shows success only after Supabase confirms the save. Database
errors return a retryable 503 and never silently write a local lead file.

Server environment (local `.env.local` or Vercel project settings):

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SECRET_KEY=sb_secret_your_key
```

Keep the secret server-side, without a `NEXT_PUBLIC_` prefix. No Supabase login
is required for the existing public enquiry form. Admin authentication is required
to view/export partnership records through `/api/admin/records?collection=partners`.

| Form field | Supabase column |
| --- | --- |
| Your name | `name` |
| Work email | `work_email` (trimmed, lowercase) |
| College / company | `college` |
| Your role | `role` (null when blank) |
| Phone | `phone` (null when blank, otherwise 7–15 digits) |
| Message and College/Company marker | `description` |
| Interested in | `interested` (service title or General enquiry) |

Supabase generates `id` and `created_at`. The provided bigint phone column cannot
preserve `+` or leading zeros; a text column would be needed to retain formatting.
The API sends digit strings to avoid JavaScript integer rounding.

Run `supabase/migrations/202611110001_partner_privacy.sql` in the Supabase SQL Editor
to prevent direct public reads/writes. It does not delete rows. Application-side
credentials can save/list enquiries but cannot apply this schema migration.

Checks: `npm run test:partner`, `npm run test:registration`, `npm run typecheck`.
After a build with `NEXT_DIST_DIR=.next-verify`, run
`node scripts/verify-partner-live.cjs` for an opt-in live check. It creates two
synthetic enquiries, disables email/webhook notifications in its temporary server,
tests the API/admin exports and removes only those test rows.

The existing admin email notification remains optional (`ADMIN_EMAIL` and Resend
configuration). Notification failures do not invalidate a saved enquiry.
Contact/sponsor enquiries still use the existing local lead store. Buildathon
registration continues to redirect to the Google Form in `FORM_ID`.
