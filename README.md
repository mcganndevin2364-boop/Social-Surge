# Postivo / Social Surge MVP

A polished Next.js MVP that combines simple cross-posting with calendar, analytics, connected-account, and AI-caption workflows.

## Included

- Marketing landing page
- Responsive SaaS dashboard
- Interactive post composer
- AI rewrite demo
- Content calendar
- Analytics views
- Social account connection demo
- Mobile navigation
- Vercel-ready Next.js 14 setup

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel

1. Upload this project to the root of the GitHub repository.
2. In Vercel, choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep **Framework Preset: Next.js**.
5. Deploy.

## Real integrations still required

The current version is a functional front-end MVP. Production publishing requires:

- Supabase/PostgreSQL for users, posts, schedules, and encrypted tokens
- Official OAuth apps for Meta, TikTok, LinkedIn, YouTube, Threads, etc.
- A background job service such as Trigger.dev or Inngest
- Object storage such as Cloudflare R2 or Amazon S3
- OpenAI API for live caption generation
- Stripe for subscriptions

## Replace the current GitHub folder

The existing repository stores the app inside `Social Surge 1 2/`. The cleanest Vercel setup is to place the contents of this package at the repository root. If you keep the subfolder, set Vercel's **Root Directory** to that folder.
