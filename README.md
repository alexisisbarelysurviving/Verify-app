# Verify

Check a product's NAFDAC number (or barcode), see who made it, check the seller,
and report or discuss fake products. Built with Next.js (App Router, TypeScript)
and a Postgres database (Neon), ready to deploy on Vercel.

- `/` is the website. `/app` is the app (splash, welcome, camera scan, pull-up sheet).
- Scanning uses the phone camera and `@zxing/browser`, so it works on iPhone Safari too.
- The camera needs HTTPS. Vercel gives you that, and `localhost` works for development.

## Run it on your computer

1. `npm install`
2. Create a free Neon database at https://neon.tech and copy its connection string.
3. `cp .env.example .env.local` and paste the connection string as `DATABASE_URL`.
4. `npm run db:setup` (creates the tables and loads the sample data).
5. `npm run dev`, then open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New, Project**, import the repository and deploy (Next.js is detected automatically).
3. In the project, open **Storage**, create a **Neon** Postgres database and connect it to the project. Vercel adds `DATABASE_URL` for you.
4. Create the tables once. Either:
   - run `vercel env pull .env.local` and then `npm run db:setup`, or
   - open the Neon SQL editor and run `db/schema.sql`, then `db/seed.sql`.
   (The setup script also adds four sample reports with comments. The SQL files add products and sellers only.)
5. Redeploy so the app picks up the variable. Open `/app` on your phone to try the camera.

## How it fits together

| Part | Where |
| --- | --- |
| Product lookup by NAFDAC number or barcode | `src/app/api/lookup/route.ts` |
| Sellers search and filter | `src/app/api/sellers/route.ts` |
| Reports (list, sort, create) | `src/app/api/reports/route.ts` |
| Replies | `src/app/api/reports/[id]/comments/route.ts` |
| Likes | `src/app/api/comments/[id]/like/route.ts` |
| Tables and sample data | `db/schema.sql`, `db/seed.sql`, `scripts/setup.mjs` |
| App screens | `src/components/app/` |

## Before this is a real product

- **The product data is made up.** The sample NAFDAC numbers, companies, addresses and phone numbers are fictional. A live version must check NAFDAC's official register (or data you are licensed to use), and sellers need to be verified by a real process.
- **No accounts yet.** Anyone can post reports and replies, and likes are remembered per browser only. Add sign-in and rate limiting before sharing the link widely.
- **Barcode lookup** only works for products that have a barcode stored in the `products` table.
- **Next ideas:** read the NAFDAC number off the pack with text recognition (OCR), sign-in, moderation of reports, and a way for manufacturers to register batches.
