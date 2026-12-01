# On-site SEO plan for direktmarketing.dev

Written 1 December 2026 for **Claude Code on the production server**. Work through it in order.
Off-site SEO (Google Business Profile, reviews, directories, links, PR) is handled separately and
is **not** part of this task.

## Context

- Business: **Direkt Marketing**, a digital marketing agency in Tirana, Albania, serving Albania and Kosovo.
- Site: Next.js 16 App Router, React 19, TypeScript, Tailwind 4. Albanian (`/sq`) is the default, English (`/en`) second.
- Hosting: this server. `docker compose up -d --build` serves the app on `127.0.0.1:3001`, Nginx proxies `direktmarketing.dev` to it (see `docker-compose.yml`, `Dockerfile`).
- Google Business Profile: verified on 1 Dec 2026, category "Marketing agency", service-area business (street address hidden), phone **069 419 9128**.
- Google review link: `https://g.page/r/CR6kG9-DvXwxEAI/review`
- Google Maps link of the profile (use in `sameAs` and the contact page): `https://maps.google.com/maps?cid=3565933379052086302` (place ID `ChIJUUXWh6itYQ4RHqQb34O9fDE`)
- Opening hours set on the Google profile on 1 Dec 2026: **Monday to Friday 09:00–18:00, Saturday and Sunday closed**. Use exactly these on the site.
- Services on the Google profile (same 8 as the site, in Albanian): Marketing dixhital; Menaxhim i rrjeteve sociale; Reklama në Facebook, Instagram dhe Google; Marketing produkti; Foto dhe video për rrjete sociale; Krijim faqe interneti; Branding dhe krijim logo; SEO dhe Profili i Biznesit në Google.
- Problem to solve: Google autocorrects "Direkt Marketing" to the generic "direct marketing". The site must make the brand an unmistakable entity: same name everywhere, city next to it, Organization data with links to every profile.

## Rules (do not break these)

1. Read `AGENTS.md` first. This Next.js version differs from your training data: check `node_modules/next/dist/docs/` before using any metadata, proxy or script API.
2. **Never invent** clients, reviews, ratings, numbers, prices, awards or addresses. If a fact is missing, ask the owner or leave the field out.
3. Packages show **no prices**. Nav and footer link labels stay in **English** in both languages. All other visible text is Albanian on `/sq`, English on `/en`. `src/i18n/dictionaries/sq.ts` and `en.ts` must keep the same shape.
4. Business facts live in **one place**: `src/content/site.ts`. Components and JSON-LD read from it; never hard-code a phone or email elsewhere.
5. The name, phone and hours on the site must match the Google Business Profile **character for character**.
6. Do not commit secrets. Keys and IDs go in `.env` next to `docker-compose.yml` (already git-ignored) or as build args.
7. Run `npm run typecheck`, `npm run lint` and `npm run build` before every deploy. Commit in small steps with clear messages.

## Step 0: Pre-flight

- [ ] `git status` and `git log -1`. The server must be on `main` at commit `2d11398` or later (the social-app redesign). If it has local changes, show them to the owner before pulling.
- [ ] `git pull origin main`.
- [ ] Confirm `NEXT_PUBLIC_SITE_URL` is `https://direktmarketing.dev` in `docker-compose.yml`, and change the fallback in `src/content/site.ts` from `https://direktmarketing.co` to `https://direktmarketing.dev`.
- [ ] Note the Nginx site config path (`/etc/nginx/sites-enabled/...`). Back it up before any edit.

## Step 1: Ask the owner for these facts (one message, then wait)

| Fact | Used for | If the owner has none |
|---|---|---|
| Email on the domain, e.g. `info@direktmarketing.dev` | footer, contact, schema | keep the field out of schema; ask again later |
| WhatsApp and Viber numbers (same as 069 419 9128?) | contact buttons | hide Viber (`viber: null`) |
| Legal company name and **NIPT** | footer, `legalName`, `taxID` | leave `registration: null` |
| City shown publicly (Tirana) | footer, schema `addressLocality` | Tirana |
| Real URLs of Instagram, Facebook, TikTok, LinkedIn, YouTube | footer, `sameAs` | remove the ones that don't exist |
| Google Search Console HTML-tag code (or confirm DNS TXT is done) | verification | owner does DNS at registrar |
| Bing Webmaster Tools code | verification | skip |
| GA4 measurement ID (`G-...`) | analytics | skip analytics |
| `LEAD_WEBHOOK_URL` (Make/Zapier/email) for the free-audit form | lead delivery | form keeps asking for WhatsApp/email |

Phone format everywhere: display **`069 419 9128`** (as on Google), link `tel:+355694199128`, schema `+355694199128`.

## Step 2: One domain, one URL per page

- [ ] Nginx: `http://` → `https://` with 301, and `www.direktmarketing.dev` → `direktmarketing.dev` with 301 (keep the path and query). `.dev` is HTTPS-only by browser preload, so the certificate must cover both hosts.
- [ ] `curl -sI` checks: `http://direktmarketing.dev/sq`, `https://www.direktmarketing.dev/sq`, `https://direktmarketing.dev/` each end in exactly one redirect to `https://direktmarketing.dev/sq` (the `/` → `/sq` hop from `src/proxy.ts` may be a second step; that is fine).
- [ ] Every page returns 200 and has exactly one `<link rel="canonical">` pointing to itself on `https://direktmarketing.dev`.
- [ ] If the server ran an older site before, check Nginx access logs (and later Search Console) for old URLs that now 404, and add 301s to the closest new page.

## Step 3: Real business facts in `src/content/site.ts`

- [ ] Fill contact, registration, location, socials from Step 1. Remove placeholder social links (the generic `https://www.instagram.com/` etc.).
- [ ] Add to `site`: `legalName`, `hours` (structured, e.g. `[{ days: ["Mo","Tu","We","Th","Fr"], opens: "09:00", closes: "18:00" }]`), `googleMapsUrl`, `googleReviewUrl` (`https://g.page/r/CR6kG9-DvXwxEAI/review`).
- [ ] Footer on every page: name, city, phone as `tel:` link, email, hours, NIPT if given. Plain text, not an image.
- [ ] Contact page: same block plus a "Na lini një vlerësim në Google" / "Leave us a Google review" link and a "Na gjeni në Google" link to the profile. Add the review link to the form's success message too. Both strings go in the dictionaries.
- [ ] Do **not** publish a street address: the Google profile hides it. City and country only.

## Step 4: One Organization entity for the whole site (JSON-LD)

Today the home page has a `ProfessionalService` block with placeholder phone and an SVG logo, and other pages repeat small `Organization` objects. Replace with one entity:

- [ ] Create `src/lib/schema.ts` exporting `organizationId = \`${site.url}/#organization\`` and a function that builds the entity. Render it once, from the root layout (`src/app/[lang]/layout.tsx`), on every page.
- [ ] Type `ProfessionalService` (a LocalBusiness subtype) with:
  `@id`, `name: "Direkt Marketing"`, `alternateName: ["Direkt"]`, `legalName`, `url: https://direktmarketing.dev`, `logo` (a **PNG at least 512×512**, add `public/brand/direkt-logo-512.png`, not SVG), `image` (the OG image), `description` (from the dictionary, per locale), `telephone`, `email`, `address: { "@type": "PostalAddress", addressLocality: "Tirana", addressCountry: "AL" }` (no street), `areaServed` (Albania, Kosovo), `openingHoursSpecification` (only if hours are known), `sameAs` (Google Maps URL + every real social profile; add Clutch etc. later), `taxID` (NIPT, if given), `knowsAbout` (service names), `availableLanguage: ["sq","en"]`.
- [ ] Other pages reference it by `@id` instead of repeating it: `Service.provider`, `Article.author` and `Article.publisher`, `ContactPage.mainEntity`. Also fix `Article.publisher.logo`, which points to an SVG today.
- [ ] Add a `WebSite` object (`@id: ${site.url}/#website`, `name`, `url`, `inLanguage`, `publisher: { @id: organizationId }`).
- [ ] Omit any property whose value is missing. Never output placeholder values.
- [ ] Validate home, one service page, contact and one blog post with Google's Rich Results Test and validator.schema.org. Zero errors.

## Step 5: Titles, descriptions and headings

Titles must be **at most 60 characters** including the ` | Direkt Marketing` suffix; descriptions 120–155 characters with a reason to click (e.g. "Analizë falas"). Today the home title is 73 characters and several service titles exceed 60.

Suggested Albanian titles (keyword first, city where it fits). Write matching English ones in `en.ts`:

| Page | Dictionary key | Suggested title (length with suffix) |
|---|---|---|
| Home (absolute) | `meta.siteTitle` | `Direkt Marketing \| Agjenci marketingu dixhital, Tiranë` (54) |
| About | `meta.pageTitles.about` | `Rreth nesh: agjenci marketingu në Tiranë` (59) |
| Digital marketing | `services.items.digital-marketing.seoTitle` | `Marketing dixhital në Tiranë dhe Kosovë` (58) |
| Social media | `…social-media.seoTitle` | `Menaxhim rrjetesh sociale në Tiranë` (54) |
| Paid ads | `…paid-ads.seoTitle` | `Reklama në Facebook, Instagram, Google` (57) |
| Product marketing | `…product-marketing.seoTitle` | `Marketing produkti dhe lançim produktesh` (59) |
| Content and video | `…content-video.seoTitle` | `Foto produktesh dhe video reklamuese` (55) |
| Web design | `…web-design.seoTitle` | `Krijim faqe interneti në Tiranë` (50) |
| Branding | `…branding.seoTitle` | `Krijim logo dhe branding për biznese` (55) |
| SEO | `…seo.seoTitle` | `SEO dhe Profili i Biznesit në Google` (55). "Google My Business" is the old name; replace it in the body text too, keeping one mention for people who still search it |

- [ ] Write a small check script (`scripts/seo-check.mjs`) that builds the list of titles and descriptions from both dictionaries and fails if a title is over 60 or a description is outside 110–160 characters. Run it in CI or before each deploy.
- [ ] Home kicker inside the H1 (`home.hero.kicker`): add the city, e.g. `Agjenci marketingu dixhital në Tiranë, për Shqipërinë dhe Kosovën`. Keep exactly one H1 per page.
- [ ] Brand spelling: always "Direkt Marketing" (capital D and M, with a k). Search the dictionaries for "Direct" and fix any slip.
- [ ] Each service page: the main phrase from the table appears in the title, H1, first paragraph and one H2.

## Step 6: Internal links

- [ ] Each service page links to 2 related services (already) **and** to its blog post(s) (`posts[].service`).
- [ ] Each blog post links to its service page in the body, not only in the footer area.
- [ ] Home links to every service page with descriptive anchor text (service name, not "Më shumë").
- [ ] Breadcrumbs: visible on service and blog pages, with `BreadcrumbList` JSON-LD (check it exists on blog posts too).

## Step 7: Search engines and analytics

- [ ] **Search Console**: preferred is a Domain property via DNS TXT (owner adds at the registrar). If the owner gives an HTML-tag code instead, add `verification: { google: process.env.GOOGLE_SITE_VERIFICATION }` to the root `generateMetadata`, passed as a Docker build arg (pages are static, so it must exist at build time). Same for Bing with `verification.other["msvalidate.01"]`.
- [ ] After deploy, tell the owner to submit `https://direktmarketing.dev/sitemap.xml` in Search Console and Bing Webmaster Tools, and to request indexing for `/sq` and `/en`.
- [ ] Check `sitemap.xml`: every URL uses `https://direktmarketing.dev`, includes both locales with `hreflang` alternates, no 404s. Add `lastModified` (blog: `published` date; other pages: build date).
- [ ] `robots.txt`: allow all, sitemap line uses the `.dev` URL.
- [ ] **GA4** (only if the owner gives an ID): load with `next/script` (`afterInteractive`) only when `NEXT_PUBLIC_GA_ID` is set. Send events: `generate_lead` (form success), `click_phone`, `click_whatsapp`, `click_viber`, `click_review`. Mention analytics cookies in the privacy page in both languages.
- [ ] `LEAD_WEBHOOK_URL` in `.env` if provided; submit one test lead and confirm it arrives.

## Step 8: Speed and images (Core Web Vitals)

Target on mobile (PageSpeed Insights) for Home, one service page and one blog post: **LCP under 2.5 s, CLS under 0.1, INP under 200 ms**.

- [ ] The hero logo video must not delay LCP: keep its poster image, `preload="metadata"` or `none` for every video below the first screen, and only the hero video eager.
- [ ] Videos in `public/videos` are already H.264 MP4 under 1 MB each; add Nginx caching (`Cache-Control: public, max-age=31536000, immutable` for `/_next/static/`, and at least 7 days for `/videos/`, `/mockups/`, `/brand/`), plus gzip/brotli for text.
- [ ] Every meaningful image has descriptive alt text in the page language (registry in `src/content/images.ts`). Purely decorative images keep `alt=""`.
- [ ] No layout shift from fonts or videos: fixed aspect ratios on media containers.

## Step 9: Content the owner must confirm (do not change without them)

These describe how Direkt works and must be true before Google shows them as facts:
- Reply time "within one working day" (`cta.reassurance`, `form.successBody`, `contact.next`).
- Package contents in `packages.items` (no prices).
- FAQ answers on contracts, account ownership and content production.
- About page statements and the privacy notice.

Show the owner the current text and apply their corrections.

## Step 10: Deploy and verify

- [ ] `npm run typecheck && npm run lint && npm run build && node scripts/seo-check.mjs`
- [ ] `docker compose up -d --build`, then `docker compose ps` and `docker compose logs --tail=50 web`.
- [ ] `curl -s https://direktmarketing.dev/sq | grep -E '<title>|rel="canonical"|hreflang|application/ld\+json'` and the same for `/en`, a service page and a blog post.
- [ ] Rich Results Test and PageSpeed Insights on the three test pages; paste the results to the owner.
- [ ] Commit and push to `main` with a summary of what changed.

## Report back to the owner

End with a short list: what was changed, what is still waiting on them (from the Step 1 table), and these reminders:
1. If the hours or services on the site ever change, change them on the Google profile the same day.
2. Submit the sitemap in Search Console and Bing Webmaster Tools.
4. Publish one new blog article every two weeks, each answering one real question clients ask and linking to its service page.
