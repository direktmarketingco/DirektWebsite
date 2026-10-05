# Direkt Marketing: craft research (professional vs AI-looking websites)

Compiled 2026-10-05 for the Direkt Marketing site (Next.js 16, React 19, Tailwind 4, Motion, GSAP, Lenis; Mona Sans; signal orange on warm paper; EN + SQ).
This file sits next to `research_web.md` (agency sites, local market) and `research_youtube.md` (conversion advice). Nothing here repeats those files except where a point needs it.

Nothing here is a fact about Direkt. Everything about Direkt is a recommendation.

## How this was gathered (read first)

- **Studio sites** were read in two ways, without the shared browser:
  1. The raw HTML and every linked stylesheet were downloaded with curl/Python and parsed. Font names, type tokens, grid columns, gutters, tracking, line-heights, easings, aspect ratios and colours below come straight from the CSS. Marked **[V]** (verified in source).
  2. Some pages were also summarised with a page fetch. Marked **[S]** (summary; usually right, sometimes wrong).
- **Mona Sans** facts were checked by downloading the actual font files (Google Fonts subset and GitHub release) and reading them with fontTools. Marked **[V]**.
- **Claims by others** (articles, threads, videos) are attributed. Anything I could not confirm is marked **[U]** (unverified).
- **My inferences** are marked **(inference)**.
- vidIQ: 1 search + 2 transcripts = 15 credits.
- koto.studio blocked the page-fetch tool; its HTML was read with curl instead. design.studio now only shows a redirect page ("DesignStudio is now Further"), so Further was read instead.
- No copyrighted text is reproduced beyond very short labels; copy is paraphrased.

---

## PART 0: The short version

1. The "AI look" is a **cluster**, not one element: indigo/purple gradient, Inter, centred hero with a pill badge above the H1 and two buttons, three equal icon cards, coloured left borders on cards, emoji as icons, glows, stat-banner rows, fake dashboards and weightless copy. Any one of these alone is survivable; three together read as generated.
2. There is now a **second-wave AI default** that is dangerously close to Direkt's brief: warm cream paper + terracotta/vermilion accent + serif-italic accent word + mono all-caps labels + "01/02/03" numbering + broadsheet hairlines. Direkt must deliberately steer away from it (Part 1.3).
3. Craft studios share a few habits that AI output rarely has: a real grid with **tight gutters (8–20 px) and wide outer margins**, **display type with strong negative tracking (-0.02 to -0.05em) and leading near 0.9–1.0**, **non-uniform section spacing** (Locomotive's scale runs 14 → 250 px), **text lists instead of icon cards**, **real work imagery in mixed aspect ratios**, and small typographic metadata (years, counts in parentheses, © ranges, dates).
4. Services are shown as **named programs or indexes** (Collins "Programs (11)", Pentagram's text filters, Area 17's industry list), not 3–6 feature cards.
5. **Mona Sans:** the Google Fonts build only has `wdth` 75–125 and `wght` 200–900 and a reduced feature set. The GitHub build adds `opsz`, `case`, `ss01–ss10`, `sups`, etc. **Neither build has the diagonal arrows ↗ ↘**, so Direkt's up-right arrow must be an SVG, not a glyph.
6. Width is Mona Sans's superpower: give each width a **role** (labels condensed, body normal, display one chosen width) and use width, not only size, to fit display lines (Part 3).
7. Convert and be crafted at once: asymmetric, left-aligned hero with an outcome headline, one orange primary CTA, honest proof. Motion must pass the "pause test" (the page still explains the offer with animation stopped).

---

## PART 1: The "AI look" in 2025–2026

### 1.1 Why generated sites converge

- **Distributional convergence.** Anthropic's own frontend guidance says that, unprompted, models sample the "high-probability centre" of web training data. That centre is Inter, purple gradients on white, and predictable layouts. Its fixes: pick one distinctive font and use it decisively; use weight extremes (100/200 vs 800/900, not 400 vs 600) and size jumps of 3× or more; use a dominant colour with a sharp accent; spend motion on one well-orchestrated moment. It explicitly lists Inter, Roboto, Open Sans, Lato and system fonts as fonts to avoid.
  Source: Anthropic, "Improving frontend design through Skills", 12 Nov 2025, https://claude.com/blog/improving-frontend-design-through-skills
- **The Tailwind indigo loop.** In August 2025, Tailwind's creator Adam Wathan joked an apology for making Tailwind UI buttons `bg-indigo-500` years earlier. The neutral placeholder spread through tutorials and templates, models learned it as the norm, and AI output fed the next training round.
  Sources: Alan West, DEV, 25 Mar 2026, https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p ; Flux Academy video (below). The original tweet was not opened [U for exact wording and date].
- **NN/g.** Without detailed visual specs, AI prototyping tools produce a similar generic look (sans-serif, minimal styling), largely because they default to shadcn and Tailwind.
  Source: Huei-Hsin Wang & Megan Brown, "AI Prototyping in Real Design Contexts", NN/g, 24 Oct 2025 (reviewed Aug 2026), https://www.nngroup.com/articles/ai-prototyping/
- **Flux Academy (designer Julian, building on the web since 2015):** AI averages rather than chooses. The worst tell is that everything is clean, safe and forgettable: nothing is wrong, and nothing is memorable. Generic is fine for internal tools, but it kills a homepage, because visitors judge in about 3 seconds whether you are like everyone else.
  Source: "Why All AI Generated Designs Look The Same", Flux Academy, 1 Apr 2026, https://www.youtube.com/watch?v=DLzzhG1ORm8 (transcript read; paraphrased).
- **Hacker News sentiment.** A 2026 thread ("Are we in the era of AI slop landing pages?") complains about identical card layouts and colour schemes, and about false credibility lines such as "Trusted by 10,000+ professionals". Commenters note that pre-AI templates were also homogeneous (small thread: about 8 comments).
  Source: https://news.ycombinator.com/item?id=49024805

### 1.2 First-wave tells (catalogue with sources)

| # | Tell | What it looks like | Named by |
|---|---|---|---|
| 1 | Indigo/purple gradient | Indigo-500 to violet; buttons, hero backgrounds, section washes | Anthropic; DEV/Alan West; 925 Studios ("the single loudest AI tell in 2026"); Developers Digest; Reddit dataset (#2 tell); Flux; DesignCode |
| 2 | Gradient text | `bg-clip-text text-transparent` on the H1 keyword | Alan West; Impeccable detector; Reddit-dataset catalogue |
| 3 | Inter / system font | One default sans everywhere, medium weights | Anthropic; NN/g; Developers Digest; 925 Studios; Flux ("nine times out of ten") |
| 4 | Repeated "tasteful free fonts" | Space Grotesk, Geist, Instrument Serif, Fraunces showing up on every second site | Developers Digest; avoid-ai-design |
| 5 | Centred hero formula | Centred H1 + centred sub + filled button + ghost button + faint gradient or dot grid + tilted screenshot in a browser frame | Laith Aljunaidy, 29 May 2026, https://uxskill.laithjunaidy.com/blog/ai-landing-page-hero-generic.html ; Developers Digest |
| 6 | Badge/pill above the H1 | Small rounded "New / Announcing / ✨" pill over the headline | Developers Digest (#10); DesignCode ("random status pills") |
| 7 | Oversized all-caps eyebrows | Tracked caps label over every section, too big, crowding the layout | DesignCode; Developers Digest (#16) |
| 8 | Three equal icon cards | Row of three rounded cards, thin-line icon in a rounded square, title, two lines | 925 Studios; Alan West; NN/g ("flat and interchangeable"); avoid-ai-design |
| 9 | Coloured side stripe on cards | Left or top border in the accent colour | Developers Digest ("most reliable AI tell"); Flux; Impeccable ("side-tab border") |
| 10 | Everything in cards / cards in cards | Each section boxed with `rounded-2xl shadow-sm`; boxes inside boxes | Impeccable ("cards in cards"); Reddit catalogue ("stock trio" `rounded-lg border bg-card shadow-sm`) |
| 11 | Emoji as icons | 🚀 ✨ 🔥 ✅ in features, nav, lists | Flux ("ten emojis in each section"); Developers Digest; Reddit catalogue |
| 12 | Glows and "random lights" | Coloured box-shadows, blurred light blobs behind sections | DesignCode ("the one I hate the most"); Developers Digest; Reddit catalogue |
| 13 | Glassmorphism | `backdrop-blur` panels everywhere | avoid-ai-design; Reddit dataset (low-ranked) |
| 14 | Stat-banner rows / hero metrics | Row of four big numbers with no context; often invented | Developers Digest (#14); Impeccable ("hero metric layout"); HN thread |
| 15 | Fake product UI | Fake dashboard screenshots, fake OS notifications, fake window dots, laptop mockups with illegible UI | uxskill article ("do not fake a dashboard you do not have"); avoid-ai-design ("fake window dots") |
| 16 | Fake logo walls and social proof | "Trusted by 10,000+", unverifiable logos, generic testimonials | HN thread; ThrillX (logo walls are wallpaper; see research_youtube.md T2) |
| 17 | Numbered features | "01 / 02 / 03" on things that have no order | Developers Digest (#13); avoid-ai-design |
| 18 | Permanent dark mode with low contrast | Grey-on-black body text below WCAG AA | Developers Digest (#5, #6) |
| 19 | Uniform rhythm | Same padding on every section, same radius, same shadow; nothing dense, nothing open | (inference from the cluster above; Refactoring UI's spacing advice, Part 4.4) |
| 20 | Boilerplate motion | Fade-up on every block, bounce easing, `transition: all` | Reddit catalogue ("Framer Motion boilerplate"); Impeccable (bounce easing, layout-property transitions); Vercel guidelines (never `transition: all`) |
| 21 | Weightless copy | "Build faster. Ship smarter.", "Elevate your workflow", generic CTAs | 925 Studios (Yusuf, 5 Oct 2026); avoid-ai-design; Impeccable ("vague headline", "generic CTA") |
| 22 | Lazy selected states | Nav "active" shown by an uneven border; uneven padding in chips | DesignCode (Meng To) |
| 23 | Generic illustration/stock instead of real imagery | Abstract illustration or Unsplash where a photo of the real thing belongs | DesignCode ("this should have been a photo"); NN/g photos study (Part 2.13) |
| 24 | Default Lucide icons + shadcn grey palette | The out-of-the-box icon set and neutrals | Tomilola on X, https://x.com/tomilola_ng/status/2080615247686017170 ; DesignCode |

Sources for the table:
- Developers Digest, "AI Design Slop: 16 Patterns…", research by Adrian Krebs, 22 Apr 2026 (updated 28 Sep 2026), https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
- 925 Studios, "AI Slop Fonts and Gradients", https://www.925studios.co/blog/ai-slop-design-tells
- DesignCode (Meng To), "How to Avoid AI Slop in Vibe-Coded Landing Pages", 4 Jun 2026, https://www.youtube.com/watch?v=M4DNgmI7MIM (transcript read; paraphrased)
- Impeccable (Paul Bakaus), https://impeccable.style/
- avoid-ai-design, https://github.com/funboy322/avoid-ai-design
- Reddit-mined dataset: 3,214,533 posts across 47 AI/SaaS subreddits (2020–2026); 46,971 on-topic posts; 3,033 comments from 125 threads. "They all look the same" and "screams AI / slop" each appear in about 13% of on-topic posts. shadcn/Tailwind defaults rank #1 and "AI purple" #2; bento grids, glassmorphism and aurora gradients rank near the bottom. https://github.com/JCarterJohnson/vibecoded-design-tells
  - Caveat from the authors: this measures vocal online opinion via keyword matching.
  - Their catalogue lists mesh/blob backgrounds, bento grids and dark mode itself as "cleared (not tells)". The critics disagree on these three, so treat them as **contested**.

### 1.3 The second-wave "tasteful" AI default (important for Direkt)

When people prompt models to "avoid purple", output converges on a new default:
- warm cream background (values cited: `#faf8f5`, `#f5f1e8`, `#f3eee3`, `stone-50`, `amber-50`);
- a serif display (Instrument Serif, Fraunces, Playfair…) with **one italic accent word** in the headline;
- a terracotta/clay accent (one source cites about `#D97757`) or sage/forest green;
- mono or tracked all-caps "template chrome" labels;
- numbered 01/02/03 features;
- "broadsheet hairlines" and a near-black + acid-green or vermilion single-signal palette.

Sources: avoid-ai-design (second-wave list), https://github.com/funboy322/avoid-ai-design ; Reddit-dataset catalogue ("tasteful default"); Impeccable ("AI beige", "italic serif display"); Developers Digest #3 ("serif italic accent word"). The specific "#D97757 / Claude interface colour" attribution comes from a search summary [U].

**Why this matters for Direkt (inference):**
- Direkt's brief is warm paper + one signal orange + an editorial look. That sits one step from the second-wave default.
- What saves it is the specifics:
  - a **grotesk with a width axis** (no serif-italic accent word);
  - a **high-chroma signal orange** (oklch 0.68 0.212 38), not a muted terracotta;
  - **paper only lightly warm** (closer to `#F6F4F0` than to the cream values above);
  - **labels in Mona Sans condensed or Mona Sans Mono**, used sparingly, not mono caps on every element;
  - **no 01/02/03** except for the real process steps;
  - **hairlines with a job** (an index, a table), not decoration.
- Craft studios do use similar palettes successfully, so the palette is not the problem. Collins uses off-white `#f8f8f7`, a warm off-black `#140700` and orange `#ff7600` [V]. Instrument uses `#070708` with an orange-red `#d7330f` [V]. Basic/Dept uses warm black `#252422` [V]. The difference is the execution in Parts 2–4.

### 1.4 What the critics agree the real problem is

- **Weak hierarchy dressed as polish.** Sam Crawford (research_youtube.md T9) says AI drafts look finished while five messages compete and the proof and CTA are buried. Flux says the result is safe and forgettable.
- **No decisions.** 925 Studios describes Inter as what you get when "nobody made a typography decision". The uxskill article calls decorative backdrops things that "fill space without a decision".
- **Fake substance.** Invented metrics, fake dashboards and logo walls (HN; uxskill).
- **Fix direction (consensus):** brand constraints written down (a design-system file), visual references, iteration, and a human who rejects the default. Sources: Flux, DesignCode, Anthropic, Developers Digest ("encode choices somewhere durable").

---

## PART 2: What craft-led studios actually do (10 studios + 2 brief)

Each entry has a source line, then grid, type, colour, sections, services, interaction and micro-typography details, footer, and the lesson.

### 2.1 Instrument (Portland): https://www.instrument.com/
**Source:** CSS and HTML [V]; page summary [S].
- **Fonts:** a variable "Instrument-Sans" (`InstrumentSansVF.woff2`) with `wght` and `wdth` set per text style through `font-variation-settings`, plus Instrument Serif, Instrument Serif Italic and Instrument Mono [V]. This is the closest studio analogue to a Mona Sans system.
- **Width as a role [V]:**
  - Overlines are set at `wdth` 80 (condensed), 12–14 px, weight 400, tracking +0.08 to +0.11em.
  - Body is set at `wdth` 97–100.
  - Captions are 9–11 px at weights 420–450 (fine-grained weights), tracking +0.05 to +0.11em.
- **Type scale [V]:**
  - Every size is a px value at a reference width (390 / 640 / 1024 / 1440 / 1920) converted to vw between breakpoints (for example `calc(var(--size)/1440*100vw)`).
  - Display-3 steps 64 → 104 → 128 → 184 → 240 px; display-2 64 → 168 px; display-1 35 → 78 px.
  - Display tracking -0.01 to -0.03em. Headline-4 (31–44 px) at -0.02 to -0.03em. Body-2 (16–21 px) at +0.015 to +0.025em.
  - Line-heights are multiples of an **8 px baseline** (`--baseline: 8`).
- **Grid [V]:** `repeat(12,1fr)` with `--grid-gap: 8px` (very tight); a 24-column variant exists.
- **Features [V]:** `"liga"` on, a stylistic set `ss12` toggled per style, and `"tnum","lnum"` on numeric styles.
- **Radius [V]:** 8 px for media, 999 px for pills.
- **Structure [S/V]:**
  - Reel poster video with a play button; recent work with text filter tabs (all / brand / marketing / product).
  - **Client roster as one running sentence** ("Select clients include: …") instead of a logo wall [V].
  - Services as one sentence plus a paragraph and a "See our offerings" link [V]; recognition as a text list; purpose; news.
- **Accessibility details [V]:** "Skip Navigation" link; a "pause story slideshow" button on the carousel.
- **Lesson:** a variable grotesk with a token per text style (size, weight, width, tracking, line-height on a baseline) is what makes a single family look designed. Logos become a sentence.

### 2.2 Pentagram: https://www.pentagram.com/
**Source:** CSS and HTML [V].
- **Fonts:** "Plain" (custom/licensed grotesk) with a NeueHaas fallback [V]. The foundry attribution (Optimo) is my inference [U].
- **Display type [V]:** display-1 runs 3.625 → 4.5625 → 5.75 → 8.1875 rem (58 → 131 px) at **weight 350–375** (light, not bold), tracking -0.02 to -0.04em, line-height 1.0–1.1.
- **Body and caption [V]:** body 1 rem at line-height 1.25; caption 0.8125 rem (13 px).
- **Features [V]:** `"case" on` on all text styles (case-sensitive punctuation), `smcp` in places, `diagonal-fractions`.
- **Wrapping [V]:** `text-wrap: pretty` and `balance` used.
- **Grid [V]:** 12 columns; inner gutter 12 px (16 px larger); outer gutter 12 / 16 / 24 / 32 px by breakpoint; container grids of 2–12 columns reuse the same gutter maths. Breakpoints 600 / 800 / 1040 / 1600 / 1800.
- **Colour [V]:** white, `#1a1a1a`, greys, one red `#e61428`.
- **Easing [V]:** custom `cubic-bezier(.59,.01,.28,1)` (26 uses).
- **Structure [V]:**
  - Nav: Work, About, News, Contact, Archive, Search.
  - **Filters are plain text lists**: 18 sectors (Arts & Culture … Transport) and 15 disciplines (Books … Verbal Identity).
  - Each project is title + one plain sentence describing the work.
  - Footer: "© 1972 – 2026 Pentagram".
- **Lesson:**
  - Light-weight display type with tight tracking reads more expensive than bold.
  - Text taxonomies replace icon grids.
  - Case-sensitive forms are a quiet signal of typographic care.

### 2.3 Locomotive (Montréal): https://locomotive.ca/en
**Source:** CSS and HTML [V]; page summary [S].
- **Fonts:** a custom "LocomotiveNew" plus Helvetica Now Display [V].
- **Grid [V]:** `--grid-columns: 12`, `--grid-gutter: 20px`; grid margin 1.333rem → 2.667rem (about 20 → 40 px if rem = 15 px [U]).
- **Body size grows with the viewport [V]:** `--font-size` 15 → 17 → 19 → 21 px. Display "huge" is 7.64vw. Line-height 1.2 dominant.
- **Spacing scale [V]:** micro 14, tiny 20, small 30, medium 40, large 80, big 150, huge 200, enormous 250 (desktop); mobile roughly halves the big values (80 / 100 / 140). Section spacing jumps, it does not repeat.
- **Easing [V]:** easeOutCubic `cubic-bezier(.215,.61,.355,1)` used 46 times, at 0.15–0.3 s. Breakpoints 700 / 1025.
- **Colour fields [V]:** the menu and sections switch whole backgrounds (`#312DFB` blue, `#DA382E` red, black/white).
- **Micro-typography [V]:**
  - "©2008-2026" in the hero.
  - Counts in headings: "Extras(13)".
  - Year-prefixed list items: "(2024) Locomotive in Jamaica".
- **Emoji [V]:** emoji appear in the hero and links as jokes and wayfinding (🔶 🔰 🔛). Craft studios do use emoji, as personality in a few places; they never replace icons in feature lists (inference).
- **Nav [V]:** Work, Agency, Careers, Store, Let's talk, plus a French toggle.
- **Lesson:**
  - A huge non-linear spacing scale and full-colour section fields create rhythm.
  - Body copy should get bigger on big screens.
  - Personality lives in small, specific details.

### 2.4 Koto (London, LA, NYC, Berlin, Sydney): https://koto.studio/
**Source:** HTML and CSS via curl [V] (page fetch was blocked).
- **Fonts:** "GT Kotoheim" in three cuts, sans, mono and condensed [V]. One family with mono and condensed siblings, which is exactly what Mona Sans + Mona Sans Mono offer.
- **Grid [V]:** Tailwind v4 grids of 6, 8, 9, 10, 12 and 16 columns.
- **Type scale [V]:** 12 / 16 / 24 / 32 / 44 / 64 px tokens; leading tokens 1.0 / 1.1 / 1.15 / 1.2 / 1.25; tracking tokens 0 / 0.01 / 0.02em, applied negatively on large text.
- **Colour and radius [V]:** near-blacks `#060606` / `#141414`, greys, one yellow `#ffe800`; radius 2–6 px.
- **Easing [V]:** `cubic-bezier(0,0,0,1)` and `(.15,0,.15,1)`, very strong ease-outs.
- **Structure [V]:**
  - Hero: "We're Koto / The Creative Company", one sentence of positioning that names the offices, and a "Play showreel" button.
  - Work: five projects, each with a **one-line title plus a metadata line "2026, Social Media" / "2025, Marketplaces"** and a paragraph.
  - News with dates like "Thu 19 Nov".
  - Footer "© 2015–26 Koto Studio".
- **Menu [V]:** each item has a sub-line (Work → "Explore case studies", About → "Meet the team", Contact → "Reach out").
- **Lesson:** metadata lines (year, sector) and dated entries make the site feel edited and alive, and they cost nothing.

### 2.5 Ragged Edge (London): https://www.raggededge.com/
**Source:** CSS and HTML [V].
- **Fonts [V]:** all headings in **ABC Diatype Expanded Bold** (an expanded grotesk); body, buttons and forms in **Grit** (a serif). A wide grotesk for display with a text face for reading is a direct model for Mona Sans display at wdth 112.5–125.
- **Display sizes [V]:** h1 48 px, h3/h4 up to 88 / 60 px, with tracking only -0.01em (expanded faces need less negative tracking). Line-height 1.2.
- **Fluid sizing [V]:** `calc(16px + 14 * ((100vw - 420px) / 860))`.
- **Grid [V]:** 12 columns (Tailwind), gaps 0.75rem (12 px).
- **Buttons [V]:** pill `border-radius: 54px`, serif 20 px label, padding 18 × 24 px, a translucent mint fill with `backdrop-filter: blur(40px)`. Transitions list only colour properties, 0.3 s, `cubic-bezier(.4,0,.2,1)`.
- **Colour [V]:** ink `#181f1f`, mint `#96ebeb`, pale `#ebf7f3`.
- **Aspect ratios [V]:** art-directed per breakpoint (`--ratio-mobile: 16/20`, `--ratio-desktop: 16/9`).
- **Structure [V]:**
  - Hero "Never be the same again" plus one sentence.
  - Nine "Partnerships". Each follows a **fixed sentence pattern**: [Client] committed to [belief]. With a rebrand that [what changed]. **[One big metric]** + [caption]. Examples: Wise "58% share price increase in the 12 months after launch"; Tilt "70% higher click-through rates on Meta".
  - "Happenings"; newsletter ("From the edge to your inbox").
  - Footer: B Corp, Planet, contact. "Skip to main content" link.
  - Own vocabulary: Partnerships, Approach, Happenings, Join.
- **Lesson:**
  - A rigid, repeatable case formula with one metric is the template Direkt should adopt once it has real results.
  - Expanded display type with a calm text face is a proven pairing.

### 2.6 Collins (NYC / SF / London): https://www.wearecollins.com/
**Source:** CSS and HTML [V]; page summary [S].
- **Fonts [V]:** Graphik + Portrait Text.
- **Colour [V]:** off-white `#f8f8f7`, warm off-black `#140700`, mid tones `#d0d0c8` / `#5e5855`, and an orange `#ff7600` ("brian-orange" in their tokens). Warm neutrals + orange done without looking generated.
- **Type tokens [V]:** xl 3 → 3.625 → 4.5 rem at -0.02em; primary 1.81 → 2.25 rem at -0.02em; meta 0.75 rem at -0.04 rem; CTA 0.875 rem.
- **Wrapping and alignment [V]:** `text-wrap: balance` on all h1–h4 and on intro paragraphs (max-width 500 px); `pretty` elsewhere. Paragraphs use `margin-block: -0.175em` to trim the text box so type aligns optically to edges.
- **Grid [V]:** column counts 4 / 8 / 10; 1 rem gutter.
- **Signature CTA [V]:**
  - The footer button reads "Work with us". On hover or focus it morphs, by animating `grid-template-columns` between `1px .6fr 1px` and `1px 1fr 1px`, to show the email address.
  - Clicking copies it and confirms "Email copied".
  - `:focus-visible` gets the **same** treatment as hover: `scale(1.04)` and an arrow-expand animation (0.8 s ease-out-cubic).
- **Easing [V]:** a full named easing library in tokens (ease-out-cubic, ease-out-expo, …); 0.45–0.8 s colour and transform transitions.
- **Structure [V]:**
  - H1 "Rewrite your worth."
  - An awards line ("8x Agency of the Year", each with publication and year).
  - **"Programs"**: "Eleven ways we help brands…", then four named programs, each with a **one-line promise** (Brand Refresh, Reposition, Expansion, Turnaround), and "All Programs (11)".
  - Case studies as a gallery of client names with images; Arts & Culture.
  - Footer: Team / Careers / Press, newsletter, socials.
- **Lesson:**
  - Services become **named, productized programs with a promise line and a count**.
  - The CTA can carry a delightful, useful micro-interaction (reveal and copy the contact).

### 2.7 Basic/Dept (San Diego and others): https://www.basicagency.com/
**Source:** CSS and HTML [V].
- **Fonts [V]:** "SctoGroteskA" (the foundry, Schick Toikka, is my inference [U]).
- **Grid [V]:** 12 columns desktop / 6 mobile; gutter 2 rem desktop / 1.6 rem mobile; **page padding 8 rem desktop / 5.4vw mobile**. The root size switches between 62.5% and 0.5vw, so rem itself is fluid at some breakpoints.
- **Type tokens [V]:**
  - h1 6.25vw desktop (4 rem mobile), tracking **-0.05em**, line-height **0.9**.
  - h2 -0.05em at 1.1; h3 -0.035em; h4–h6 -0.02em; large body -0.04em; body -0.01em at line-height 1.4.
  - Body 1.8 rem desktop / 1.4 rem mobile.
- **Colour [V]:** warm black `#252422`, `#f4f4f4`, pink `#f9cdcd`; button states defined per variant (base / hover / active / disabled).
- **Micro-typography [V]:**
  - "(5) Internal Works", "©2022", "BASIC/DEPT® 2010-∞", "00/05●" slide counters, "4.16.25" dates, "w/" in a tagline, "Watch Reel".
  - Awards as text ("Agency of the Year").
- **Structure [V]:**
  - Reel, then a one-sentence positioning, then "See The Work".
  - Three featured clients, each with a one-line description.
  - "Featured Engagements": five clients, each a paragraph that describes the actual engagement.
  - Press, then the internal initiatives drawer (podcast, playlist, community).
- **Lesson:** very tight display tracking (-0.05em) at 0.9 leading, plus an ownable system of symbols (®, ©, parentheses counts, slash dates), gives a strong typographic voice.

### 2.8 AREA 17 (Paris / NYC): https://area17.com/
**Source:** CSS and HTML [V].
- **Fonts [V]:** Suisse Int'l + Suisse Works.
- **Layout details [V]:**
  - `text-wrap: balance` / `pretty`.
  - Mixed media ratios: 6/5, 16/9, 1/1, 9/16, 4/5, 3/4.
  - Breakpoints 600 / 900 / 1200 / 2000; standard ease `cubic-bezier(.4,0,.2,1)`.
- **Structure [V]:**
  - H1: a long, plain positioning sentence; a rotating list of client names (with **Pause** buttons on the moving elements); "View all clients".
  - Second statement ("consultants and craftspeople") with two text links.
  - **"Industries we serve" as 12 plain text links**, no icons.
  - "Latest updates" list with type labels (Clients / Ideas) and link affordances "Read the case study →" vs external "↗".
- **Footer [V]:**
  - A full sentence CTA, then "Get in touch".
  - The contact modal asks for a **subject (New business / Press inquiries / Everything else)** and the HQ region.
  - Newsletter, "Version française", "Skip to main content".
- **Lesson:**
  - Lists over icons.
  - Arrows that mean something (→ internal, ↗ external).
  - Pause controls on motion.
  - A contact form that routes intent.

### 2.9 Order (New York): https://order.design/
**Source:** HTML and CSS [V].
- **Fonts [V]:** Order runs its own foundry (nav item "OTF"; inference: Order Type Foundry [U]). The site loads more than ten of its own faces (Haltung, Plebeian, Sita, Pastiche Grotesque…).
- **Structure [V]:**
  - The homepage **is an index**: project name, then discipline tags (Identity / Guidelines / Website / Motion…).
  - Dated news entries ("13 May, 2026") are interleaved.
  - Nav: Work, Contact, Index, OTF, Change.
- **Lesson:** an index with tags is a legitimate, very fast homepage form. It is the purest anti-card layout.

### 2.10 Rise at Seven (Sheffield / London / NYC): https://riseatseven.com/
**Source:** CSS and HTML [V]; see also research_web.md 1.11.
- **Fonts [V]:** "Saans".
- **Type tokens [V]:** display tokens up to **13.75 rem (220 px)**; display line-height **0.9**; `--tracking-tight: -0.035em`, tightish -0.025em, wide +0.025em, wider +0.05em.
- **Grid [V]:** 12 and **20** columns; Tailwind v4 with oklch colours.
- **Radius [V]:** 0.75–2 rem (rounder than other studios: their brand is friendlier).
- **Navigation [V]:**
  - A mega-menu of **text** services (8) and industries/markets.
  - Every nav label is duplicated in the DOM ("Get in touch Get in touch"), which is the markup behind a **text-roll hover**.
  - A marquee announcement bar ("The Category Leaderboard – Live Now").
- **Lesson:**
  - Huge display at 0.9 leading.
  - A rolling-label hover.
  - Note: a craft studio can be built on Tailwind. The tool is not the tell; the defaults are.

### 2.11 Further (formerly DesignStudio, London): https://www.further.group/
**Source:** page summary [S]; rebrand announced September 2025 (https://www.further.group/news/designstudio-is-now-further).
- The design.studio splash says design will be commoditised but creativity will endure [V].
- **Hero:** two stacked belief statements and a "View work" button [S].
- **Projects:** each project shows three images plus labels (service, industry, scope) [S].
- **Footer:** three offices with addresses and maps, plus company registration details [S].
- **Lesson:** registration details and offices in the footer are a trust signal used even at the top end.

### 2.12 darkroom.engineering: https://darkroom.engineering/
**Source:** page summary [S].
- A development studio. Its page lists its open-source projects: Satus, **Lenis** (the smooth-scroll library in Direkt's stack), Hamo, Tempus.
- That it is the former Studio Freight is widely reported but was **not confirmed on the page** [U].
- **Hero:** one long plain sentence about turning ambitious products into work that ships. CTA "Start a project" [S].
- **Lesson:** the people who make Lenis present themselves with plain, specific sentences, not effects.

### 2.13 Cross-studio numbers (from source)

| Studio | Columns | Gutter | Outer margin | Max display | Display tracking | Display LH | Body | Labels |
|---|---|---|---|---|---|---|---|---|
| Instrument | 12 (24) | 8 px | vw-scaled | 240 px | -0.01 to -0.03em | baseline multiple | 16–21 px, +0.015–0.025em | wdth 80, 12–14 px, +0.08–0.11em |
| Pentagram | 12 | 12–16 px | 12–32 px | ~131 px, wt 350–375 | -0.02 to -0.04em | 1.0–1.1 | 16 px / 1.25 | 13 px, "case" on |
| Locomotive | 12 | 20 px | ~20–40 px [U] | 7.64vw | not set | 1.2 | 15→21 px | — |
| Koto | 6–16 | 8–48 px | — | 64 px token (larger custom) | -0.01 to -0.02em | 1.0–1.25 | 16 px | mono cut |
| Ragged Edge | 12 | 12 px | — | 88 px (expanded) | -0.01em | 1.2 | serif 16–30 px fluid | — |
| Collins | 4/8/10 | 16 px | — | 4.5 rem | -0.02em | — | 1.12 rem | meta 0.75 rem, -0.04 rem |
| Basic/Dept | 12 / 6 | 20 / 16 px | 80 px / 5.4vw | 6.25vw | -0.05em | 0.9 | 18 / 14 px, 1.4 | — |
| Rise at Seven | 12 / 20 | Tailwind steps | — | 220 px | -0.035em | 0.9 | 16 px | +0.025–0.05em |

Easings [V]: none of the studios rely on plain `ease`. They use custom ease-outs:
- Locomotive easeOutCubic `(.215,.61,.355,1)`
- Pentagram `(.59,.01,.28,1)`
- Koto `(0,0,0,1)` / `(.15,0,.15,1)`
- Collins ease-out-cubic / ease-out-expo
- Ragged Edge and AREA 17 standard `(.4,0,.2,1)`

Aspect ratios found [V]:
- 16/9, 1/1, 4/5, 3/4, 9/16, 3/2, 4/3, 5/7, 6/5, 7/3, 20/9
- Ragged Edge art-directs ratios per breakpoint.

### 2.14 Transferable decisions (synthesis)

**Grid**
- 12 columns on desktop with **tight gutters (8–20 px)** and **wider, fluid outer margins** (Basic 80 px; Pentagram up to 32 px; Locomotive about 40 px).
- 6 columns on tablet and 4 on mobile (Basic switches 12 → 6).
- Content rarely spans all 12. Studios use 5/7, 4/8 and offset starts.

**Type scale**
- Big jumps.
- Display sized in vw or clamp, reaching 130–240 px on large screens.
- Display tracking -0.02 to -0.05em with leading 0.9–1.05.
- Body 16 px on mobile, growing to 18–21 px on large screens (Locomotive, Instrument, Basic).
- Labels small (12–14 px) and either condensed or tracked.

**Imagery**
- Real project imagery, reels and portraits everywhere. None of the ten homepages uses an icon-card feature grid (Locomotive uses a few emoji as jokes; small UI icons such as arrows, menu and play are the only icons seen). I checked this from the text and structure; inline SVG content was not inspected, so small decorative icons can't be ruled out.
- NN/g eyetracking: people look at information-carrying images (real people, real products) and ignore decorative "jazzed-up" stock.
  Source: Jakob Nielsen, "Photos as Web Content", NN/g, 2010 (reviewed Aug 2026), https://www.nngroup.com/articles/photos-as-web-content/
- NN/g on icons: only a handful (home, print, search) are universally recognised, and labels are necessary.
  Source: Aurora Harley, "Icon Usability", NN/g, 2014, https://www.nngroup.com/articles/icon-usability/

**Section separation**
- Changes in space (Locomotive's 80 / 150 / 200 / 250 steps).
- Full-colour fields (Locomotive's blue and red).
- Hairlines that belong to an index or list (Pentagram, Order).
- Headings that change scale.
- Cards appear only for project thumbnails.

**Navigation**
- 4–6 plain items plus one contact item; own vocabulary where it is clear (Partnerships, Programs, Happenings).
- Sub-labels in the menu (Koto); language as text ("Français", "Version française").
- Skip links on Instrument, Ragged Edge, AREA 17.

**CTA styling**
- Usually one quiet but distinctive contact action: "Let's talk" (Locomotive), "Start a project" (darkroom), "Get in touch" (AREA 17), "Work with us" morphing to the email (Collins).
- Pills where used are deliberate (Ragged Edge 54 px radius); everything else stays square or low-radius.

**Hover and focus**
- Label roll (Rise), arrow extend (Collins), scale 1.04 (Collins), colour swaps 0.3 s with named properties (Ragged Edge).
- Focus-visible mirrors hover (Collins).
- Vercel's guidelines: visible focus rings via `:focus-visible`; hover/active/focus need more contrast than rest; never `transition: all`; honour `prefers-reduced-motion`; animations longer than 5 s need pause controls.
  Source: https://vercel.com/design/guidelines

**Micro-typography**
- © ranges (©1972–2026, ©2008-2026, ©2015–26, 2010-∞).
- Counts in parentheses: (5), (11), Extras(13).
- Metadata lines: "2026, Social Media".
- Dates: "Thu 19 Nov", "13 May, 2026", "4.16.25".
- Typographic arrows → and ↗; ® and © used as voice.
- `case`, `tnum`, `lnum`, `smcp`, `diagonal-fractions` features.

**Footers**
- Offices with addresses, registration (Further), B Corp (Ragged Edge), newsletter with a written line, language switch, a full-sentence CTA (AREA 17), a copy-email interaction (Collins).

**Services without card grids**
- Named programs with one-line promises and a total count (Collins).
- One sentence plus a link to the offering (Instrument).
- Text taxonomies of disciplines and sectors (Pentagram, AREA 17).
- An engagement paragraph per client (Basic).
- Tags per project (Order).

**Pricing**
- None of these studios publishes prices (they sell large projects).
- For Direkt's SMB market, research_web.md shows prices or from-prices help. Present them as a **typographic comparison table or list** (tabular numerals, deliverable counts), not three glowing cards (inference).

---

## PART 3: Typography craft for Mona Sans (wdth 75–125, wght 200–900)

### 3.1 Facts about the font (checked in the font files)

| | Google Fonts build (`fonts.googleapis.com`, v4 latin subset) [V] | GitHub build `MonaSansVF[wdth,opsz,wght].ttf` v2.0.27 (released 19 May 2026) [V] |
|---|---|---|
| Axes | `wdth` 75–125 (default 100), `wght` 200–900 | `wdth` 75–125, `wght` 200–900, **`opsz` 0–100** (README: 1–20 text, 21–100 display) |
| GSUB features | ccmp, dnom, frac, liga, locl, numr, pnum, **tnum** | aalt, **case**, ccmp, dnom, frac, liga, locl, numr, **ordn**, pnum, rlig, **sinf, subs, sups**, **ss01–ss10**, **tnum** |
| Albanian ë ç Ë Ç | yes | yes |
| € — – ' " " … × © ® | yes | yes |
| → ← ↑ | **no** (only ↓) | yes |
| ↗ ↘ (diagonal arrows) | **no** | **no** |
| Metrics | — | UPM 1000, cap height 729, x-height 517 |

Other facts from the README (https://github.com/github/mona-sans):
- Designed with Degarism, inspired by industrial-era grotesques. SIL OFL 1.1.
- Named width instances: 75 Condensed, 87.5 SemiCondensed, 100, 112.5 SemiExpanded, 125 Expanded. Opsz instances: 20 (text) and 72 (Display).
- **Stylistic sets:**
  - ss01 square diacritics
  - ss02 wide uppercase I
  - ss03 l with tail
  - ss04 l with top serif
  - ss05 double-storey a
  - ss06 double-storey g
  - ss07 square G
  - ss08 tabular zero with straight bar
  - ss09 Q with diagonal arm
  - ss10 J with bowl
- **Mona Sans Mono** exists (`MonaSansMonoVF[wdth,wght]`, about 210 KB TTF), which gives you labels and data from the same family.
- The README recommends `font-optical-sizing: auto` and preloading the VF to reduce CLS.

Implications (inference):
1. Use the **GitHub variable font** through `next/font/local`, not `next/font/google`. Otherwise Direkt loses `opsz`, `case`, `ss01–ss10`, `sups` and the arrows.
   - Subset to Basic Latin + Latin-1 + Latin Extended-A (enough for Albanian ë/ç and for punctuation).
   - Convert to woff2; the full TTF is 774 KB, so subsetting matters.
   - Keep `font-display: swap` or `optional`, and set fallback metrics (`adjustFontFallback` / `size-adjust`) to avoid CLS.
2. **The brand's up-right arrow must be an inline SVG component** (it is in neither build). Use the same SVG for link arrows (↗ external) so arrows match the logo. The horizontal → exists in the GitHub build if a text arrow is wanted.
3. Turn on `"case"` for all-caps labels and buttons (hyphens and brackets align to caps, as Pentagram does).
4. Consider `ss03` (l with tail) so l and I are distinct in body and in Albanian words like "llogari". Test ss05/ss06 for a warmer voice on display only. Decide once and document.

### 3.2 Width as a design axis (roles, not randomness)

Evidence:
- Instrument sets overlines at `wdth` 80 (condensed) with wide tracking and body at 97–100 [V].
- Ragged Edge uses an expanded bold for every heading [V].
- Koto ships sans, mono and condensed cuts of one family [V].

Recommended roles for Direkt (inference, to test in the browser):

| Role | wdth | wght | opsz | Notes |
|---|---|---|---|---|
| Hero / section display | **one chosen value**, e.g. 112.5–125 (wide = confident, "direct") or 75–87.5 (condensed = poster, fits Albanian long words) | 300–500 (light display reads premium, like Pentagram at 350) **or** 800–900 for a poster moment | auto (display range) | Pick one display width for the whole site. Do not drift between widths per section. |
| Headings H2–H3 | 100–112.5 | 500–700 | auto | |
| Body | 100 | 400 (450 on dark) | auto (text range) | 16–17 px mobile, 18–20 px desktop |
| Labels / meta / table heads | 75–87.5 | 500–600 | text | Small, sentence case or caps with +0.06–0.10em and `case` |
| Numbers in prices and tables | 100 | 500 | text | `tnum`, optionally `ss08` |
| Code-like data, timestamps | Mona Sans Mono | 400–500 | — | Use sparingly (mono-caps chrome everywhere is a second-wave AI tell) |

Rules:
- At most **two widths visible in one viewport** plus labels.
- Width changes alter line length and can cause reflow. Animate `wdth` only on isolated elements (a nav item in a fixed-width box, a single display word), never inside paragraphs. Respect `prefers-reduced-motion`.
- Expanded widths need **less** negative tracking than normal or condensed at the same size (Ragged Edge expanded bold at only -0.01em) (inference supported by that data).

### 3.3 Tracking per size (starting values)

Studio evidence [V]:
- Basic h1 -0.05em, h3 -0.035em, h4–h6 -0.02em, body -0.01em.
- Rise display -0.035em.
- Pentagram display -0.02 to -0.04em, headings -0.01 to -0.02em, body 0.
- Instrument display -0.01 to -0.03em, small body +0.015 to +0.025em, overlines +0.08 to +0.11em.
- Butterick: caps and small caps need 5–12% extra letterspacing; lowercase normally needs none, but large headlines often get tightened and tiny text loosened. https://practicaltypography.com/letterspacing.html
- A principled curve exists for Inter: tracking = a + b·e^(c·size) with a = -0.0223, b = 0.185, c = -0.1745, i.e. looser when small and tighter when large. https://d.rsms.me/inter-website/v3/dynmetrics/ (archived). It is for Inter, so only the shape transfers.

Starting table for Mona Sans at wdth 100 (inference; tune by eye with `opsz` on, because Mona's display optical size already tightens spacing per the README):

| Size | Tracking |
|---|---|
| ≥ 120 px display | -0.035 to -0.05em (less if expanded) |
| 64–120 px | -0.03em |
| 32–64 px | -0.02em |
| 20–32 px | -0.01em |
| 15–20 px body | 0 |
| 12–14 px small | +0.01em |
| Caps labels 11–14 px | +0.06 to +0.10em, `case` on |

### 3.4 Line-height and measure

- **Display:** 0.88–1.0 (Basic 0.9, Rise 0.9, Pentagram 1.0–1.1).
- **H2–H3:** 1.05–1.15.
- **Body:** 1.4–1.55 (Basic 1.4; Locomotive's large text 1.2–1.3).
- **Long reading:** 1.5–1.6.
- **Measure:** about 60–75 characters for body (Instrument caps a column at 80ch; a short intro at 36ch [V]).
- **Trim the text box** so display type sits flush with rules and images: `text-box: trim-both cap alphabetic` works in Chrome/Edge 133+ and Safari 18.2+. Firefox support status is unclear; one source says 154+ [U]. It is a progressive enhancement. Collins achieves the same with `margin-block: -0.175em` [V].
  Sources: https://developer.chrome.com/blog/css-text-box-trim ; https://caniuse.com/mdn-css_properties_text-box-trim

### 3.5 Weight contrast

- Anthropic's guidance: extremes (100/200 vs 800/900), not 400 vs 600.
- Pentagram sets display at 350–375 [V], the opposite of AI's default semibold/bold H1.
- **Recommendation (inference):** either a light-to-regular, large, tightly tracked display with bold small labels, or one heavy, wide poster line per page. Do not use medium for everything.

### 3.6 Fitted display lines (lines that exactly fill the measure)

Options, from robust to experimental:
1. **Per-breakpoint vw sizing** tuned to the actual words (Basic 6.25vw; Locomotive 7.64vw [V]). Simple and SSR-safe, but the EN and SQ lines need separate tuning.
2. **Fit by width axis instead of size (inference, signature move).** Keep font-size fixed and solve `wdth` within 75–125 so a short line fills the column. Measure once on the client (or at build time per language) and set `font-variation-settings: "wdth" X`. Clamp the result and fall back to the default width if fonts are not loaded.
3. **JS measure-and-scale** (GSAP SplitText already in the stack, or a fit-text routine): measure `scrollWidth` and set the font size. Run after `document.fonts.ready`, debounce on resize, and reserve height to avoid CLS.
4. **Pure-CSS fit-to-width** (Roman Komarov, 19 Jul 2024): container query units + registered custom properties + `tan(atan2())`. Requires a duplicated `aria-hidden` copy of the text. The author calls it experimental and notes problems with **optical-size** variable fonts, which matters with Mona's `opsz`. https://kizu.dev/fit-to-width/

Rules:
- Fit only short, fixed strings (hero line, section titles, footer wordmark). Never fit sentences whose length changes with translation.
- Albanian copy will often differ in length from English; design each fitted line per language (inference).

### 3.7 Widows, rag and line breaks

- `text-wrap: balance` for headings and short intros (Collins h1–h4 [V]; Pentagram, AREA 17, Rise [V]).
- `text-wrap: pretty` for paragraphs. WebKit evaluates the whole paragraph (rag, short lines, hyphenation); Chromium adjusts only the last four lines. Balance can make headings narrower than their container, so use `pretty` where a heading must fill the width. No meaningful performance cost except on extremely long text.
  Source: Jen Simmons, WebKit, 8 Apr 2025, https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/
- Use non-breaking spaces between numbers and units or currency ("300 €", "24 orë", "10 MB"), per Vercel's guidelines. Use the real ellipsis "…" and curly quotes. In Albanian, use the language's own quotation marks; the exact convention was not checked [U].
- Short Albanian function words (e, të, në, që, dhe) at line ends: gluing them with `&nbsp;` in display lines is a typographer's choice (inference, not an Albanian rule).
- Set `lang="sq"` / `lang="en"` on `<html>` per route; spelling, quotes and hyphenation depend on it. Browser support for Albanian hyphenation was not verified [U], so prefer `hyphens: manual` with `&shy;` in rare long display words.

### 3.8 Numerals

- **`tnum` + `lnum`** for prices, package tables, dates, times, counters and anything that animates (Instrument turns these on for numeric styles [V]; Vercel recommends tabular numbers for comparisons).
- **Proportional numerals** (`pnum`, the default) inside running text.
- `ss08` gives a straight-bar tabular zero for data-like contexts (test for taste).
- **`case`** on caps labels; `frac` for ½; `sups` for ® ™ and footnote markers.
- Format currencies with `Intl.NumberFormat` per locale (`sq-AL` vs `en`). Whether the Albanian convention is "300 €" or "€300" in Direkt's market was not verified [U]; confirm with the client.

---

## PART 4: Layout craft

### 4.1 Grid recommendation (inference from Part 2.13)

- Desktop ≥1024 px: **12 columns**, gutter `clamp(16px, 1.4vw, 24px)`, outer margin `clamp(20px, 5vw, 80px)`, max content width only for reading text (not for the grid itself).
- Tablet: 8 columns. Mobile: 4 columns, 16 px gutter, 20 px margin.
- **Named lines** for full-bleed, feature, popout and content without negative margins (Ryan Mulligan's breakout grid, 7 Oct 2022):

  ```css
  grid-template-columns:
    [full-start] minmax(var(--gap),1fr)
    [feature-start] minmax(0,5rem)
    [popout-start] minmax(0,2rem)
    [content-start] min(50ch,100% - var(--gap)*2) [content-end]
    minmax(0,2rem) [popout-end]
    minmax(0,5rem) [feature-end]
    minmax(var(--gap),1fr) [full-end];
  ```

  https://ryanmulligan.dev/blog/layout-breakouts/

- Use **subgrid** for rows of list items (service rows, package rows) so labels, titles and prices align across rows (inference).

### 4.2 Asymmetric, editorial compositions that suit an agency site

1. **Index layout:** a label column (cols 1–3: small condensed label + count, e.g. "Services (5)") with content in cols 4–12 or 5–12. Hairline above each row. Pentagram, Order and Collins use variants.
2. **Hero split:** outcome headline over cols 1–8, left-aligned. Proof and CTA cluster in cols 1–6. Media (a real 9:16 reel or founder portrait) in cols 9–12, possibly bleeding to the right edge. This is the uxskill "asymmetric split, copy left and proof right" fix.
3. **Big–small contrast:** a 120 px+ display line next to 13 px metadata. Nothing medium in between on that screen.
4. **Offset starts:** blocks start on col 2 or 3, not always col 1, to create a reading diagonal.
5. **Inline media in headlines:** a small video or photo chip between words (Rise at Seven; research_web.md 1.11). Use once.
6. **Media with captions:** images get a metadata caption ("Concept, 2026, Café, Prishtinë") set in small condensed type, not overlaid gradient text.
7. **Controlled overlap:** a display line that overlaps the top of an image by one line height. Use once or twice per page, never as a pattern on every section.

### 4.3 Section rhythm

- **A spacing scale with real jumps.**
  - Locomotive desktop: 14 / 20 / 30 / 40 / 80 / 150 / 200 / 250 px [V].
  - Refactoring UI: keep adjacent values at least about 25% apart so choices are obvious.
  - Suggested (inference): 4, 8, 12, 16, 24, 40, 64, 104, 168, 272 px, made fluid with clamp (Utopia's space calculator generates such pairs: https://utopia.fyi/blog/clamp/).
- **Vary section padding by role:**
  - dense sections (packages table, FAQ) about 64–104 px;
  - statement sections 168–272 px;
  - full-bleed colour or media sections with internal padding only.
- **Tempo:** alternate dense → open → full-bleed → dense. Avoid five sections of the same height and structure in a row.
- **Separators** (pick per transition, not one for all):
  - a whitespace step;
  - a full-bleed colour field (orange used only once or twice per page as a field; ink-on-paper inversions otherwise);
  - a labelled hairline;
  - a change of grid (12 → full-bleed media).
- **Recurring motif:** one strong idea carried through every section. Awwwards weights Design 40%, Usability 30%, Creativity 20%, Content 10%, judged by at least 18 jurors with outliers removed (https://www.awwwards.com/about-evaluation/). A third-party guide adds that one idea carried through beats three competing ideas [U as Awwwards policy] (https://www.utsubo.com/blog/award-winning-website-design-guide).
  - For Direkt, the idea is direction: the up-right arrow and the diagonal reading path (inference).

### 4.4 Full-bleed vs contained

- **Full-bleed:** video, reels strips, colour fields, the footer wordmark.
- **Contained:** reading text (60–75ch), forms, tables.
- Never put body text full-width. Never put a showreel inside a small rounded card.

### 4.5 Image crops and aspect ratios

- Use **a small set of ratios on purpose**:
  - 9:16 for reels and stories (Direkt's core product);
  - 4:5 for portraits and feed posts;
  - 3:2 or 16:9 for landscape;
  - 1:1 sparingly;
  - one panoramic (7:3 or 20:9) for a breathing moment (all found on studio sites [V]).
- **One ratio per row** for calm. Change ratio between sections for rhythm.
- **Art-direct per breakpoint** (Ragged Edge 16/20 on mobile vs 16/9 on desktop [V]). Use `<picture>` or Next `Image` with different sources, and `object-position` to keep the focal point.
- Radius: 0–6 px for media (Koto 2–6 px; Pentagram mostly 0 [V]). Rounded-2xl everywhere is a tell.
- Video: poster frame first, muted, a designed pause control (AREA 17 and Instrument expose pause buttons [V]), and `prefers-reduced-motion` respected.

### 4.6 Making a long marketing page feel designed (and still convert)

- The section order from research_web.md 5.2 stays, because it converts. Craft goes into **how** each section is set, not into reordering.
- Each section gets its own **layout primitive**:
  - hero split;
  - pain strip as a typographic list;
  - services as an index with hover-revealed sample work;
  - sample-work wall as a 9:16 strip;
  - process as a real numbered sequence (the one place 01–04 is honest);
  - packages as a table;
  - founders as large portraits with captions;
  - FAQ as hairline accordions;
  - final CTA as a full-bleed colour field.
- Section headings carry the benefit (research_youtube.md T2). The small label carries the category.
- **Motion that explains:** pin a process diagram, scrub a reel, draw a hairline. Use GSAP/Motion for one or two orchestrated moments, not fade-up on everything.
  - Emil Kowalski: keep UI animations under 300 ms, use ease-out for enter/exit, start from scale 0.9+ not 0, press feedback scale(0.97). https://emilkowal.ski/ui/7-practical-animation-tips
  - Rauno Freiberg: interruptible animation; frequent interactions get little or no animation. https://rauno.me/craft/interaction-design
- **Lenis + scroll animation:** never hijack the scroll distance. Keep native scroll semantics and `prefers-reduced-motion` (research_youtube.md T9 pause and slow-device tests).

---

## PART 5: Checklist

### 5.1 Thirty rules: "Do X / instead of Y"

1. **Do** compose the hero asymmetrically and left-aligned (headline over 7–8 columns, proof and CTA below, real media on the right) **instead of** the centred stack of pill badge + H1 + subline + two buttons + gradient glow.
2. **Do** write an outcome headline specific to Albanian and Kosovar SMBs (who, where, what result) **instead of** weightless slogans like "Grow faster. Smarter."
3. **Do** make "Free audit" the only filled orange button in any viewport and demote the secondary action to a text link with an arrow **instead of** filled + ghost button pairs everywhere.
4. **Do** give Mona Sans widths fixed roles (display one width, labels condensed, body 100) **instead of** one width and one weight for everything (the Inter effect).
5. **Do** use visible weight contrast (light 300–400 display with 600–700 small labels, or one 800–900 poster line) **instead of** 500 vs 600.
6. **Do** tighten tracking as size grows (-0.03 to -0.05em at display, 0 at body, +0.06–0.10em on caps labels with `case`) **instead of** default tracking at every size.
7. **Do** set display leading at 0.88–1.0 and trim the text box so type aligns to rules and images **instead of** 1.2 leading that leaves headings floating.
8. **Do** balance headings, set paragraphs to `pretty`, and glue numbers to units with non-breaking spaces **instead of** widows and "300 / €" line splits.
9. **Do** use tabular lining numerals for prices, tables, timers and counters **instead of** proportional digits that jiggle and misalign.
10. **Do** present services as a named index (label + name + one-line promise + deliverables + from-price, hairline rows, hover reveals a real sample) **instead of** three or six icon-in-rounded-square cards.
11. **Do** show real photography and video (founders, real shoots, real reels in 9:16, local businesses) **instead of** icons, 3D blobs, abstract illustration or stock.
12. **Do** label concept and spec work as concepts **instead of** fake dashboards, fake phone UIs or invented results.
13. **Do** show only true proof (named people, real platforms used, a "founding clients" slot) **instead of** unverifiable logo walls, "Trusted by 10,000+" or stat-banner rows.
14. **Do** separate sections with space steps, full-bleed colour fields and labelled hairlines **instead of** boxing every section in `rounded-2xl shadow-sm` cards (and never cards inside cards).
15. **Do** use a non-linear spacing scale (adjacent steps ≥25% apart) and vary section padding by role **instead of** the same `py-24` on every section.
16. **Do** build on a 12-column grid with 16–24 px gutters and wide fluid margins, spanning asymmetric counts (5/7, 4/8, offset starts) **instead of** `max-w-7xl mx-auto grid-cols-3 gap-8`.
17. **Do** use a deliberate set of image ratios (9:16, 4:5, 3:2, one panoramic), one per row, art-directed per breakpoint **instead of** every image as a 16:9 rounded rectangle.
18. **Do** keep corners square or small (0–6 px) with one deliberate exception (the CTA pill or the brand tile) **instead of** large radius on everything.
19. **Do** use orange as a signal (CTA, brand arrow, one highlight per view, one or two full fields per page) **instead of** orange gradients, glows or orange-tinted surfaces.
20. **Do** keep the paper only lightly warm, the ink a warm near-black, and the labels in Mona Sans **instead of** the 2026 "tasteful AI" look: cream + terracotta + serif-italic accent word + mono caps chrome.
21. **Do** number things only when order is real (the 4-step process) **instead of** 01/02/03 on features.
22. **Do** design hover and `:focus-visible` together (same visual change), transition named properties for 150–300 ms with a custom ease-out **instead of** `transition: all`, bounce easing or removed focus rings.
23. **Do** use motion to explain (a process that builds, a reel that scrubs, a rule that draws) and check the page still works with animation paused **instead of** fade-up on every block.
24. **Do** honour `prefers-reduced-motion` and give every moving video or marquee a visible pause control **instead of** autoplay loops you cannot stop.
25. **Do** keep the nav to about five plain items plus a language switch written as text (SQ / EN) and one CTA **instead of** eight or more items, icon-only menus or flag icons.
26. **Do** write section headings that state the benefit and keep labels small and quiet **instead of** oversized all-caps eyebrows over generic H2s ("Our Services").
27. **Do** present packages as a comparison table or list (deliverable counts, terms, tabular prices) **instead of** three floating price cards with a glowing "Most popular" badge.
28. **Do** make the footer specific (Tirana/Prishtina addresses, registration number, hours, WhatsApp and Viber, © year, local time, language) **instead of** a four-column link dump and social icons.
29. **Do** design mobile compositions on purpose (re-cropped media, shorter copy, 48 px+ tap targets, CTA reachable without animation) **instead of** stacking the desktop blocks.
30. **Do** ship the basics as craft: a skip link, correct `lang` per language, body contrast ≥ 4.5:1, alt text, form labels **instead of** low-contrast grey text and unlabelled fields.

### 5.2 Ten signature details that read as hand-crafted (for Direkt)

1. **The arrow as a living motif.** The brand's up-right arrow is one SVG component used for the logo tile, external links, CTAs and the cursor-follow on media. On hover or focus it extends along its diagonal (Collins animates an arrow-expand on focus [V]). Mona Sans has no ↗, so this has to be custom anyway.
2. **A CTA that opens into real contact.** "Free audit" morphs on hover or focus into WhatsApp / Viber / form options; clicking a number copies it and confirms. This is a local twist on Collins's "Work with us" → email → "Email copied" [V].
3. **Fitted display lines using the width axis.** Key lines fill the measure exactly by adjusting `wdth` rather than size, tuned separately for SQ and EN (Part 3.6).
4. **Live local time with tabular numerals** for Tirana and Prishtina in the header or footer ("Prishtinë 14:32"). research_web.md notes Another.gr's local-time ticker.
5. **Counts and metadata as voice.** "Services (5)", "Work (12)", "Concepts (8)"; project lines like "2026, Restaurant, Prizren"; dated notes like "Thu 19 Nov". Seen at Collins, Basic, Locomotive and Koto [V].
6. **Index rows with hover-revealed media.** Service and work rows are typographic. Hovering or focusing a row reveals a 9:16 sample that follows the pointer within the row, with keyboard focus showing it statically.
7. **Text-roll links.** Nav and footer labels roll to a duplicate on hover, with the duplicate `aria-hidden` (Rise duplicates labels [V]). Keep it under about 300 ms with ease-out.
8. **Hairlines that draw themselves.** Index rules draw in once as they enter, with labels in the left column. They are static under reduced motion.
9. **Typographic proofing details.** `case` on labels, tabular prices, real quotes and ellipses, non-breaking spaces with € and units, balanced headings, trimmed text boxes, a custom `::selection` in orange with ink text, and a visible orange focus ring with offset.
10. **An honest colophon.** In the footer: the © year range starting 2026, the registration number (for example NIPT), "Set in Mona Sans", and a short line on how the site was built. This is an editorial touch common to studio sites (©-ranges on Pentagram, Koto, Locomotive [V]; registration on Further [S]).

---

## PART 6: Direkt-specific cautions

- **Second-wave AI risk.** Warm paper + orange + editorial hairlines + condensed caps labels sits next to the 2026 "tasteful default". Mitigate with Part 1.3 and rules 19–21.
- **"Crazy" vs conversion.** Put the crazy into type (width-axis fitting, scale contrast), one orchestrated hero motion and the reel strip, not into preloaders or scroll hijacking. research_web.md found Lumos and Büro intro loaders blocking the page for 10–30 s in testing.
- **Honest proof only.** No invented clients, testimonials or stats (client brief and vault rule). Concept work is labelled. Case-study format later: Ragged Edge's sentence pattern or Lumos's Location → Request → Result.
- **Bilingual typography.** Fitted lines, balanced headings and button widths must be checked in both SQ and EN. Set `lang` correctly. No flags for language.
- **Performance.** The full Mona Sans VF is 774 KB (TTF). Subset and woff2 it. Keep WebGL/OGL optional and lazy, with a static fallback.

---

## Sources (all accessed 2026-10-05)

**AI-look critique**
- Anthropic, "Improving frontend design through Skills" (12 Nov 2025): https://claude.com/blog/improving-frontend-design-through-skills
- NN/g, "AI Prototyping in Real Design Contexts" (24 Oct 2025): https://www.nngroup.com/articles/ai-prototyping/
- Alan West, DEV (25 Mar 2026): https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p
- Developers Digest (22 Apr 2026, updated 28 Sep 2026): https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
- 925 Studios: https://www.925studios.co/blog/ai-slop-design-tells
- Laith Aljunaidy (29 May 2026): https://uxskill.laithjunaidy.com/blog/ai-landing-page-hero-generic.html
- Reddit-mined dataset: https://github.com/JCarterJohnson/vibecoded-design-tells
- avoid-ai-design: https://github.com/funboy322/avoid-ai-design
- Impeccable (Paul Bakaus): https://impeccable.style/
- Banani, "Vibe designing" (20 Mar 2026): https://www.banani.co/blog/vibe-designing
- Hacker News thread: https://news.ycombinator.com/item?id=49024805
- Tomilola on X: https://x.com/tomilola_ng/status/2080615247686017170
- Flux Academy video (1 Apr 2026): https://www.youtube.com/watch?v=DLzzhG1ORm8
- DesignCode video (4 Jun 2026): https://www.youtube.com/watch?v=M4DNgmI7MIM

**Studios (HTML and CSS read directly)**
- https://www.instrument.com/
- https://www.pentagram.com/
- https://locomotive.ca/en
- https://koto.studio/
- https://www.raggededge.com/
- https://www.wearecollins.com/
- https://www.basicagency.com/
- https://area17.com/
- https://order.design/
- https://riseatseven.com/
- https://www.further.group/ · https://www.further.group/news/designstudio-is-now-further · https://design.studio/
- https://darkroom.engineering/

**Typography and layout**
- Mona Sans README: https://github.com/github/mona-sans
- Mona Sans microsite: https://github.com/mona-sans
- Google Fonts CSS API (Mona Sans)
- WebKit, text-wrap: pretty (8 Apr 2025): https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/
- Roman Komarov, fit-to-width (19 Jul 2024): https://kizu.dev/fit-to-width/
- Inter dynamic metrics (archived): https://d.rsms.me/inter-website/v3/dynmetrics/
- Butterick, letterspacing: https://practicaltypography.com/letterspacing.html
- Chrome, text-box-trim: https://developer.chrome.com/blog/css-text-box-trim
- caniuse, text-box-trim: https://caniuse.com/mdn-css_properties_text-box-trim
- Ryan Mulligan, layout breakouts: https://ryanmulligan.dev/blog/layout-breakouts/
- Utopia, clamp: https://utopia.fyi/blog/clamp/
- Refactoring UI notes (spacing scale, fewer borders): https://gist.github.com/selcukcihan/b9418596a98abfcd4bbc622550820cc5
- Vercel Web Interface Guidelines: https://vercel.com/design/guidelines

**UX evidence and motion**
- NN/g, photos as content: https://www.nngroup.com/articles/photos-as-web-content/
- NN/g, icon usability: https://www.nngroup.com/articles/icon-usability/
- Emil Kowalski, 7 practical animation tips: https://emilkowal.ski/ui/7-practical-animation-tips
- Rauno Freiberg, invisible details of interaction design: https://rauno.me/craft/interaction-design
- Awwwards evaluation: https://www.awwwards.com/about-evaluation/
- Utsubo awards guide: https://www.utsubo.com/blog/award-winning-website-design-guide

**Raw working files** (studio HTML/CSS and the parsing scripts) are in `scratchpad/craft/`.
