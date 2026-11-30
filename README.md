# AM Scraper

Single-file Vercel API application with Supabase Auth and database-backed roles.

## Included
- Founder / CEO, Admin, and Reseller roles.
- First account becomes Founder only when it uses the one-time bootstrap key.
- New signups become pending trial resellers until approved.
- Trial defaults: 9,999,999 credits and 10,000 requests.
- Permanent reseller accounts have unlimited usage and no credit balance.
- Founder can assign Admin or Reseller; Admin can manage Reseller accounts only.
- Send Link and Verify Link API client. Requests are restricted to the signed-in user's verified email.
- Cookie and Magic Link values are passed through transiently and are not written to the database or application logs.

## Vercel environment variables
- SUPABASE_URL
- SUPABASE_PUBLISHABLE_KEY
- AM_DEFAULT_ORDER_ID

## First login
Create the first account using the one-time Founder setup key provided separately. Use the email address you control and confirm it if Supabase email confirmation is enabled. The key is consumed once and removed from the new user's metadata.

## Deploy
The Vercel project rewrites `/` to `/api/app`. The application entry point is `api/[...route].js`.

Only use the verification workflow with accounts and credentials you own or are authorized to manage.
