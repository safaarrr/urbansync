# Urban Sync

Official Urban Sync creative agency website built with Next.js 14, React, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

1. Install Node.js 20 or later.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` and configure `CONTACT_WEBHOOK_URL` if you want contact enquiries forwarded to a webhook.
4. Start development: `npm run dev`
5. Open `http://localhost:3000`.

## Production build

Run `npm run build`, then `npm run start`.

## Deploy to Vercel

Import this GitHub repository into Vercel. Select Next.js and deploy. Add `CONTACT_WEBHOOK_URL` in Vercel Environment Variables if using a contact webhook.

The contact form currently logs messages server-side when no webhook is configured; connect a webhook before using it for live enquiries.
