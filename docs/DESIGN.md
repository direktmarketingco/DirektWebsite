# Direkt Marketing: design system and build spec

This is the contract for everyone building the site. Read it fully before writing code.
Research behind it: YouTube conversion research (vidIQ), web research of 28 agency sites
(17 international, 11 Albanian/Kosovar), and an award-site and craft study.

## 1. Design read

**Reading this as:** a launch site for a new local digital marketing agency, aimed at owners
and managers of small and mid-size businesses in Albania and Kosovo (often 35-55, on a phone
between customers, skeptical after bad agency experiences). The visual language is
**editorial-loud**: poster-scale variable typography, real photography, flat fields of signal
orange and ink, purposeful motion. It should feel hand-made by a studio that wins awards, and
read in five seconds like a business that brings customers.

**Concept: "The straight line."** Direkt means direct. Everything moves forward and up-right,
like the brand arrow: headlines rise out of masks, struck-out clichés give way to the real thing,
panels stack forward, numbers roll up. No detours: one main action on every screen.

**Dials:** design variance 8, motion 8, density 3.

## 2. Hard rules (pre-flight fails if broken)

1. **No icon library and no decorative icons.** The only glyph is the brand arrow
   (`@/components/ui/arrow`: `Arrow`, `ArrowSwap`). No Phosphor/Lucide, no icon-in-a-square
   feature cards, no emoji. Brand logos are allowed only in the channel strip (simple-icons).
2. **No card grids.** Group with space, hairline rules (`border-t border-line`), color fields
   and typography. Never three equal boxes with a heading and text.
3. **No em dashes or en dashes in any visible text.** Use periods, commas, colons, hyphens.
4. **No gradient text, no glassmorphism, no glows, no purple, no blobs.**
5. **Honesty:** no invented clients, logos, testimonials, counters or awards. The only
   statistics are the sourced DataReportal figures in the dictionary. The sample report must
   show its "example, illustrative numbers" label.
6. **All copy comes from the dictionaries** (`dict` prop). Never hardcode English or Albanian
   strings in components. If you need a new string, add it to BOTH `src/i18n/dictionaries/en.ts`
   and `sq.ts` (same shape), inside your own section's namespace, with a small Edit that does not
   touch other namespaces. Albanian: standard language, formal "ju", "agjenci", "dixhital".
7. **Tokens only.** Colors through Tailwind token classes (`bg-bg`, `bg-surface`, `bg-surface-2`,
   `text-ink`, `text-muted`, `border-line`, `bg-accent`, `text-accent-ink`, `text-on-accent`,
   `bg-band`, `text-on-band`, `text-band-muted`, `border-band-line`). Never hex, never
   `white`/`black`/`gray-*`. Dark mode works automatically through the tokens.
8. **Eyebrows (small uppercase labels above headlines): at most 3 on the whole homepage.**
   Do not add one by reflex. No section numbering ("01 / Services"), no "Step 1" labels.
9. **One primary CTA label per intent:** "Get a free audit" (`dict.cta.audit`) everywhere for
   the audit; WhatsApp/Viber are secondary contact links; `dict.cta.check` for the quiz.
10. **Accessibility:** semantic landmarks and headings in order, visible focus, AA contrast,
    keyboard reachable, `prefers-reduced-motion` respected (static final state), images with
    alt text from the registry, decorative duplicates `aria-hidden`.

## 3. Foundations (already built, use them)

| Thing | Where |
|---|---|
| Tokens, type utilities, grain, reveal, marquee, FAQ details | `src/app/globals.css` |
| Fonts: Mona Sans variable (wdth 75-125) as `--font-mona` | `src/app/[lang]/layout.tsx` |
| Dictionaries + `getDictionary`, `getLocale` | `src/i18n/` |
| Routes: `localePath(locale, paths.x)` | `src/lib/routes.ts` |
| Business facts, `whatsappLink()`, `viberLink()` | `src/content/site.ts` |
| Photos by key (`images`, `ImageKey`), `<Photo name locale sizes className />` | `src/content/images.ts`, `src/components/ui/photo.tsx` |
| Services slugs, packages ids | `src/content/services.ts` |
| Buttons: `ButtonLink` (variants primary, accent, onAccent, outline; sizes md, lg), `TextLink` | `src/components/ui/button.tsx` |
| Brand arrow: `Arrow`, `ArrowSwap` | `src/components/ui/arrow.tsx` |
| `Section`, `SectionHeading` (optional helpers) | `src/components/ui/section.tsx` |
| Line-mask headline reveal on scroll: `<SplitReveal as="h2" className="type-h2">` | `src/components/motion/split-reveal.tsx` |
| GSAP with plugins registered: `import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap"` | `src/lib/gsap.ts` |
| Lenis smooth scroll (already mounted), `getLenis()` | `src/components/motion/smooth-scroll.tsx` |
| Lead form (free audit): `<LeadForm copy={dict.form} locale source privacyHref whatsappHref whatsappLabel tone="paper" or "band" context? />` | `src/components/forms/lead-form.tsx` |
| Page metadata helper: `pageMetadata({ locale, path, title, description })` | `src/lib/metadata.ts` |
| JSON-LD: `<JsonLd data={...} />` | `src/components/ui/json-ld.tsx` |

### Type scale (utilities in globals.css)
`type-display` (hero, up to 148px), `type-h1` (page titles), `type-h2` (section headlines),
`type-h3`, `type-statement` (paragraph-sized statements, Locomotive-style), `type-condensed`
(tall narrow list type, wdth 75), `type-lead` (intro paragraphs), `type-small`, `type-label`
(rare uppercase label), `type-num` (tabular numerals). Mix widths of the same family for
contrast (expanded headlines vs condensed lists); never mix in another typeface. Body text max
65ch. Use `text-wrap: balance` on headlines (already in utilities), `pretty` on paragraphs.

### Layout
- Container: `page-x` (max 1600px, margins 20 / 32 / 48px). 12-column grid:
  `grid grid-cols-12 gap-x-4 md:gap-x-6`. Compose asymmetrically (e.g. 5 + 6 with a gap
  column, 7 + 4, offset starts). Collapse to one column below `md` explicitly.
- Inset frames (`frame` utility): full-width blocks inset by `--frame-gap` with
  `--radius-frame`. Used for: hero (orange), services (ink band), final CTA (orange), footer
  (ink). Not for other sections.
- Rhythm: `section-y` (96 / 160px) for big sections, `section-y-sm` (64 / 104px) for
  supporting ones. Vary on purpose; never the same padding everywhere.
- Radius rule: frames `rounded-[var(--radius-frame)]`, photos and panels
  `rounded-[var(--radius-card)]`, inputs `--radius-field`, buttons and chips `rounded-full`.
- Photos: always through `<Photo>` with a correct `sizes`; set aspect via wrapper classes
  (`aspect-[4/5]`, `aspect-[4/3]`). No captions or labels overlaid on photos.

### Color strategy: committed
Paper (`bg`) carries most of the page. Signal orange floods whole frames (hero, one process
panel, final CTA), it is not sprinkled on small details. Orange text on paper uses
`text-accent-ink` (AA). Ink band for the services panel and footer. Text on orange is
`text-on-accent`.

## 4. Motion system

- **Purpose test:** every animation must communicate hierarchy, sequence, feedback or state.
- **Libraries:** GSAP + ScrollTrigger + SplitText for scroll-linked scenes (pins, scrubs, line
  reveals). Motion (`motion/react`) for UI state (menus, quiz steps, form, hover physics with
  `useMotionValue`/`useSpring`). CSS for hovers, the marquee and simple reveals (`.reveal`).
  Never GSAP and Motion in the same component.
- **Easing:** expo/quart out only (`expo.out`, `cubic-bezier(0.16,1,0.3,1)`). No bounce or
  elastic. Durations: UI 250-450ms, reveals 0.9-1.3s, line stagger 0.06-0.1s.
- **GSAP pattern:** client leaf component, `useGSAP(() => { const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => { ... }); return () => mm.revert(); }, { scope: ref })`.
  Pins use `start: "top top"`. Desktop-only scenes use
  `mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", ...)`.
  Animate only transform, opacity, clip-path (and font-variation where specified).
- **Banned:** `window.addEventListener("scroll")`, scroll position in React state, rAF loops
  that set React state, custom cursors, intro loaders, scroll-jacking that changes scroll speed.
- **Reduced motion:** final static state, everything readable. Mobile: no pins that trap the
  thumb; prefer simple reveals; hero has no JS-dependent entrance.
- **Server-render first:** content must be visible and readable without JavaScript. JS adds
  motion, never content.

## 5. Component contract and file ownership

Every homepage section is a named export taking `{ locale, dict }` (`Locale`, `Dictionary`)
and is a **Server Component** that renders semantic HTML; interactive or animated parts are
small client leaves next to it (e.g. `hero.tsx` + `hero-motion.tsx`). Component-specific CSS
goes in a CSS Module next to the component (`hero.module.css`); do not edit `globals.css`.
Do not edit files you do not own. If a shared foundation file needs a change, write it in your
final report instead.

## 6. Homepage, section by section

Order is fixed in `src/app/[lang]/page.tsx`.

1. **Hero** (`components/home/hero.tsx`). An orange inset frame filling the first viewport
   (`min-h-[calc(100dvh-var(--header-h)-var(--frame-gap))]`). Top: the h1 at poster scale
   (bigger than `type-display` is fine, about `clamp(3.4rem, 0.6rem + 10vw, 11.5rem)`, wdth
   115-120, weight 800, leading 0.86, tracking -0.05em), set as two lines:
   `dict.home.hero.titleLead` / [inline photo chip] `titleTail`. The chip is a rounded-full
   photo pill about 0.8em tall and 1.6em wide (`Photo name="hero"`, eager). Bottom row: sub
   (`type-lead`, max 34ch) with the primary CTA (`ButtonLink variant="onAccent" size="lg"`
   to contact) and a WhatsApp text link; right side, the reassurance line, small. Entrance is
   pure CSS keyframes (lines rise from masks, chip opens, bottom row fades up) so it never waits
   for hydration. Signature interaction (desktop, fine pointer, motion allowed): the headline's
   weight/width breathes toward the pointer (font-variation on per-word spans, eased with
   springs, no layout jumps: keep each line `nowrap` on desktop and leave slack), and on scroll
   the frame recedes slightly (scale about 0.97, radius grows) as the page moves on.
2. **Channels** (`channels.tsx`). Paper. Label `dict.home.channels.label` small on the left,
   then the only marquee of the site: monochrome brand marks (simple-icons: Instagram,
   Facebook, TikTok, Google Ads, YouTube, Meta, WhatsApp, Messenger, Google Maps, Google
   Analytics, Threads) at about 28px, `text-ink/70`, edges faded with a mask. Duplicates
   `aria-hidden`; an sr-only list names the channels. Pauses on hover.
3. **Manifesto** (`manifesto.tsx`). Headline `dict.home.problem.title` (`type-h2`, SplitReveal).
   Then `dict.home.manifesto.lines` at statement scale, one per row with hairlines:
   `<s>from</s>` + brand arrow + `to`. Scroll-scrubbed per row (GSAP): an orange strike bar
   draws across "from" while it dims to about 35%, the arrow slides in, "to" wipes in
   (clip-path from the left) in `text-ink`. Reduced motion: final state.
4. **Services showcase** (`services-showcase.tsx`). Ink inset frame (`frame bg-band
   text-on-band`, `section-y`). Headline + sub. Desktop: left column sticky list of the 5
   service names (big, condensed or default width, about clamp(2.5rem, 4.6vw, 5.25rem)), the
   active one at full opacity with the arrow, others about 25%; right column five panels (each
   about 85vh) with a 4:5 photo, `short`, the first three deliverables as a hairline list, and a
   link to the service page. Active state follows the panel in view. Mobile: stacked
   name, photo, text, link.
5. **Market** (`market.tsx`). Paper. Headline + sub. Desktop: a pinned sequence (about 220%
   scroll) showing one statistic at a time at enormous size (fit to the container width,
   wdth 125, weight 800, `type-num`), its label as a statement line, and the source as a small
   link. Numbers roll/count up when they appear (parse the numeric part, keep the suffix and
   the locale's decimal comma). A thin progress line, no "1/3" labels. Mobile and reduced
   motion: the three stacked. Footnote `note`. Must not look like a SaaS stats row.
6. **Process** (`process.tsx`). Headline. Three sticky stacking panels (canonical sticky stack:
   pin at top, previous panel scales to about 0.94 and dims as the next arrives). Surfaces:
   `bg-surface-2`, `bg-accent text-on-accent`, `bg-band text-on-band`. Each panel: step title
   at `type-h1`, body `type-lead`, one photo (serviceAds, serviceContent, about). No numbers or
   "Step" labels. Mobile: simple stack.
7. **Industries** (`industries.tsx`). Paper. Headline + sub. Six rows with hairlines: name in
   `type-condensed` (sized so the longest fits), body on the right (`col-span-4`, muted). Desktop
   hover: row shifts right, name turns `text-accent-ink`, and a 4:5 photo follows the cursor
   with spring lag (Motion `useSpring`), crossfading between industries. Hover visuals are
   decorative (`aria-hidden`). Mobile: a small photo inline in each row.
8. **Report** (`report.tsx`). Split: left `type-h2` title + body; right the sample report as a
   real component styled like a printed one-pager (`bg-surface`, `shadow-soft`, card radius):
   header (business, month), the visible sample label, 2 x 2 KPI blocks (label, big tabular
   value, delta with a small up arrow in `text-success`), hairline, "What we changed" list,
   "Next month" line. It sits rotated about -3deg and straightens while scrolling into view;
   values count up once.
9. **Check teaser** (`check-teaser.tsx`). Paper or `bg-surface-2`. Left: title + body. Right:
   the first quiz question (`dict.check.questions[0].q`) at `type-h3` with three big pill
   answers (yes / no / unsure) that are links to `/{locale}/health-check?q1=yes|no|unsure`,
   plus a `TextLink` with `dict.cta.check`. Works without JS.
10. **Packages** (`components/sections/packages-section.tsx` using `packages-table.tsx`).
    Headline `dict.home.packages`. Three columns separated by vertical hairlines (not cards).
    Each: name (`type-h3`, large), `for`, price (from `site.prices`, else
    `priceOnRequest`), features as a hairline list, a CTA. The recommended column (`growth`)
    gets a 4px orange top rule, the `recommended` label and `bg-surface-2`. Ad budget note below.
    Mobile: stacked. `PackagesTable` is reused on the packages page.
11. **FAQ** (`components/sections/faq.tsx`, props `{ locale, dict, items?, title? }`). Grid:
    sticky title left (`col-span-4`), right a list of `<details class="faq">` with hairlines;
    summary = question (`type-h3`) + a plus drawn with two spans that rotates to a cross; answer
    `type-lead text-muted`, max 60ch.
12. **Final CTA** (`components/sections/final-cta.tsx`). Orange inset frame bookending the hero.
    Left: huge title `dict.home.final.title`, sub, and direct links (WhatsApp, Viber, email)
    as large text rows with the arrow. Right: a paper panel (`bg-bg`, card radius, padding)
    with `<LeadForm tone="paper" source="home" />`.

The footer (with the full-width wordmark) and the header are done.

## 7. Inner pages

- **Page intro** (`components/sections/page-intro.tsx`): title `type-h1` with SplitReveal,
  sub `type-lead`, optional photo; consistent top spacing below the header.
- **Services index** `/services`: intro, then the five services as a 2-column asymmetric
  composition of large photos (alternate 4:5 and 4:3, offset vertically) with name + short
  below each and the whole tile linking to the detail page. Hover: photo scales 1.04 inside
  its mask, arrow swaps. Then FinalCta.
- **Service detail** `/services/[slug]`: hero split (name `type-h1` + intro left, 4:5 photo
  right), "What is included" as a two-column numbered editorial list (tabular `01` markers),
  "A good fit if" and "What you get" as two large statements on an ink band, the other four
  services as a horizontal rail of photos, FAQ (first 4), FinalCta. `generateStaticParams`
  for all slugs, metadata per service.
- **Packages** `/packages`: intro, PackagesTable, ad budget statement, custom project block with
  `dict.cta.quote` to contact, FAQ (items 0-4), FinalCta.
- **About** `/about`: intro with the about photo, principles as a 2 x 2 editorial composition
  with hairlines (big title + body), market section (city photo + statement), FinalCta.
- **Contact** `/contact`: left title + sub + "What happens next" (ordered, big tabular numerals
  allowed) + direct contacts (WhatsApp, Viber, email, phone) as large hairline rows + hours +
  location; right a paper panel with `<LeadForm source="contact" />`.
- **Health check** `/health-check`: server-rendered intro (title, sub, three meta facts), then a
  client quiz: one question per screen at `type-h2`, three large answers (keyboard 1/2/3),
  back, a thin progress line, Motion transitions; then the three qualifying questions as chip
  radio groups; result: score 0-100 (each yes = 10) counting up at display size, band title
  and body, area scores as plain numbers, top fixes (from unanswered/no items, max 5),
  `<LeadForm source="check" context={JSON of answers}>`, WhatsApp link with
  `whatsappText` (score filled in), retake. Accepts `?q1=` to start from question 2.
  Answers may persist in sessionStorage (wrapped in try/catch).
- **Privacy**: intro + prose sections, max 70ch, `{email}` filled with `format()`.
- **404** (`app/[lang]/not-found.tsx`): poster-scale title, body, ButtonLink home.

## 8. Definition of done (per component)

- `npx tsc --noEmit` shows no errors in your files; `npx eslint <your files>` is clean.
- Do not run `next dev` or `next build` (the lead runs integration and browser QA).
- Both locales render (Albanian strings are often 20-30% longer: test the longest).
- Works at 360px, 768px, 1280px and 1600px widths by construction (explicit mobile layouts).
- Reduced motion leaves a complete, readable page.
- No hardcoded copy, no hex colors, no icons, no em dashes.
