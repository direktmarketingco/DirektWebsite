# Direkt Marketing website

Bilingual (Albanian / English) marketing site for Direkt Marketing, a digital marketing agency
for businesses in Albania and Kosovo.

- Next.js 16 (App Router, `proxy.ts`, `next/root-params`), React 19, TypeScript
- Tailwind CSS 4 with design tokens in `src/app/globals.css`
- Motion (UI state), GSAP + ScrollTrigger + SplitText (scroll scenes), Lenis (smooth scroll)
- Mona Sans variable font (width axis 75-125) via `next/font`
- Photos from Unsplash (Unsplash License), served by Unsplash's CDN through a custom loader

The design system and build rules are in [docs/DESIGN.md](docs/DESIGN.md).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. The root redirects to `/sq` or `/en` (saved choice first, then
Albanian browser language, then country on Vercel, then English).

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`.

### Run it with Docker (self-hosting)

```bash
docker compose up -d --build
```

Serves the site on `127.0.0.1:3001` (put Nginx with TLS in front). `NEXT_PUBLIC_SITE_URL` is set
as a build argument in `docker-compose.yml`. Put `LEAD_WEBHOOK_URL=...` in a `.env` file next to
it so the free-audit form delivers leads; without it the form asks visitors to use WhatsApp or email.

## Structure

```
src/
  app/
    [lang]/            every page, mirrored under /sq and /en
      layout.tsx       root layout: font, header, footer, smooth scroll
      page.tsx         homepage (sections in components/home)
      services/        services index and /services/[slug]
      packages/  about/  contact/  health-check/  privacy/
      opengraph-image.tsx
    actions.ts         server action for the free-audit form
    sitemap.ts  robots.ts  icon.svg  globals.css
  proxy.ts             locale redirect for URLs without /sq or /en
  i18n/                locale config and dictionaries (en.ts, sq.ts)
  content/             site.ts (business facts), images.ts, services.ts
  components/          ui, layout, motion, forms, home, sections, pages, check, contact
docs/DESIGN.md         design system and build spec
```

All visible text lives in `src/i18n/dictionaries/en.ts` and `sq.ts`. The two files must keep
the same shape (TypeScript checks it).

## Before launch: replace the placeholders

Everything marked `TODO(client)` in `src/content/site.ts`:

- [ ] Production domain (`url`, or set `NEXT_PUBLIC_SITE_URL`)
- [ ] Email, phone, WhatsApp and Viber numbers
- [ ] Company registration number (NIPT / NUI) for the footer
- [ ] City or address
- [ ] Social profile links
- [ ] Monthly package prices. Visible prices usually bring more enquiries. For local context, one
      Albanian agency (PorositWeb) lists Meta Ads management at EUR 200-400/month and social media
      management from EUR 400/month (checked October 2026).

Copy to confirm (it describes how Direkt works, so it must be true before going live):

- [ ] Reply time "within one working day" (`cta.reassurance`, `form.successBody`, `contact.next`)
- [ ] Package contents (post counts, videos, platforms) in `packages.items`
- [ ] FAQ answers on contracts, account ownership and content production
- [ ] Working hours on the contact page
- [ ] About page statements and the privacy notice (have the privacy notice reviewed)
- [ ] Location claims: the site says it serves Albania and Kosovo

Strongly recommended next:

- Add real team photos and short bios (the About page is ready for a team section).
- Replace stock photos with your own shoots as soon as you have them (`src/content/images.ts`).
- Start collecting Google reviews and publish real results as case studies when clients agree.

## The free-audit form

The form posts to a server action (`src/app/actions.ts`). Set `LEAD_WEBHOOK_URL` to receive
leads as JSON (Make, Zapier, n8n, Slack incoming webhook, a CRM endpoint):

```
LEAD_WEBHOOK_URL=https://hook.example.com/your-endpoint
```

Payload: `link`, `contact`, `name`, `message`, `locale`, `source` (home, contact, check...),
`context` (health check answers as JSON), `receivedAt`. Without the variable, development logs
leads to the console and production asks visitors to use WhatsApp or email instead, so no lead
is silently lost.

## Deploy

Any Node host works; Vercel is the simplest (it also provides the visitor country used for the
language redirect). Set `NEXT_PUBLIC_SITE_URL` and `LEAD_WEBHOOK_URL` in the project settings.

## Data sources

Market figures on the homepage come from DataReportal, Digital 2026: Albania and
Digital 2026: Kosovo (published 8 November 2025, October 2025 data). Update them when newer
reports come out (`home.market.stats` in the dictionaries).
