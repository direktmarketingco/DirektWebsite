# Direkt Marketing: design system and build spec (v2, social-app direction)

This is the contract for everyone building the site. Read it fully before writing code.
It replaces v1 ("editorial-loud / the straight line"). The research in `docs/research/` still
applies where it does not conflict with this file.

## 1. Brief

- **Who:** Direkt Marketing, a digital marketing agency (social media, paid ads, content and
  video, branding, websites) for small and mid-size businesses in Albania and Kosovo.
- **For whom:** owners and managers, often 35-55, reading on a phone between customers,
  skeptical after bad agency experiences. They live inside Instagram, Facebook and TikTok.
- **Primary job of the site:** get a business owner to send a first message (free audit form,
  WhatsApp or Viber) within one visit.
- **Language:** Albanian is the main language (`/sq`, default redirect). English stays as the
  second language (`/en`). URLs stay in English (`/sq/services`). Navigation and footer link
  labels are in English in both languages (client decision, 30 Nov 2026).

## 2. Concept: "Direkt = Direct Message"

The agency's name already says what social media is for: a direct line to the customer. So the
site is built from the grammar of a social app the visitor already knows how to use, made in
white and logo red:

| Social-app pattern | Where it lives on the site |
|---|---|
| Story player (progress segments, tap to advance) | Homepage hero, with the logo animation as the first story |
| Story circles with a red "unseen" ring | Services rail on the homepage |
| Profile header + highlights + grid | About page, services index |
| Feed post (header, media, caption) | Market facts, content formats, blog list |
| Poll | Health-check teaser and the quiz itself |
| Thread / chat bubbles | How we work, final CTA, contact page |
| Bottom tab bar | Mobile navigation |

**The one bold thing:** the hero story player. Everything else is quiet, disciplined and fast,
the way a good app feels. Do not add a second showpiece.

**Not a clone.** Never copy Instagram's, TikTok's or Meta's logos, icons, colors, gradients or
exact layouts. We borrow the behaviour (rings, segments, threads, polls), never the brand.

## 3. Hard rules (pre-flight fails if broken)

1. **Honesty:** no invented clients, logos, testimonials, likes, follower counts, view counts,
   results or awards. Example content (sample posts, sample report) carries a visible
   "Shembull / Example" label. The only statistics are the sourced DataReportal figures.
2. **No people in stock video.** Product, tools and spaces only. Real camera footage, no CGI or
   AI-generated clips. See section 10.
3. **All copy comes from the dictionaries** (`src/i18n/dictionaries/sq.ts` and `en.ts`, same
   shape). Albanian: standard language, formal "ju".
4. **Tokens only.** Colors through token classes (section 4). Never raw hex in components.
5. **Icons:** only the in-house set in `@/components/ui/icons` (section 8), only in navigation,
   the tab bar, the story player and chat UI. No icon libraries, no emoji, no icon-in-a-square
   feature cards. Platform logos (simple-icons) only in the channels strip.
6. **No em dashes or en dashes in visible text.** No gradient text, no glassmorphism, no glows,
   no purple. No gradient story rings: the ring is solid red.
7. **No all-caps eyebrow labels above headings.** Numbered markers only where the content is a
   real sequence (process thread, quiz steps).
8. **One primary CTA per intent:** `dict.cta.audit` for the free audit (red button),
   WhatsApp/Viber as secondary links, `dict.cta.check` for the quiz.
9. **Accessibility:** semantic landmarks, headings in order, visible focus, AA contrast,
   keyboard reachable, `prefers-reduced-motion` respected, every video muted with a visible
   pause control, alt text from the registry.
10. **Server-render first.** Content readable without JavaScript. JS adds behaviour only.

## 4. Color

Light only. Dark mode is removed: the brand is white and red. Red is the color of
"new", "live" and "send" in every app the audience uses, and that is exactly how we use it.

| Token | Value | Role |
|---|---|---|
| `bg` | `#FFFFFF` | Page background. Pure white, no warm paper. |
| `surface-2` | `#F4F2F2` | Quiet fills: input backgrounds, chat bubbles from the visitor, poll options, alternate bands. Slightly warm, derived from the red. |
| `line` | `#E6E2E2` | Hairlines, card borders, dividers. |
| `ink` | `#000000` | Headlines and body text. True black, like the apps. |
| `muted` | `#6A6464` | Secondary text, captions, timestamps, sources. 5.8:1 on white. |
| `red` (accent) | `#E4002B` | Logo red. Primary buttons, story rings, active tab, links, focus ring, the single red band. 4.85:1 on white. |
| `red-press` (accent-ink) | `#A80020` | The deep end of the logo gradient. Pressed/hover state of red buttons; red text at small sizes (7.8:1). |
| `hero` | `#F9F9F9` | Hero background, matching the logo video so they meet without an edge. |
| `on-red` | `#FFFFFF` | Text on red. |
| `success` | `#1E8A4C` | Positive deltas in the sample report only. |

The logo (traced from the client's reveal video) lives in `public/brand`: `direkt-logo.svg` (D mark
with a #E4002B to #A80020 gradient, wordmark #121316) and `direkt-mark.svg`. The mark is the
"profile picture" on posts, polls, chat bubbles and the story header (`Avatar`).

**Red budget:** red covers at most about 10% of any screen. Exceptions: the final CTA band (one
per page) and the hero only if the logo animation itself is red. Never red body text.

## 5. Typography

One family: **Mona Sans** (variable, width 75-125, weight 200-900, full Albanian support), already
loaded as `--font-mona`. Personality comes from the width axis:

- **Display / headlines:** expanded (wdth 115-125), heavy (750-850), tight tracking. Reads like a
  profile name or a bold caption.
- **UI and body:** normal width (100), 430-500 weight. Reads like an app.
- **Numbers:** tabular lining figures (`type-num`).

| Utility | Size (mobile to desktop) | Use |
|---|---|---|
| `type-display` | 48 to 128px, lh 0.92 | Hero headline only |
| `type-h1` | 40 to 88px, lh 0.95 | Page titles |
| `type-h2` | 32 to 64px, lh 1.0 | Section headlines |
| `type-h3` | 22 to 30px, lh 1.15 | Card and post titles, FAQ questions |
| `type-lead` | 18 to 22px, lh 1.45 | Intro paragraphs, one per section |
| body | 16 to 18px, lh 1.55 | Everything else, max 65ch |
| `type-small` | 14 to 15px, lh 1.45 | Captions, meta, timestamps, sources |

Sentence case everywhere. No uppercase labels. Headlines `text-wrap: balance`, paragraphs
`pretty`.

## 6. Space, shape, depth

- **Spacing scale (4px base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Section rhythm:** `section-y` (80 / 128px) for main sections, `section-y-sm` (56 / 88px) for
  supporting ones. Alternate dense and calm on purpose.
- **Container:** `page-x`, max 1280px (narrower than v1: an app column, not a poster), margins
  20 / 32 / 48px. 12-column grid. Text content left-aligned. Centered only inside chat bubbles
  and the story player.
- **Radius by hierarchy:**
  - `--radius-sm` 10px: inputs, poll options, small media
  - `--radius-md` 18px: posts, panels, chat bubbles (with one 6px "tail" corner)
  - `--radius-lg` 28px: hero frame, story viewer, red band
  - pill: buttons, chips, tab bar
  - full circle: story rings and avatars
- **Depth:** flat. Borders (`line`) instead of shadows. One shadow only, `shadow-float`, for things
  that float above the page: the mobile tab bar, the story viewer, open menus.

## 7. Layout of every section (the structure rule)

Every section has **one job** and answers **one visitor question**. Every section is built in the
same order:

1. **Headline** that states the result or answers the question (`type-h2`)
2. **One supporting sentence** (`type-lead`, muted, max 48ch)
3. **The main content** (the social-app pattern for that section)
4. **One action** (button or text link), never more than one primary

Proof sits next to the doubt it answers. If a section cannot name its job and question, cut it.

## 8. Components

| Component | Spec |
|---|---|
| **Header (desktop)** | White, 64px, hairline bottom border on scroll. Logo left, links center (English labels), language switch + red pill "Merrni auditin falas" right. |
| **Tab bar (mobile)** | Fixed bottom, white, `shadow-float`, pill-shaped, 5 slots: Home, Services, red DM button (center, opens contact), Packages, About. Icon + small label. Active = red icon + label. Respects `env(safe-area-inset-bottom)`. The desktop header becomes logo + menu on mobile. |
| **Buttons** | Pill. Primary: red bg, white text, press `scale(.97)` 120ms + `red-press`. Secondary: black outline. Quiet: text with underline on hover. Disabled: 40% opacity. Focus: 2px red ring, 3px offset. |
| **Story circle** | 72-88px avatar in a 3px solid red ring with 3px white gap; seen = `line` ring. Label below, one line, `type-small`. |
| **Story viewer** | Modal dialog, 9:16, `--radius-lg`. Segmented progress bar on top (thin, white on dark video, black on light). Tap right/left or arrow keys to move, hold or Space to pause, Esc to close. Auto-advance 6s per frame; never autoplays sound. Last frame has the action. |
| **Post** | Header row (logo avatar + "direkt" + muted meta), media (4:5 or 1:1, `--radius-md`), caption (2-4 lines), one action. Optional "Shembull" chip on examples. No like/comment counts. |
| **Poll** | Question `type-h3`, 2-4 full-width options in `surface-2`, `--radius-sm`. Chosen = red border + filled bar. Options are links so it works without JS. |
| **Thread** | Chat bubbles: Direkt left (white with `line` border), visitor right (`surface-2`). Small timestamp-like step labels ("Dita 1", "Java 1", "Muaji 1") because the process is a real sequence. |
| **Inputs** | 52px tall, `surface-2`, no border until focus (red). Visible labels above. One column on mobile. |
| **FAQ** | Native `<details>`, hairline list, question `type-h3`, plus that turns into a cross. |
| **Icons** (`@/components/ui/icons`) | In-house 24px line set, 1.75 stroke, round caps: home, grid (services), send (DM), tag (packages), user (about), play, pause, close, chevron, arrow. Nothing else. |

## 9. Motion

- **One orchestrated moment:** the hero story player (segments fill, clips crossfade 400ms).
- Everything else responds to an action: opening the story viewer (scale from 0.96, 250ms),
  choosing a poll option (bar fills 300ms), menu and tab transitions (200ms), button press
  (120ms). Easing `cubic-bezier(0.23, 1, 0.32, 1)` (ease-out). No bounce.
- **Removed from v1:** Lenis smooth scrolling (native scroll feels like an app), pinned scroll
  scenes, the scrubbed manifesto, the sticky stack, cursor-following photos, the breathing
  headline, film grain. Plain `.reveal` on scroll is allowed for at most two elements per page.
- GSAP stays available only for the story player timeline if CSS is not enough; Motion
  (`motion/react`) for UI state. Never both in one component.
- `prefers-reduced-motion`: story player shows the poster frame with a play button, no
  auto-advance; all transitions instant.

## 10. Imagery and video

- **Hero:** the Direkt logo animation (from the client) as the first story segment, followed by
  two stock clips. Delivered as MP4 (H.264) + WebM (VP9), muted, `playsinline`, `loop` per
  segment, with a poster JPG/AVIF. Two crops: 16:9 desktop (1920x1080) and 9:16 mobile
  (1080x1920). Each file under 3 MB, 6-10 s.
- **Stock video rules:** no people at all (no faces, no bodies; hands only if the client approves).
  Real footage only, natural or studio light, shallow depth of field, slow camera movement.
  Subjects: a camera on a tripod recording a product on a table, an opened shipping box with
  branded marketing material inside (slow push-in), printed flyers and business cards, a ring
  light switching on in an empty studio, a phone on a gimbal recording a product, a camera
  viewfinder screen showing a product, softboxes and backdrops. Sources with free commercial
  licences: Pexels, Pixabay, Mixkit, Coverr. Record source URL and licence in
  `src/content/videos.ts`.
- **Mockups:** Direkt-branded mockups rendered from code (phones with Direkt posts, ad, business
  profile and editor; business cards; a 3D box; a monthly report; the site on a laptop) live in
  `public/mockups` and are the default visual of every service page, the hero frames 2 and 3, the
  feed and the blog. A stock clip, when added, replaces the mockup in the same slot.
  Generator: render HTML with headless Chrome, save WebP at 1200x1500 (4:5) or 1920x1080.
- **Photos:** only no-people Unsplash photos remain (studio band, About). Media always in
  `--radius-md` frames.
- **Full plan per page:** `docs/SEO-AND-VIDEO-PLAN.md`.
- No AI-generated images, no 3D blobs, no stock smiles.

## 11. Pages and their structure

Each link is its own page. Every page: intro (title + one sentence) then sections built by the
rule in section 7, ending with the final CTA band.

| Page | Path | Sections |
|---|---|---|
| Home | `/sq` | Hero story player; channels strip; services story rail; content formats feed (examples, labelled); market facts as posts (sourced); how we work as a thread; behind-the-scenes video band; health-check poll; packages; FAQ; final CTA as a DM thread with the audit form; footer |
| Services | `/sq/services` | Profile-style intro; services as a grid of 4:5 tiles (photo/video + name + one line), each opening its page |
| Service | `/sq/services/[slug]` | Problem in the client's words; what's included; how it works (thread); what you get; matching package; service FAQ; final CTA. Unique H1, title and description per service |
| Packages | `/sq/packages` | Three packages side by side (recommended marked), ad budget note, custom project, FAQ, final CTA |
| About | `/sq/about` | Profile header (logo avatar, name, one-line bio, real facts only), highlight circles for principles, market statement, final CTA |
| Contact | `/sq/contact` | DM inbox layout: channel list (WhatsApp, Viber, email, phone) left, thread with the audit form right; what happens next; hours and location |
| Health check | `/sq/health-check` | Quiz as a sequence of polls, result as a summary post, audit form |
| Blog | `/sq/blog`, `/sq/blog/[slug]` | Feed of articles, one specific topic per article (SEO). Added in phase 3 |
| Privacy, 404 | | Plain text pages in the same type system |

## 12. SEO requirements

- One H1 per page; unique Albanian title (under 60 characters) and description (under 155) per
  page and per service, written about that page's specific topic.
- `hreflang` sq/en with `x-default` pointing to Albanian.
- JSON-LD: `ProfessionalService` on home (real address once provided), `Service` on each service
  page, `FAQPage` where an FAQ is shown, `Article` on blog posts, `BreadcrumbList` on inner pages.
- Videos lazy-loaded below the fold, poster images with descriptive alt, no layout shift
  (fixed aspect ratios). Target: LCP under 2.5 s on a mid-range phone.

## 13. Definition of done (per change)

- `npm run typecheck` and `npx eslint <files>` clean.
- Both locales render; Albanian strings are 20-30% longer, test the longest.
- Checked at 360, 768, 1280 and 1600px, keyboard only, and with reduced motion.
- Review against section 3 and the crafted-ui checklist: no default heading font, no
  card-grid filler, one bold moment only, copy that would not fit a competitor.
