# Direkt Marketing: award-level UI/UX research and interaction menu

Compiled 2026-10-05 for the Direkt Marketing site (Next.js 16 App Router, React 19, Tailwind 4, Motion, GSAP 3.15 with ScrollTrigger / SplitText / useGSAP, Lenis, optional OGL/WebGL). It builds on `research_web.md` (agency structure, local market) and `research_youtube.md` (conversion advice). Neither is repeated here.

## How to read this file

- **Method:** WebSearch and WebFetch only. No browser pane. Awwwards and CSS Design Awards (CSSDA) site pages were read for award dates, jury scores, tags and listed technologies. Studio case studies and articles were read for the interactions. vidIQ was used for YouTube: 5 searches and 4 transcripts, 45 credits in total (balance went from 5,788 to 5,743).
- **Labels:**
  - **[Aw]** = read on the site's Awwwards page.
  - **[CSSDA]** = read on its CSSDA page.
  - **[CS]** = from the studio's own case study or an Awwwards case-study article.
  - **[Live]** = read from the live site's HTML. These are text fetches, so structure, copy and CTAs only; no motion was observed.
  - **[2nd]** = from a secondary article or a search-result summary of a page I could not open.
  - **[U]** = unverified.
- **Blocked sources:** Codrops (tympanus.net) returned HTTP 403 to every fetch, and the Wayback Machine is not reachable from this tool. Facts from Codrops case studies therefore come from search-result summaries and are marked [2nd].
- **Motion descriptions:** nothing here was watched. Interaction descriptions come from case studies, Awwwards "element" labels and articles. Where the trigger is not documented, I say so.
- **Out of scope:** nothing here is a claim about Direkt. Everything about Direkt is a recommendation.

---

## PART 1: Award-winning reference sites (15 + 5 noted)

### 1.0 Quick table

| # | Site (live URL) | Type | Verified award(s) and date | Light/dark | Why it matters for Direkt |
|---|---|---|---|---|---|
| 1 | Lando Norris, https://landonorris.com/ | Promo / personal brand | Awwwards SOTD 17 Nov 2025 [Aw]; **Site of the Year 2025** and SOTY Users' Choice [Aw annual page] | Dark + lime | The year's top site. Cursor reveal, 3D, Rive. Shows how far "crazy" goes |
| 2 | Dropbox Brand, https://brand.dropbox.com/ | Brand guidelines | Awwwards SOTD 12 Feb 2025 + SOTM Feb 2025 [Aw]; **CSSDA Website of the Year 2025 + Best UX** [CSSDA blog] | **Light**, colourful | Playful *and* usable. Variable-type explorer. The closest tone to "crazy but professional" |
| 3 | Immersive Garden, https://immersive-g.com/ | Agency | Awwwards SOTD 7 Jan 2025 + SOTM Jan 2025 [Aw]; the studio was **Agency of the Year 2025** [Aw annual] | Dark mono | Agency site judged best in class. Restraint plus one tactile 3D idea |
| 4 | Terminal Industries, https://terminal-industries.com | B2B product | Awwwards SOTD 3 Sep 2025 + SOTM Sep 2025 [Aw]; CSSDA WOTD 4 Aug 2025 (8.42) [CSSDA] | Mixed | **An award winner that is also a sales page**: calculator, 3-step, FAQ, form |
| 5 | MindMarket, https://mindmarket.com/ | Research agency | Awwwards SOTD 29 Dec 2025 + SOTM Dec 2025 [Aw] | **Light**, lime/yellow | A colourful, flat, illustrated agency site. Path-on-scroll |
| 6 | Lama Lama, https://lamalama.com/ | Digital agency (incl. marketing) | Awwwards SOTD 20 Jul 2026 + SOTM Jul 2026 [Aw] | **Light cream** | The most recent agency SOTM. Bilingual NL/EN. Visible CTAs |
| 7 | PX PUSH, https://pxpush.com/ | Productised design studio | Awwwards SOTD 15 Aug 2026 + Dev Award (7.93) [Aw] | Blue/black | Award-winning site that **prints prices**. ↗ arrow CTAs. Numbered sections |
| 8 | Kononenko Architectural Bureau, https://kononenkogroup.com | Studio (architecture) | Awwwards SOTD 23 Aug 2026 + Dev 7.59 [Aw] | **White/black** | The textbook GSAP + SplitText + Lenis stack. Interruptible transitions |
| 9 | Exat Typeface, https://exat.hottype.co/ | Type microsite | Awwwards SOTD 3 Apr 2025 [Aw]; **CSSDA WOTY 2025 Best UI** [CSSDA blog] | Light cream/dark | Best reference for **variable-font interaction** (weight and width) |
| 10 | Mat Voyce (by Uncommon), https://matvoyce.tv/ | Portfolio (kinetic type) | Awwwards SOTD 30 Jan 2025 [Aw] | Cyan/lime | Kinetic typography: how letters stretch and recombine |
| 11 | We are Büro (Bürocratik), https://burocratik.com/ | Agency | CSSDA WOTD 2 May 2025 (8.92) [CSSDA]; WOTM May 2025 [2nd]; **CSSDA WOTY 2025 Best Agency** (finalist score 8.73) [CSSDA blog] | Light | Swiss grid with "punk edges". Personality |
| 12 | Oryzo AI (by Lusion), https://oryzo.ai | Product story | Awwwards SOTD 13 Apr 2026 + SOTM Apr 2026 [Aw] | Dark + **orange #FF8539** | An orange-accent SOTM. 3D→2D→3D transitions |
| 13 | Unseen Studio 2025 Wrapped, https://2025.unseen.co/ | Agency year-in-review | Awwwards SOTD 24 Mar 2026 [Aw] | Black + gold | Horizontal timeline and an ASCII liquid shader. Studio as content |
| 14 | Anime.js, https://animejs.com | Product (JS library) | Awwwards SOTD 6 May 2025 + SOTM May 2025 [Aw] | **Light beige** + charcoal | Product site: every feature is a live demo. Animations score 9.0 |
| 15 | Shopify Editions "The Renaissance Edition", https://www.shopify.com/editions/winter2026 | Product marketing | Awwwards SOTD 9 Feb 2026 + SOTM Feb 2026 [Aw] | **Light** #F7F7EE | 150+ product updates told with art direction. Animations score 9.4 |

**Also noted, briefly:**
- **Malvah** (https://www.malvah.co/): **Studio of the Year 2025** [Aw annual]. Its own site won SOTD on 22 Mar 2024 [Aw]: black and white, minimal, preloader transition, 404 page.
- **The Line Studio** (https://thelinestudio.com/): SOTD 5 Nov 2024, SOTM Nov 2024 [Aw]. Accent **#FF391E red-orange** on #F8F8F8. Dev "Animations" sub-score 9.0. An orange-on-light reference, but from 2024.
- **House of Yellow:** Awwwards Honorable Mention, 22 Jul 2026 [2nd]. Lenis + GSAP + MorphSVG (Codrops case study, 16 Sep 2026) [2nd].
- **Iventions** (https://iventions.com/): claimed CSSDA WOTM Oct 2025 plus Awwwards SOTD [U, from a juror's blog].
- **Osmo** (osmo.supply): claimed GSAP Site of the Year 2025 in a post by its co-founder [U].

**A pattern across all 17 Awwwards dev-score breakdowns I read:** on **16 of 17** sites, the lowest Developer sub-score is either Accessibility or Semantics/SEO. The exception is Malvah, whose lowest is WPO (performance).

| Site | Lowest Accessibility score | Lowest Semantics/SEO score |
|---|---|---|
| Mat Voyce | 6.4 | |
| Lama Lama | 6.6 | |
| Kononenko | 6.6 | |
| MindMarket | 6.8 | |
| Exat | | 6.6 |
| Unseen | | 6.6 |
| Uncommon's own site | | 6.8 |

Award juries reward motion. They do not reward access. **This is the gap Direkt can win on while still looking award-level.**

---

### 1.1 Lando Norris: https://landonorris.com/
- **Awards:**
  - Awwwards SOTD 17 Nov 2025: score 8.18; Dev 7.58 [Aw] (https://www.awwwards.com/sites/lando-norris).
  - **Site of the Year 2025** (43 jury votes) and **Users' Choice** (596 votes) [Aw] (https://www.awwwards.com/annual-awards/winners).
  - OFF+BRAND also lists Awwwards SOTM, FWA of the Day and CSSDA awards [CS]. These were not each checked.
- **Built by:** OFF+BRAND.
- **Listed tech:**
  - Awwwards lists WebGL, GSAP, Webflow [Aw].
  - The case study adds **Rive** for motion graphics and WebGL for 3D [CS] (https://www.itsoffbrand.com/our-work/lando-norris).
  - A search summary also says Lenis [2nd/U].
- **Colour:** #D2FF00 lime on #111112 near-black [Aw]. Bold display type; the face is not named on the Awwwards page.
- **Signature interactions:**
  1. **Liquid-blob cursor mask (hero, cursor).** A soft, blobby mask follows the pointer and reveals a second image state through it. A three.js forum thread (1 Nov 2025) analyses it: https://discourse.threejs.org/t/how-to-recreate-this-liquid-blob-masking-cursor-effect-from-landonorris-com/87857 [2nd].
     - Replies suggest a WebGL fluid simulation used as a mask, or an OGL fluid-distortion example.
     - A recreation describes a grey→colour reveal of the portrait and helmet layers [2nd/U].
  2. **3D helmet (load/scroll).** A rotating 3D helmet is the central object [2nd].
  3. **Speed-themed scroll and transitions (scroll).** The case study describes "sharp transitions" and "cinematic scrolling" without specifics [CS].
- **Performance claims:** lazy-loading, optimised asset delivery, streamlined code [CS].
- **Lesson for Direkt:** one ownable cursor gesture plus one hero object can carry a whole brand. Their gesture is speed; ours would be *direction*.

### 1.2 Dropbox Brand: https://brand.dropbox.com/
- **Awards:**
  - Awwwards SOTD 12 Feb 2025 (7.67) and SOTM Feb 2025 [Aw] (https://www.awwwards.com/sites/dropbox-brand).
  - CSSDA WOTY 2025 overall winner (9.03) and **Best UX** (https://www.cssdesignawards.com/blog/2025-website-of-the-year-winners/430/).
  - Featured on Siteinspire (https://www.siteinspire.com/website/13010-dropbox-brand-guidelines).
  - An FWA case page exists (https://thefwa.com/cases/dropbox-brand-guidelines-p2); award type not read.
- **Built by:** Daybreak Studio.
- **Tech:** Webflow + **Rive** (State Machine and Viewport features) [CS] (https://rive.app/blog/dropbox-launches-interactive-brand-guidelines-site-using-rive).
- **Dev sub-scores:** Responsive 8.6, Animations 8.4, Accessibility 7.0 [Aw].
- **Colour:** #0061FE blue on #1A1918 [Aw] with a broad brand palette.
- **Type:** DB Sharp Grotesk, a custom variable face with **weight, width and contrast** axes [Live] (https://brand.dropbox.com/typography).
- **Structure [Live]:**
  - Intro with a quote, three resource links, partner info.
  - Then a navigation of chapters: Framework, Voice & Tone, Logo, Typography, Iconography, Color, Imagery, Motion.
- **Signature interactions:**
  1. **Variable Type Explorer (drag sliders + click Randomize).** Users change weight and width live, and a Randomize button reshuffles the typographic treatment [Live] [2nd: webdesignerdepot.com, 23 Jan 2025].
  2. **Icon "slot machine" (click).** Icon combinations spin like a jackpot [CS].
  3. **Interactive colour page and Rive illustrations** that "wink" on interaction [CS]. Exact triggers not documented.
- **Lesson for Direkt:**
  - A light, colourful site won best UX of the year by turning reference content into toys you control.
  - Direkt's sample monthly report and health check can work the same way.
  - Variable type as an *interactive* object, not just a reveal, is directly on-brand for Mona Sans.

### 1.3 Immersive Garden: https://immersive-g.com/
- **Awards:**
  - Awwwards SOTD 7 Jan 2025 (8.0; Design 8.09, Creativity 8.4, Usability 7.51) and SOTM Jan 2025 [Aw] (https://www.awwwards.com/sites/immersive-garden-website).
  - The studio was named Agency of the Year 2025 [Aw annual].
- **Tech [CS]** (Awwwards case study, 4 Mar 2025: https://www.awwwards.com/case-study-immersive-gardens-new-website.html):
  - Vue/Nuxt, Three.js, **GSAP, Lenis**, Strapi, Vercel.
  - Blender, Houdini and ZBrush for assets.
  - **KTX texture compression on the server, gltf-transform, and channel packing** to keep the 3D light.
- **Colour:** #000000 and #C2C2C2 [Aw].
- **Structure [Live]:**
  1. Brand line
  2. "Scroll down" cue
  3. Value statement
  4. 3 featured projects
  5. A grid of 12+ projects, each tagged Web Experience / E-Shop / Corporate
  6. "See all projects" (twice)
  7. Footer with an inquiries email and the Paris address
- **Signature interactions:**
  1. **Bas-relief 3D surface (load/pointer):** a sculpted, tactile relief of natural textures [CS].
  2. **3D Roman numerals as menu anchors (menu open):** each numeral is a unique sculpted object for one menu section. The "Menu Transition" is an Awwwards element [CS] (https://www.awwwards.com/inspiration/menu-transition-immersive-garden-website).
  3. **"Rapid Scroll"** (an element listed on Awwwards; behaviour not documented) [Aw]. There is also a hidden "Backstage" area with easter eggs [CS].
- **Usability:** one-click menu; projects grid with descriptive hover text; one repeated CTA [Live/CS]. The case study says they spent **more time removing elements than adding**.
- **Lesson for Direkt:** one tactile signature object (theirs a relief, ours an arrow tile) plus ruthless reduction.

### 1.4 Terminal Industries: https://terminal-industries.com
- **Awards:**
  - Awwwards SOTD 3 Sep 2025 (7.68) and SOTM Sep 2025 [Aw] (https://www.awwwards.com/sites/terminal-industries).
  - CSSDA WOTD 4 Aug 2025: 8.42, with UX 8.48 [CSSDA] (https://www.cssdesignawards.com/sites/terminal-industries/47847/).
- **Built by:** REJOUICE + PROPAGANDE.
- **Tech [Aw]:** Vue.js, Vercel. Images are served from the Prismic CMS [CS].
- **Dev sub-scores:** Animations 8.8, WPO 8.2, Accessibility 7.0 [Aw].
- **Structure [Live]:**
  1. **Header with three CTAs:** EXPLORE PRODUCT / REQUEST DEMO / CONTACT US.
  2. Hero claim plus a scrolling **customer-logo carousel**.
  3. **3-step "getting started"** (Fast start → Single site → Enterprise).
  4. **Interactive "Yard Efficiency Calculator"** with live savings output and an email field for a custom ROI analysis.
  5. "Why Terminal": 4 numbered cards (01–04).
  6. **Tabbed platform section:** AT THE GATE / IN THE YARD / AT THE DOCK / ACROSS OPERATIONS.
  7. Investor logos.
  8. Named testimonial.
  9. **Contact form** with a "How can we help?" select. Options: Demo, Discovery, ROI, 2-Day Proof of Value, Other.
  10. **FAQ in 4 tabs.**
  11. Footer with a phone number.
- **Signature interactions:**
  - Awwwards tags it Scrolling, Storytelling and Interaction Design [Aw]. Exact scroll mechanics were not observable.
  - The calculator and tabs are the interactive proof [Live].
- **Lesson for Direkt:**
  - **The most useful single reference.** It shows that an Awwwards SOTM can follow the conversion sequence in `research_youtube.md` (proof, 3 steps, calculator, FAQ, form) almost exactly.
  - Direkt's health-check teaser can play the calculator's role.

### 1.5 MindMarket: https://mindmarket.com/
- **Awards:** Awwwards SOTD 29 Dec 2025 (7.85; Design 8.09) and SOTM Dec 2025 [Aw] (https://www.awwwards.com/sites/mindmarket).
- **Built by:** Louis Paquet with KOKI-KIKO and others. Louis Paquet was named Independent of the Year 2025 [Aw annual].
- **Tech:** GSAP, DatoCMS [Aw].
- **Colour and style:** **#8ED462 lime and #F5E211 yellow**. Tags: Colorful, Flat Design, Illustration, Storytelling [Aw].
- **Signature interactions (Awwwards element labels):**
  1. **"Path scroll with Rive animations":** an illustrated path advances as you scroll.
  2. **"Cards stack on scroll"**
  3. **"Playful hover interactions"** and a playful hub listing [Aw]
- **Lesson for Direkt:** a research/marketing agency can be colourful, illustrated and light and still win. A scroll-driven path is a proven device, and our "direct line" is a straight-line version of it.

### 1.6 Lama Lama: https://lamalama.com/
- **Awards:**
  - Awwwards SOTD 20 Jul 2026 (7.51) and SOTM Jul 2026; Portfolio Honors Jun 2026 [Aw] (https://www.awwwards.com/sites/lama-lama-2).
  - Dev 7.37, with Accessibility the lowest at 6.6 [Aw].
- **Tags and tech [Aw]:** WebGL, GSAP, JavaScript.
  - The markup shows WordPress (wp-content paths) [Live].
  - A search summary claimed Next.js / Three.js / Lenis [U]. This conflicts with the markup, so treat the stack as unverified.
- **Colour:** #F9F4EB cream and #1A1C1C ink [Aw]. This is close to Direkt's warm paper + ink.
- **Structure [Live]:**
  1. Header: Work; Services (Branding, Websites, E-commerce, **Marketing**); About; Careers; Contact.
  2. Hero line: "a creative digital agency that goes all in or not at all".
  3. Featured case carousel.
  4. 3 service pillars with +/- expanders.
  5. Client logo grid.
  6. Team/culture.
  7. 4 values.
  8. Philosophy.
  9. Awards.
  10. Final CTA.
  11. NL/EN toggle in the footer.
- **CTAs [Live]:** "Start a project" (opens a form modal), "Schedule a call" (calendar), a clickable phone number, "Get in touch".
- **Interactions:** not observable via fetch [U].
- **Lesson for Direkt:** a bilingual small-market agency on warm cream won SOTM with an ordinary, conversion-friendly section order. The craft lives in execution, not in a strange structure.

### 1.7 PX PUSH: https://pxpush.com/
- **Awards:** Awwwards SOTD 15 Aug 2026 (7.21; Usability 7.46) + **Dev Award 7.93** (Animations 8.8, Responsive 8.2) [Aw] (https://www.awwwards.com/sites/px-push). FWA / GSAP / Honors claims [2nd/U].
- **Tech:**
  - Nuxt.js, GSAP [Aw].
  - Per the Codrops case study (7 Aug 2026), summarised: Nuxt 3, **Three.js, GSAP ScrollTrigger, Lenis** [2nd].
- **Colour:** #03049C deep blue and #1A1A1A [Aw].
- **Structure [Live]:**
  1. Nav: Index / About / Journal / **Get Started**.
  2. Hero: "On-Demand Design Department" with **"Get Started ↗" + "View Pricing ↗"**.
  3. **Numbered sections:** Nº001 Intro (problem → solution) / Nº002 Works / Nº003 Benefits (5) / **Nº004 Membership / Pricing**.
  4. Pricing: two plans with **visible monthly prices**, one marked "Popular", and a struck-through old price.
  5. A separate fixed-price Brand Sprint.
  6. Footer with the legal entity.
- **Signature interactions [2nd, Codrops summary]:**
  1. 1980s corporate art direction with a **simulated CRT overlay** and a **chrome 3D logo**.
  2. A **cloud-flight WebGL hero**.
  3. A **floppy-disk pricing section**.
  4. **Founders photographed from 15 angles, wired to a scroll accumulator** so each person "rotates" as you scroll, like a character-select screen.
  5. A "Hold to skim" control [Live].
- **Lesson for Direkt:**
  - Proof that prices, numbered sections and ↗ arrow CTAs sit comfortably inside an award-winning site.
  - The scroll-accumulator portrait idea is a cheap, honest founder showcase: no 3D needed, only N photos.

### 1.8 Kononenko Architectural Bureau: https://kononenkogroup.com
- **Awards:** Awwwards SOTD 23 Aug 2026 (7.27) + Dev 7.59 (Animations 8.2, WPO 7.8, Accessibility 6.6) [Aw] (https://www.awwwards.com/sites/kononenko-architectural-bureau). A "GSAP SOTD" claim appears in a search summary [U].
- **Built by:** Artem Shcherban (design), Reksa Andhika (development).
- **Colour:** #FFFFFF / #000000 [Aw].
- **Tech [2nd, Codrops 18 Sep 2026 summary]:**
  - Prismic CMS; GSAP; **SplitText drives all text reveals**; **ScrollTrigger drives scrubbed sections**; **Lenis feeds ScrollTrigger**.
  - **The WebGL render loop runs on the GSAP ticker**, so tweens, scroll and rendering share one clock.
- **Signature interactions [2nd]:**
  1. **Two-tier page transitions:** a simple crossfade for basic pages, and a **wipe** for pages with a hero.
  2. Layout morphs between view modes, a draggable slider, and fullscreen.
  3. **Everything is interruptible:** you can switch mode mid-morph, scroll during a transition, or open fullscreen while the slider settles.
- **Hardest part [2nd]:** load time and asset optimisation.
- **Lesson for Direkt:**
  - Copy the *engineering contract*: one clock, interruptible transitions, a different transition weight for different page types.
  - Minimal black and white with bold type is enough for SOTD.

### 1.9 Exat Typeface: https://exat.hottype.co/
- **Awards:**
  - Awwwards SOTD 3 Apr 2025 (7.73; Design 8.05) [Aw] (https://www.awwwards.com/sites/exat-typeface).
  - **CSSDA WOTY 2025 Best UI** [CSSDA blog].
  - CSSDA WOTM (page exists: https://www.cssdesignawards.com/wotm/exat-typeface/47246/; month not read).
- **Built by:** Studio Size + RISE2 Studio.
- **Tech:** WordPress + ACF, **GSAP + ScrollTrigger + SplitText, Lenis, Splide (infinite marquees), variable fonts for live weight/width morphing** [2nd, Codrops 10 Apr 2026 summary; abduzeedo 16 Apr 2026: https://abduzeedo.com/exat-variable-font-microsite].
- **Colour:** #1C1D1E / #EEEFEB [Aw]. Interaction colour runs from **dark blue at minimum weight to red at maximum** [2nd].
- **Signature interactions:**
  1. **Cursor-reactive glyph field (cursor):** a grid of lowercase letters changes **weight and colour** with distance from the pointer, in **7 concentric rings of influence**.
  2. **"Design Space" (hover):** hovering a style name morphs the specimen between weights and widths in real time.
  3. **Scroll-velocity numerals (scroll):** large numerals move in sine waves tied to scroll *velocity*. The structure is position-based, so scrolling back restores earlier forms.
- **Pacing:** goes from interaction, to comparison, to density, to manage visual fatigue [2nd].
- **Lesson for Direkt:** the closest proof that **a variable sans like Mona Sans (wdth + wght) can itself be the "crazy" visual**, with no imagery and no icons.

### 1.10 Mat Voyce (by Uncommon): https://matvoyce.tv/
- **Awards:** Awwwards SOTD 30 Jan 2025 (7.59; Creativity 7.95) [Aw] (https://www.awwwards.com/sites/mat-voyce). Dev 7.36, with **Accessibility 6.4**, the lowest in this set.
- **Credits:** Uncommon, Huy Phan, Hon Tran.
  - Hon Tran also writes the "award-winning sites" blog that praises this site. Treat that blog as interested.
  - Uncommon's own site (https://uncommonstudio.com.au/) is a separate SOTD from 14 Jul 2024 [Aw].
- **Tech [CS]** (Awwwards case study, 24 Feb 2025: https://www.awwwards.com/case-study-mat-voyce-designing-a-digital-home-for-a-kinetic-creative.html): GSAP timelines, React Three Fiber, SVG letterforms, a dynamic scaling system for type across breakpoints, lazy-load and preload.
- **Signature interactions:**
  1. Kinetic type that **stretches, snaps and recombines** [2nd].
  2. A **custom cursor** that responds to intent [CS].
  3. **Page transitions framed as chapters**, plus a mega menu [CS/Aw].
- **Lesson for Direkt:** kinetic type wins juries, but the lowest-in-set accessibility score shows the cost. Keep the kinetics to display type, and keep real text real.

### 1.11 We are Büro (Bürocratik): https://burocratik.com/
- **Awards:**
  - CSSDA WOTD 2 May 2025: UI 8.83, **UX 8.98**, Innovation 8.93 [CSSDA] (https://www.cssdesignawards.com/sites/we-are-buro/47381/).
  - WOTM May 2025 [2nd].
  - **WOTY 2025 Best Agency** (finalist score 8.73) [CSSDA blog].
  - Bürocratik also built **Floema** (https://www.floema.com/en): Awwwards SOTD 13 May 2026 + SOTM May 2026; GSAP, Nuxt, WebGL [Aw].
- **Approach [2nd]:**
  - Custom Gräphik typography; a **Swiss grid with raw punk edges**.
  - **WebGL audio where lines and dots trigger notes**.
  - A reel-led showcase, a tongue-in-cheek **navigation bot**, and a 404 game.
- **Contact:** a "Let's talk?" CTA. See `research_web.md` 1.10 for structure.
- **Caution:** in our earlier test, the intro loader did not clear in about 10 s.
- **Lesson for Direkt:** personality through copy and grid. Sound and loaders should stay off our list.

### 1.12 Oryzo AI (by Lusion): https://oryzo.ai
- **Awards:** Awwwards SOTD 13 Apr 2026 (7.86; Creativity 8.35) + SOTM Apr 2026; Dev 7.87 with **WPO 8.6** [Aw] (https://www.awwwards.com/sites/oryzo-ai).
- **Tech:** WebGL, GSAP, Three.js [Aw].
- **Colour:** **#FF8539 orange** on #100904 [Aw].
- **Signature elements [Aw]:** Intro Transition and Interaction; **3D → 2D → 3D Transition**; Reveal Transition; Gallery Transition; WebGL Sketches Interaction; **Footer Interactive Particles**.
- **Lesson for Direkt:**
  - Orange as the single accent reads premium, not cheap, when everything else is restrained.
  - An interactive footer is a known "last delight" spot that does not block conversion.

### 1.13 Unseen Studio 2025 Wrapped: https://2025.unseen.co/
- **Awards:** Awwwards SOTD 24 Mar 2026 (7.44) [Aw] (https://www.awwwards.com/sites/unseen-studio-2025-wrapped).
- **Colour:** #010101 / #E4B504 [Aw].
- **Tech [2nd]:** WordPress; WebGL; C4D and After Effects assets.
- **Elements [Aw]:**
  1. Loading Sequence
  2. **Scrolling Timeline** (a horizontal-scrolling one-pager [2nd])
  3. **ASCII Liquid Simulation Effect**
- **Lesson for Direkt:** a studio "year in review" is content in itself, and a model for a future "Direkt 2027 Wrapped". Horizontal scroll is risky for conversion pages (see 3c).

### 1.14 Anime.js: https://animejs.com
- **Awards:** Awwwards SOTD 6 May 2025 (7.62) + SOTM May 2025; Product Honors Apr 2025; Dev 7.84 with **Animations 9.0** [Aw] (https://www.awwwards.com/sites/anime-js).
- **Colour:** #DAD5D0 beige / #252423 charcoal [Aw]. A light, warm product site.
- **Structure [Live]:**
  1. Hero claim "All-in-one animation engine".
  2. An `npm i animejs` copy button + "Learn more".
  3. 6 feature sections, each with bullets and docs links: API, Transforms, Scroll Observer, Staggering, SVG, Springs and Draggable.
  4. Code examples.
  5. **A bundle-size breakdown (24.50 KB total, per module) used as proof.**
  6. Footer with a newsletter.
- **Lesson for Direkt:** "show, don't claim". Each claim is shown working in place, and a hard number is shown with its breakdown. This is the pattern for Direkt's sample report.

### 1.15 Shopify Editions, "The Renaissance Edition": https://www.shopify.com/editions/winter2026
- **Awards:** Awwwards SOTD 9 Feb 2026 (7.92) + SOTM Feb 2026; Dev 8.05 with **Animations 9.4, WPO 8.4** [Aw] (https://www.awwwards.com/sites/the-renaissance-edition).
- **Concept:** 150+ product updates set inside generative "Renaissance paintings" with commerce elements.
- **Elements [Aw]:** intro animation, hero transition, section animation and transition, "Hidden Layer", 404.
- **Colour:** #F7F7EE / #292919 [Aw].
- **Lesson for Direkt:** a *light* off-white site can score 9.4 on animation and 8.4 on performance. Art direction can carry a long, information-dense page.

---

## PART 2: YouTube (vidIQ)

### 2.0 Search log
- **Searches (5 × 5 = 25 credits):**
  1. GSAP ScrollTrigger + Lenis + Next.js award sites
  2. How Awwwards sites are built
  3. WebGL shader heroes
  4. Variable-font / kinetic typography with SplitText
  5. "Site of the day" build breakdowns, medium length
- **Transcripts (4 × 5 = 20 credits).** Total 45 credits; no video_watch, no generation tools.
- **Gap found:** no substantive 2025–2026 video on **WebGL hero shaders** surfaced. The only hit was a 19-second short. For that topic I relied on written sources: the three.js forum thread on Lando's effect, the Immersive Garden case study's KTX notes, and Kononenko's GSAP-ticker render loop. Most search results were AI-builder promos ("$10K websites with Claude/Antigravity"). They were ignored, but they confirm that templated "scroll-scrub product explosion" sites are now common, and therefore look generic.

### 2.1 Transcribed (4)

| # | Title | Channel | Views | Published | URL |
|---|---|---|---|---|---|
| Y1 | A Next.js Scroll Animation That Earns Its PIN (ScrollTrigger Done Right) | Codegrid (148K subs) | 14,485 | 2026-02-01 | https://www.youtube.com/watch?v=Dt0LpwQn0eo |
| Y2 | ScrollTrigger Took My Text and Turned It Into Motion Art (Powered by SplitText) | Codegrid | 10,635 | 2025-10-05 | https://www.youtube.com/watch?v=fHm0I23cUzw |
| Y3 | 5 keys to design AWWWARD winning websites | BONT, Adrian Somoza (former lead designer at Media.Monks) (51.4K) | 13,331 | 2026-02-25 | https://www.youtube.com/watch?v=9TUzpQujYHA |
| Y4 | Awwward Winning Designs vs Practical Websites: What Actually Converts? | Jeffrey @ Lytbox (44.9K) | 10,752 | 2025-07-03 | https://www.youtube.com/watch?v=lxVVWKfLZz0 |

**Relevant but not transcribed:**
- Jason Zubiate, "I Built an Awwwards-Level Portfolio…" (225K views, 2025-07-21): https://www.youtube.com/watch?v=_BZZkFzuLQs. Next.js + GSAP + Motion process.
- HankTheTank, "I Recreated This Awwwards-Winning Effect in Next.js" (2026-04-05): https://www.youtube.com/watch?v=IfH0KSEBlT4. Pinned split-and-flip cards; GSAP + Lenis + Next.
- Webflow, "Webflow Interactions with GSAP" (2025-07-10): https://www.youtube.com/watch?v=2TYLsY-FhF8.
- Finn Dollimore, "Designing an AWWWards website (in 1 day)": https://www.youtube.com/watch?v=YJ3QuPUeqmU.

### 2.2 Techniques and performance tips (paraphrased from transcripts)

**Y1, Codegrid: pinned "handoff" sections in Next.js App Router.** It recreates a SOTD site; the description names follow.art as the inspiration. The award was not checked.

1. **Client component and scoped cleanup:**
   - `'use client'` on the page.
   - `useGSAP(() => {...}, { scope: mainRef })` so selectors only hit this component and cleanup is automatic.
2. **Lenis driven by GSAP's clock:**
   - Use `ReactLenis` with `autoRaf: false`.
   - Add a ticker callback that calls `lenis.raf(time * 1000)` (GSAP time is in seconds, Lenis expects ms).
   - Call `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.lagSmoothing(0)`.
   - Remove the ticker callback on unmount.
   - This matches the official Lenis README (https://github.com/darkroomengineering/lenis).
3. **Separate responsibilities:** pin the outer `section`; animate (tilt) the inner `.container`. This avoids transform/pin conflicts.
4. **Scrubbed tweens use `ease: 'none'`** so motion tracks the finger or wheel instead of "drifting".
5. **Pin late for tall sections:**
   - `start: 'bottom bottom'`, `end: 'bottom top'`, `pin: true`, `pinSpacing: false`.
   - A tall section scrolls normally until its content has been seen, then pins while the next one slides over.
   - The presenter says this avoids the "slide-deck" feel.
   - Skip pinning on the last section.
6. Sections get `overflow: hidden`; the animated container gets `will-change: transform` and `transform-origin: bottom left`. On small screens, columns stack and tall sections shrink.

**Y2, Codegrid: SplitText marquee titles.** It recreates a type effect from a site the presenter says was SOTD in July (likely 2025; telescope.fyi [U]).

1. Split each H1 into chars with SplitText (`type: 'chars'`, a class on each char). Each char is `inline-block` with `will-change: transform`.
2. **Alternate start offsets.** Even chars start above, odd chars start below, which gives a wave.
3. One ScrollTrigger per title (`start: 'top bottom'`, `end` slightly above the top, `scrub: true`).
   - In `onUpdate`, the container slides on x from ±100% to 0.
   - Each char's y progress is computed with a stagger formula: a base delay plus a per-char window, clamped 0–1.
   - Direction alternates between titles for rhythm.
4. Below 1000 px, reduce size and reset letter-spacing to 0 to keep it readable.
5. Lenis's `scroll` event feeds `ScrollTrigger.update`.

**Y3, BONT: what juries actually reward.**

1. **Few ingredients:**
   - 1–2 proven typefaces.
   - 2–3 solid colours.
   - **Few, very distinct hierarchy levels** (2–4).
   - Clean assets in one consistent style.
2. **Typography:**
   - One big "hooking" title of **1–5 words**, with small text next to it for depth and contrast.
   - Big jumps between levels.
   - The face matters less than how it is used. His examples won with Helvetica.
3. **Composition:**
   - Use a visible grid whose edges repeat.
   - Use the full canvas (push elements to the edges).
   - **Vary the image : text : colour ratio** from section to section so the page never goes text-image-text-image.
4. **Animation, in three families:**
   - (a) how elements arrive on load: one *big* thing moves at the start;
   - (b) how they behave on scroll: small, detailed;
   - (c) micro-interactions on hover/buttons.
   - **Don't animate everything.** Leave the text still while the video moves, because animation is hierarchy.
5. **Art direction: do what is right for the brand, not what is trendy.** His story: a client's yellow brand was nearly redesigned in a fashionable neon that had nothing to do with it.

**Y4, Lytbox: art vs. conversion.**
- Many award sites load slowly, are hard to read, and do not say what the business does. He scrolled one for about 10 s without learning its purpose.
- The practical site converts because it is fast, readable, has an obvious next step, and is easy to update.
- **The middle ground wins:** high-level design with a clear offer, clear benefits and a clear CTA. Every effect needs a purpose.
- Accessibility is usually sacrificed on "works of art".

**Cross-check with written sources (performance):**
- **Immersive Garden:** KTX2 texture compression, gltf-transform, channel packing [CS].
- **Lando:** lazy-load and asset optimisation [CS].
- **Mat Voyce:** lazy-load/preload, compression, choosing GIF vs Lottie per asset, JS optimisation for slow networks [CS].
- **Kononenko:** one GSAP ticker for tweens + scroll + WebGL; interruptible transitions; load time was the biggest challenge [2nd].
- **A juror's test protocol** (hontran.dev, interested source):
  - Mentally remove motion and judge the static frames.
  - Throttle CPU 4× + Fast 3G.
  - Study the transitions.
  - Test the `prefers-reduced-motion` path.
  - Hold about 60 fps on mid-range phones.

---

## PART 3: Synthesis for Direkt

### 3.0 Ground rules that every effect below obeys

- **Motion grammar: "three vectors".** Things move only horizontally (0°), vertically (90°) or **up-right at 45°**, which is the direction of the logo arrow. There are no rotations-for-fun, no floating blobs and no bouncy springs on content.
  - Lines draw with linear easing, because a straight line at constant speed reads as "direct".
  - Arrivals use one strong ease-out, such as `expo.out` / `power4.out`.
- **Two libraries, clean split:**
  - **GSAP** owns anything tied to scroll position or a timeline: ScrollTrigger, SplitText, DrawSVG, Flip. All GSAP plugins are free, including commercial use, since 3.13 (https://gsap.com/blog/3-13/).
  - **Motion** (`motion/react`) owns component state: hover, toggles, accordions, layout changes, `AnimatePresence`, springs.
  - Never animate the same element with both.
- **Lenis** is set up exactly as in Y1. Native touch scrolling stays on: `syncTouch` is off by default. Lenis is not initialised when `prefers-reduced-motion: reduce`. Nested scroll areas such as the form and modals get `data-lenis-prevent`. Use `anchors: true` for in-page links (Lenis README).
- **Reduced motion** is handled in three places:
  - `gsap.matchMedia()` with a `reduceMotion` condition;
  - `<MotionConfig reducedMotion="user">`, which turns off transform and layout animations but keeps opacity and colour (https://motion.dev/docs/react-accessibility);
  - CSS `@media (prefers-reduced-motion: reduce)`.
  - Add a visible **"Motion: on/off" toggle in the footer**, a courtesy towards WCAG 2.3.3 (AAA).
- **Content is never hidden waiting for JS.** SSR renders the final state. JS sets the "from" state only after hydration and only when motion is allowed. CSS scroll-driven animations (`animation-timeline: view()`) are used only inside `@supports`:
  - Chrome and Edge 115+ and Safari 26+ support them.
  - caniuse lists Firefox at version 160, which is probably not yet stable as of Oct 2026 (https://caniuse.com/mdn-css_properties_animation-timeline_view).
- **Mona Sans:**
  - Axes are **wght 200–900, wdth 75–125** (plus slant in some builds; verify in our font files) (https://github.blog/news-insights/company-news/introducing-mona-sans-and-hubot-sans/).
  - There is **no grade axis**, so animating weight or width **reflows text** and is CPU-paint work, not GPU (https://valhead.com/2020/11/15/animating-variable-fonts-with-css/).
  - So animate axes only on short display lines in containers with reserved width (`contain: layout`), pause off-screen, and never on body copy.
  - Load the font with `next/font/local`.
  - Use SplitText only after `document.fonts.ready`, or with `autoSplit: true`. Keep `aria: 'auto'`, which puts an aria-label on the parent and hides the char spans. Use `aria: 'none'` plus a screen-reader copy for headings that contain links (https://gsap.com/docs/v3/Plugins/SplitText/).
- **"Not AI-looking" checklist:**
  - no purple/teal gradients;
  - no glassmorphism cards;
  - no icon grids;
  - no sparkle or emoji;
  - **no identical fade-up on every block**, the most recognisable "AI landing page" tell, called out in one of the search results;
  - real copy, real faces (when available), visible prices, labelled samples.
- **Arrow glyph:** check that Mona Sans contains ↗ (U+2197) and ↘. If not, draw the arrow as an SVG matching the logo tile. Do not mix glyph sources.
- **Performance budget (Core Web Vitals "good" at p75):** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (https://web.dev/articles/vitals).
  - The hero LCP element must be the **H1 text**, not a canvas or video.
  - WebGL loads after first paint and idle, through `next/dynamic` with `ssr: false`.

### 3a) Ranked interaction menu (18)

Ranking = (brand fit × conversion safety × wow) ÷ cost. Difficulty: S = under 1 day, M = 1–3 days, L = 4+ days for one developer.

**Section → effect map (quick view):**

| Section | Effects |
|---|---|
| Header | #4 Arrow CTA, #17 Smart header |
| Hero | #2 Kinetic width headline, #1 line start, #18 optional signal field |
| Channel logo strip | #13 Channel ticker |
| Strike-through manifesto | #3 Strike-through |
| Services | #9 Channel switcher, #16 before/after lens (concepts) |
| Market statistics | #11 Odometer stats |
| 3-step process | #5 Handoff stack, #1 line nodes |
| Industries list | #10 Width-axis index |
| Sample monthly report | #6 Report assembles |
| Health-check teaser | #7 Mini check |
| Packages | #12 Package morph |
| FAQ | #15 Arrow accordion |
| Final CTA + form | #14 Line arrives, #1 line end |
| Footer | #8a Wordmark stretch |
| Page transitions | #8b Diagonal orange-tile wipe (shares one system with the footer) |

---

**#1. The Direct Line (scroll-drawn spine)**
- **What it does:** a single 2 px signal-orange line starts under the hero CTA and draws itself down the page as you scroll. It runs only vertically and horizontally, turning at **hard 90° corners**, never curving. It passes *through* the step numbers in the process, underlines the key manifesto line, and ends as the arrowhead on the submit button of the final form.
- **Placement:** hero → manifesto → process (nodes 01/02/03) → final CTA.
- **Why it fits:** it is literally the "straight line to the result". It also gives the page one continuous story, which is what juries call "a single continuous surface" (By-Kin is praised that way [2nd]).
- **Build:**
  - One inline SVG per section (not one giant page-long path, which breaks on resize).
  - `DrawSVGPlugin` (`drawSVG: '0% 0%' → '0% 100%'`) or `stroke-dashoffset`, with `ScrollTrigger` `scrub: true` and `ease: 'none'`.
  - Recompute on `ScrollTrigger.refresh()` and on resize via `gsap.matchMedia()`.
  - Section joins meet at fixed x-positions on the grid so the segments look like one line.
- **Difficulty:** M.
- **Perf / a11y:** stroke animation is paint-only and cheap. Use `aria-hidden="true"`, and avoid SVG filters.
- **Reduced motion / mobile:**
  - Reduced motion: the line is rendered fully drawn and static.
  - Mobile: a single vertical line in the left gutter (16 px), with nodes at each step and no horizontal runs.
- **References:** MindMarket "Path scroll with Rive animations" [Aw]; Kononenko scrubbed sections [2nd].

**#2. Kinetic width headline ("say it straight")**
- **What it does (on load):** the H1 is visible in its final state from first paint. After hydration, only the key phrase (for example the outcome words) animates. It snaps from **wdth 75 / wght 300 to wdth 125 / wght 800** along the horizontal vector in about 600 ms, so the words "stretch straight" to fill the measure.
- **On scroll:** as the hero leaves, the headline compresses back to wdth 75 (scrubbed).
- **Desktop hover:** each word bumps weight slightly with pointer proximity, like Exat's rings but with 2 rings, not 7.
- **Placement:** hero H1. The same system is reused in the manifesto and footer.
- **Why it fits:** Mona Sans's width axis *is* a horizontal line growing. It is "crazy" with zero imagery and zero icons.
- **Build:**
  - Use `next/font/local` with the variable file.
  - Use CSS `font-stretch` and `font-weight`, or `font-variation-settings: 'wdth' var(--w), 'wght' var(--g)` with the custom properties registered via `@property` so they interpolate.
  - Tween the variables with GSAP.
  - Use SplitText `type: 'words'` with `aria: 'auto'`.
  - Measure the widest state once and reserve that width so nothing reflows around it.
- **Difficulty:** M.
- **Perf / a11y:**
  - Axis animation reflows. Limit it to 3–6 words, run the load animation once, and stop the hover logic when out of view (IntersectionObserver).
  - Text stays real text.
- **Reduced motion / mobile:**
  - Reduced motion: the final weight and width appear instantly.
  - Mobile: load animation only, no hover; use a lower top wdth (110) so lines don't wrap.
- **References:** Exat (cursor rings, Design Space weight/width morph) [2nd/Aw]; Dropbox Brand Variable Type Explorer [Live]; Mat Voyce [CS]; BONT "one big hooking title of 1–5 words" (Y3).

**#3. Strike-through manifesto**
- **What it does:** 3–4 lines of "how marketing is usually sold here" are shown in ink. Examples: boosting posts with no plan, buying followers, reports you can't read, contracts you can't leave.
  - As each line reaches mid-viewport, an **orange rule draws left→right through it** (scrubbed).
  - The struck line drops to 40% opacity.
  - The Direkt replacement line slides in from the left on the same baseline.
  - The last line is never struck; the Direct Line (#1) underlines it instead.
- **Placement:** manifesto section, directly after the channel strip.
- **Why it fits:** "direct" means saying what you won't do. The strike is a horizontal line.
- **Build:**
  - Semantic `<del>` / `<ins>` (or `<s>` plus a visually hidden "Not:" prefix).
  - A pseudo-element or SVG line uses `scaleX` 0→1 with `transform-origin: left`, driven by ScrollTrigger `scrub`.
  - SplitText `type: 'lines'` with `mask: 'lines'` for the replacement reveal.
- **Difficulty:** S.
- **Perf / a11y:** transforms only. Screen readers hear "deleted… inserted…" or the hidden prefix.
- **Reduced motion / mobile:**
  - Reduced motion: lines are pre-struck and the replacements visible.
  - Mobile: plays once per line on enter (not scrubbed), so a fast thumb-flick doesn't half-strike text.
- **References:** Kononenko SplitText reveals [2nd]; Codegrid Y2 (scroll-linked text); BONT "animate what matters" (Y3).

**#4. Arrow CTA (magnetic + arrow swap)**
- **What it does:** primary buttons ("Free audit ↗") carry the brand tile and arrow.
  - On hover or focus, the arrow **exits up-right at 45° and a new one enters from bottom-left**. This is the only motion.
  - On desktop, the button is mildly magnetic (max 6 px pull).
  - On press, it depresses by 1 px.
  - A secondary text link ("See packages ↘") uses the down-right arrow to signal an on-page jump.
- **Placement:** header, hero, after the proof blocks, packages, final CTA.
- **Why it fits:** the logo *is* this arrow, and the CTA keeps saying "next step".
- **Build:**
  - The arrow swap is pure CSS (two stacked SVGs in an overflow-hidden tile; `translate` on `:hover`/`:focus-visible`).
  - The magnetism uses Motion `useMotionValue` + `useSpring`, only under `@media (hover:hover) and (pointer:fine)`.
- **Difficulty:** S.
- **Perf / a11y:** focus-visible gets the same animation as hover. Use a 48–56 px tap height (Malewicz advice in `research_youtube.md`).
- **Reduced motion / mobile:** reduced motion gets a colour change only; mobile has no magnetism.
- **References:** PX PUSH "Get Started ↗ / View Pricing ↗" [Live]; Terminal three header CTAs [Live]; Lama Lama "Start a project" [Live].

**#5. Process "handoff stack" (3 steps)**
- **What it does:**
  - Each step card (01 Audit → 02 Plan & launch → 03 Report & improve) enters with a **slight 3–4° tilt anchored bottom-left**, which straightens to 0° as it settles.
  - The card pins once its content is fully read, and the next step slides over it.
  - Step numbers sit on the Direct Line (#1).
- **Placement:** 3-step process.
- **Why it fits:** it is a sequence that hands off cleanly, one thing at a time, with no slideshow.
- **Build:** exactly Y1:
  - outer section pinned with `start: 'bottom bottom'`, `end: 'bottom top'`, `pinSpacing: false`;
  - inner container rotation scrubbed with `ease: 'none'`;
  - the last card is not pinned.
- **Difficulty:** M.
- **Perf / a11y:** transforms only; DOM order equals visual order; each card has a real heading.
- **Reduced motion / mobile:**
  - `gsap.matchMedia` turns pinning off under 768 px and for reduced motion.
  - The fallback is a plain stacked list with CSS `position: sticky` on the step numbers.
- **References:** Codegrid Y1 recreation of a SOTD site; MindMarket "Cards stack on scroll" [Aw]; Terminal 3-step [Live].

**#6. Sample monthly report "assembles itself"**
- **What it does:** a realistic one-page report card labelled **"SAMPLE: illustrative data"** builds as it enters:
  - the KPI tiles' numbers roll (see #11);
  - the line chart draws left→right as **straight polyline segments**;
  - 2–3 annotations appear with leader lines ("Reels outperformed carousels → we shifted budget").
- **Toggle:** "Month 1 / Month 3" morphs the chart and annotations. A "What you get every month" checklist sits alongside.
- **Placement:** sample monthly report.
- **Why it fits:** it is proof of *method*, not of results, which is honest for a new agency (`research_web.md` 4.2 #4). Annotations are direct, plain-language explanations.
- **Build:**
  - SVG chart (not canvas), so it is accessible and crisp.
  - DrawSVG / `stroke-dashoffset` for lines.
  - Motion `layout` + `AnimatePresence` for the month toggle.
  - A visually hidden `<table>` with the same data.
  - Trigger once on enter.
- **Difficulty:** M.
- **Perf / a11y:** light. The toggle is a real `<button aria-pressed>`.
- **Reduced motion / mobile:**
  - Reduced motion: shown in final state.
  - Mobile: KPI tiles in 2 columns, chart full-width with horizontal swipe disabled; tap the toggle.
- **References:** Anime.js live demos and bundle-size proof [Live]; Dropbox "interactive playground" guidelines [CS]; Terminal calculator [Live].

**#7. Health-check teaser (3-question mini check)**
- **What it does:**
  - Three yes/no questions inline, for example "Do you know your cost per message?". Each tap advances a **straight progress bar** (not a ring).
  - The result shows a score with one specific next step and the CTA "Get the full 10-question check ↗".
  - The answers carry into the full health-check page via URL state (no personal data in the URL).
- **Placement:** health-check teaser, mid-page, after the report.
- **Why it fits:** it is direct and immediately useful, a conversion device that also demonstrates expertise (Priestley scorecard in `research_youtube.md` T11).
- **Build:**
  - React state + Motion for the bar (`scaleX`) and the result swap.
  - Native `<fieldset>`/`<legend>` + radio buttons styled as large segmented controls.
  - `aria-live="polite"` on the result.
- **Difficulty:** S.
- **Perf / a11y:** trivial cost; fully keyboard-operable.
- **Reduced motion / mobile:** the bar jumps instead of easing; 56 px segmented buttons on mobile.
- **References:** Terminal "Yard Efficiency Calculator" with email capture [Live].

**#8. Footer wordmark stretch + diagonal tile page transition (one system)**

*(a) Footer:*
- The giant "DIREKT" wordmark, sized to the viewport width, sits at wdth 75 and **stretches to wdth 125 to touch both edges** as you reach the end (scrubbed).
- The orange arrow tile sits at the line's end.
- Desktop hover gives a subtle per-letter weight bump.
- Small print stays static: address, company registration number (e.g. Albania's NIPT, if Direkt has one), hours, language switch, the Motion on/off toggle.

*(b) Page transitions:*
- On internal navigation, the **orange tile scales up-right from the clicked arrow** and covers the viewport diagonally (`clip-path` polygon), then uncovers the new page.
- Kononenko-style two tiers: the **wipe only for main pages** (Home ↔ Services ↔ Packages ↔ Audit). A **150 ms crossfade** for everything else (legal, FAQ anchors).
- Total ≤ 600 ms and interruptible. Back/forward and scroll restoration must work.

*Common details:*
- **Placement:** footer; route changes.
- **Why it fits:** the brand tile literally carries you to the next page. The footer ends the line.
- **Build:**
  - Footer: GSAP ScrollTrigger scrub on the `--wdth` custom property.
  - Transitions: Next.js 16 `experimental.viewTransition: true` + React `<ViewTransition>`, which is still experimental in React 19.x (https://www.digitalapplied.com/blog/react-19-2-view-transitions-animate-navigation-nextjs-16). Style with `::view-transition-old/new(root)` keyframes.
  - Where the View Transitions API is unsupported, navigate instantly. Don't fake it with a JS overlay that blocks clicks.
- **Difficulty:** footer S; transitions M.
- **Perf / a11y:**
  - Move focus to the new page's H1 after navigation.
  - Don't run the wipe on the first load (no intro loader).
- **Reduced motion / mobile:** reduced motion gets a crossfade or nothing; mobile keeps the wipe, but 400 ms.
- **References:** Kononenko crossfade vs wipe [2nd]; Immersive Garden menu transition [Aw]; Oryzo "Footer Interactive Particles" [Aw]; Exat [2nd].

**#9. Services "channel switcher"**
- **What it does:** five services shown as **tabs**: Social · Paid ads · Content & video · Branding · Websites.
  - Switching slides the content panel horizontally, in the direction of travel.
  - Each panel has the outcome headline, the deliverables list, a from-price, and a **vertical 9:16 phone-frame video** of a labelled sample/concept (muted, plays in view, with a pause control).
  - The active tab indicator is a straight orange bar that slides under the tab.
- **Placement:** services.
- **Why it fits:** visitors pick their channel directly, which avoids an 11-card grid (`research_web.md` 3.6).
- **Build:**
  - WAI-ARIA tabs pattern with roving tabindex and arrow keys.
  - Motion `layoutId` for the indicator; `AnimatePresence` with x-direction.
  - `<video playsInline muted loop preload="none">` with poster; IntersectionObserver to play/pause.
- **Difficulty:** S–M.
- **Perf / a11y:** posters are AVIF/WebP; video is lazy; captions where speech appears; a visible pause button (WCAG 2.2.2).
- **Reduced motion / mobile:**
  - Reduced motion: tabs switch instantly and videos don't autoplay.
  - Mobile: tabs become a horizontally scrollable chip row; panels stack.
- **References:** Terminal tabbed platform [Live]; Lama Lama service pillars with +/- [Live]; Sociallyin phone-frame idiom (`research_web.md`).

**#10. Industries index (width-axis rows)**
- **What it does:** industries listed as a big typographic index (Restaurants & cafés / Clinics & dental / Real estate / Retail / Hotels & tourism / Education / Beauty …).
  - On hover or focus, the row **stretches from wdth 100 to 115**, an orange ↗ slides in from the left on the baseline, and a one-line "what we'd do first" appears.
  - Optionally, a small labelled concept thumbnail follows the cursor *within the list area only*.
- **Placement:** industries list.
- **Why it fits:** each row is a straight line to "is this for me?", the self-identification `research_youtube.md` recommends. No icons.
- **Build:**
  - CSS transitions on `font-stretch` (single short line, contained width).
  - Motion `useSpring` for the thumbnail follower.
  - Each row is a link or `<button aria-expanded>`.
- **Difficulty:** S.
- **Perf / a11y:** one row reflows at a time, which is acceptable. The follower is `aria-hidden`.
- **Reduced motion / mobile:**
  - Reduced motion: weight change only.
  - Mobile: tap expands an accordion row with the sentence and link; no follower.
- **References:** Exat Design Space hover morph [2nd]; Immersive Garden project list hover text [Live]; Malvah archive [Aw].

**#11. Market statistics "odometer + straight bars"**
- **What it does:** 3–4 sourced public stats (DataReportal 2026: Instagram ad reach 48.8% of Albania's population; Kosovo Instagram 682K, etc.).
  - Digits roll like an odometer in condensed Mona Sans (wdth 75, tabular figures).
  - A thin bar extends **straight right** to its value.
  - The source and date appear underneath each stat.
- **Placement:** market statistics.
- **Why it fits:** direct facts with sources. These are public market numbers, not invented agency stats.
- **Build:**
  - Motion `useMotionValue` + `animate` + `useTransform` to round, or GSAP `snap`.
  - `font-variant-numeric: tabular-nums` (no jitter).
  - The final number is in the DOM text; the animating clone is `aria-hidden`. Trigger once.
- **Difficulty:** S.
- **Perf / a11y:** negligible.
- **Reduced motion / mobile:** reduced motion shows final numbers; mobile stacks the stats.
- **References:** Terminal stats band [Live]; Anime.js numbers-as-proof [Live].

**#12. Packages: honest comparison that morphs**
- **What it does:** 3 packages with deliverable counts and from-prices; ad spend is shown as separate (`research_web.md` 5.2).
  - Selecting a package expands its full deliverables list **in place** (GSAP Flip, or Motion `layout`), and the others compress.
  - An optional billing/term toggle rolls the price digits (#11 technique).
  - The recommended tier carries the orange tile, not a gaudy badge.
  - A "Compare all" button opens a real `<table>`.
- **Placement:** packages.
- **Why it fits:** prices shown up front, with nothing hidden.
- **Build:** GSAP `Flip.getState` → state change → `Flip.from`, or Motion `layout`. The table uses semantic `<th scope>`.
- **Difficulty:** S–M.
- **Perf / a11y:** Flip uses transforms. The expanded state is `aria-expanded`.
- **Reduced motion / mobile:**
  - Reduced motion: instant expand.
  - Mobile: cards stack, the recommended one first, and the comparison table scrolls horizontally inside its own `data-lenis-prevent` container.
- **References:** PX PUSH visible plans with "Popular" and struck old price [Live]; LYFE/Another tiers (`research_web.md`).

**#13. Channel ticker (scroll-velocity, pausable)**
- **What it does:** the channel strip names the platforms Direkt works on, as **typographic words**, not logos or icons: Instagram · TikTok · Facebook · Google Ads · YouTube · Viber · WhatsApp · LinkedIn.
  - It drifts horizontally. Scroll velocity speeds it up, and scroll direction flips it.
  - It **pauses on hover/focus and has a visible pause button**.
- **Placement:** channel strip under the hero.
- **Why it fits:** a horizontal vector, and "we go where your customers are" said in one line.
- **Build:**
  - The GSAP `horizontalLoop` helper, or a CSS keyframe loop.
  - `ScrollTrigger.create({ onUpdate: self => tl.timeScale(...) })` using `self.getVelocity()`, clamped.
  - Duplicate the content with `aria-hidden` on the copy.
- **Difficulty:** S.
- **Perf / a11y:**
  - **WCAG 2.2.2 (Level A)** requires pause/stop/hide for auto-moving content lasting more than 5 s alongside other content (https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).
  - Stop when off-screen.
- **Reduced motion / mobile:**
  - Reduced motion: a static, wrapped row.
  - Mobile: slower base speed and no velocity coupling.
- **References:** Exat infinite marquees via Splide [2nd]; Codegrid Y2; Every Day ticker (`research_web.md`).

**#14. Final CTA: "the line arrives"**
- **What it does:**
  - The Direct Line (#1) enters the form from the left and **becomes the progress bar** across the 3–4 fields: name / business link / WhatsApp or Viber / goal.
  - The submit button is the arrow tile.
  - On success, the tile **flies up-right off-screen**, and the panel swaps to "What happens next" with the promised reply time.
  - WhatsApp/Viber/booking alternatives sit beside it.
- **Placement:** final CTA with form.
- **Why it fits:** the line literally ends at the conversion.
- **Build:**
  - A React Server Action or route handler.
  - Motion `AnimatePresence` for the success swap.
  - The progress segment uses `scaleX` from `validFieldCount / total`.
  - Inline validation on blur; labels always visible (no placeholder-only labels).
- **Difficulty:** S–M.
- **Perf / a11y:**
  - Errors are announced with `aria-live` and linked via `aria-describedby`.
  - Focus moves to the success heading.
  - The form has `data-lenis-prevent` if it ever scrolls internally.
- **Reduced motion / mobile:**
  - Reduced motion: no fly-out.
  - Mobile: single column, 56 px inputs, `inputmode="tel"` for phone, and the sticky bottom CTA hides when the form is in view.
- **References:** Terminal form with a "How can we help?" select [Live]; Lama Lama "Start a project" modal and calendar [Live].

**#15. FAQ arrow accordion**
- **What it does:** each question row has a ↗ that rotates to ↘ (90°) when opened, "pointing at the answer". The height eases open, and only one panel is open at a time on mobile.
- **Placement:** FAQ.
- **Why it fits:** direct answers to objections, with the arrow semantics kept consistent.
- **Build:**
  - Native `<details>`/`<summary>`.
  - Height animation via `interpolate-size: allow-keywords` / `::details-content` where supported. Otherwise Motion `AnimatePresence` with `height: 'auto'`.
  - FAQPage structured data only for visible Q&A.
- **Difficulty:** S.
- **Perf / a11y:** native semantics give keyboard and screen-reader support for free.
- **Reduced motion / mobile:** reduced motion opens instantly; otherwise identical on mobile.
- **References:** Terminal FAQ tabs [Live]; Lama Lama +/- expanders [Live].

**#16. Before/after lens on concept work**
- **What it does:** on the sample-work tiles, the image shows a typical "before" (a generic boosted post / messy feed, recreated and labelled). A rounded-square lens follows the cursor and reveals the Direkt concept beneath.
  - On touch, a **draggable vertical divider** replaces the lens.
  - Every tile is labelled "Concept, not a client".
- **Placement:** services panels or a sample-work row.
- **Why it fits:** shows *direct* improvement without claiming results. It echoes Lando's reveal in a 2D, cheap form.
- **Build:**
  - CSS `mask-image: radial-gradient(...)` or a rounded-rect mask, positioned by CSS variables updated from pointer events (rAF-throttled), with Motion `useSpring` smoothing.
  - The touch divider is an `<input type="range">` styled as a handle, which keeps it accessible.
- **Difficulty:** M.
- **Perf / a11y:** compositor-friendly. Alt text describes both states.
- **Reduced motion / mobile:** reduced motion shows a side-by-side before/after; mobile uses the range slider.
- **References:** Lando Norris liquid-mask reveal [2nd: three.js forum]; Frankie Fihn "side-by-side / bad vs good" proof (`research_youtube.md` T7).

**#17. Smart header + persistent CTA**
- **What it does:**
  - The header is 72 px at the top. It compresses to 56 px and hides on scroll down, and returns on scroll up.
  - "Free audit ↗" and the SQ/EN switch are always present when the header is visible.
  - On mobile, after the hero, a **bottom CTA bar** appears: Audit + WhatsApp/Viber. It hides near the final form.
- **Placement:** header / global.
- **Why it fits:** the next step is never more than one tap away (`research_web.md` 2.2).
- **Build:**
  - Motion `useScroll` + `useMotionValueEvent` to compare direction.
  - `scroll-padding-top` equal to the header height, so focused or anchored elements are not hidden. This relates to WCAG 2.2 "Focus Not Obscured (Minimum)" (2.4.11, AA).
- **Difficulty:** S.
- **Perf / a11y:** the header is in the DOM always; hide with transform, not `display`, while it remains reachable via keyboard focus.
- **Reduced motion / mobile:** reduced motion makes the header static (no hide/show).
- **References:** Terminal three-CTA header [Live]; PX PUSH "Get Started" in nav [Live].

**#18. Optional WebGL "signal field" hero background (the one "crazy" piece)**
- **What it does:** behind the H1 (never under the text block itself), a field of about 1,200–2,000 short ink line segments on paper.
  - Idle, they point in mixed directions ("noise").
  - The cursor's neighbourhood aligns them **up-right at 45°** in rings of influence.
  - Scrolling the hero aligns the whole field into one direction, which forms a giant arrow silhouette.
  - On the first move, a single orange segment leads.
- **Placement:** hero only. A faint static echo can be reused in the final CTA.
- **Why it fits:** "from noise to direction" is the brand idea as a system. It uses no icons and no stock 3D blobs.
- **Build:**
  - **OGL**, a minimal WebGL library chosen over Three.js for size: one instanced quad mesh, one draw call, angle computed in the vertex shader from the pointer uniform and `uScroll`.
  - The render loop runs on `gsap.ticker` (Kononenko's single-clock rule).
  - DPR capped at 1.5; pause on `visibilitychange` and when the hero is out of view.
  - Loaded via `next/dynamic` (`ssr: false`) after `requestIdleCallback`.
  - A static SVG poster of the "aligned arrow" is the server-rendered fallback and placeholder.
  - **Simpler alternative:** a Canvas 2D version (no shaders) is enough at about 1,000 segments.
- **Difficulty:** L (M for the Canvas 2D version).
- **Perf / a11y:**
  - Highest risk on the list. GPU on low-end Android; battery.
  - Must not delay LCP (the H1).
  - `aria-hidden`; no information carried.
- **Reduced motion / mobile:**
  - Reduced motion: the static aligned-arrow poster.
  - Mobile below 768 px or `navigator.hardwareConcurrency ≤ 4`: the poster, or a 300-segment Canvas 2D version reacting to tilt/scroll only.
- **References:** Exat cursor glyph field with concentric rings [2nd]; Lando cursor reveal [2nd]; Unseen ASCII liquid sim [Aw]; Immersive Garden KTX/compression discipline [CS].

**Not recommended (considered and dropped):**
- full scroll-scrubbed video/frame sequences ("product explosion"): heavy, and now a common AI-template look;
- horizontal-scroll sections on conversion pages;
- sound;
- a global custom cursor replacing the system cursor;
- a 3D logo spinning in the hero;
- an intro loader.

**Suggested build order** (best value first, and keeps the site shippable at every step):
1. #17, #4, #3, #2, #13, #15
2. #9, #11, #12, #14, #7
3. #1, #5, #6, #10
4. #8
5. #16
6. #18 last, and only if the performance budget still has room after the real content and video are in.

### 3b) Three art-direction concepts for "crazy but clear"

**Concept A: "Straight Line" (editorial engineering)**
- **Look:**
  - Warm paper background, ink type, **one signal-orange line that runs the whole site** (#1), visible hairline grid.
  - Numbered sections (Nº01–Nº09, as PX PUSH does).
  - Big Mona Sans headlines of 1–5 words (BONT rule), small precise labels in Mona Sans at wdth 75 / wght 500.
  - Photography: real people and real work only, cropped hard to the grid.
- **Motion:** the three-vector grammar. Everything draws, slides or snaps along 0°/90°/45°.
- **Crazy factor:** the choreography of the line plus kinetic width headlines (#2) in three places. The craziness is in precision, like a Swiss poster that moves.
- **Clarity:** very high. Light theme, conventional section order, visible prices.
- **References:** Kononenko (B/W minimal, SplitText), Terminal (sales structure inside an award site), We are Büro (Swiss grid), PX PUSH (numbering, ↗ CTAs).
- **Risk:** can feel austere if photography is weak. Mitigate with real vertical video in the services switcher.

**Concept B: "Stretch" (kinetic type poster)**
- **Look:**
  - Typography *is* the imagery. Huge Mona Sans with **extreme width contrast inside one line** (wdth 75 next to 125).
  - Full-bleed orange bands between sections.
  - Channel names and industries as giant type.
  - An Exat-style cursor glyph field instead of a hero picture.
- **Motion:** words stretch, compress and recombine on scroll; per-letter weight responds to the cursor.
- **Crazy factor:** maximal. The kind of site that gets SOTD for typography.
- **Clarity:** medium. Risk of a "type art" hero that fails the 5-second test, and reflow cost on low-end phones.
- **References:** Exat (Best UI 2025), Mat Voyce, Dropbox type explorer, The Line Studio red-orange, MindMarket colour confidence.
- **Risk:** accessibility and performance scores. This is exactly where Mat Voyce and Exat scored lowest.

**Concept C: "Signal Room" (live marketing instrument)**
- **Look:**
  - The site as a calm control panel for the client's marketing: tickers, readouts, the sample monthly report as a centrepiece, and the health check styled as a "scan".
  - Tabular numerals, thin rules, orange used only as the "signal light".
  - The WebGL signal field (#18) is the hero.
- **Motion:** data drawing in, numbers rolling, tabs switching like channels.
- **Crazy factor:** high-tech immersion.
- **Clarity:** high for the proof sections. But it drifts toward SaaS-dashboard clichés, and toward the dark-mode default the client did not ask for.
- **References:** Terminal (calculator, tabs), Anime.js (live demos), PX PUSH (a "department" machine metaphor), Unseen (timeline).
- **Risk:** can read as "a software product", not "people who'll run my Instagram". It could also look like the AI-dashboard aesthetic the client wants to avoid.

**Pick: A as the base, with B's kinetic type in exactly three moments (hero H1, manifesto, footer wordmark), plus C's proof devices (sample report #6, health check #7) as the interactive "toys".**
- A gives the client the professional, not-AI feel. It is light by default, keeps the conversion path intact, and has an ownable idea: the line *is* the brand.
- B's three moments supply the "crazy".
- C's devices give a new agency honest, interactive proof.
- The WebGL field (#18) is optional garnish, built last.

### 3c) What award sites do that hurts usability and conversion, and how the best avoid it

| # | Anti-pattern | Evidence | How the best avoid it / Direkt rule |
|---|---|---|---|
| 1 | **Long intro loaders / preloaders** | Lumos >30 s and Büro ~10 s in our earlier test (`research_web.md`); Malvah and Unseen list "preloader" / "loading sequence" as features [Aw]. Widely cited Google (Think with Google) stat: bounce probability +32% as mobile load goes 1 s → 3 s. I only saw it in secondary roundups (e.g. https://www.sitebuilderreport.com/website-speed-statistics); the original was not opened and its year is cited variously [2nd] | Kononenko made load time the main engineering effort [2nd]; Oryzo scores WPO 8.6 [Aw]. **Direkt: no intro loader.** SSR the hero; the H1 is the LCP; WebGL is lazy |
| 2 | **Scroll-jacking** (changed speed or direction, snap-scrolling) | NN/g: threatens user control, discoverability, efficiency and task success (https://www.nngroup.com/articles/scrolljacking-101/, 2023). Sam Crawford leaves such sites (`research_youtube.md` T9) | Lenis with default lerp is still wheel-driven; touch stays native (`syncTouch` off). **Pin late, pin short** (Y1). Never snap. Keyboard, Space and PageDown must work |
| 3 | **Art-first hero that doesn't say what you sell** | Lytbox scrolled about 10 s without learning a site's purpose (Y4). Immersive Garden's hero is just the brand line [Live] (fine for a famous studio, not for a new local agency) | Terminal: an outcome claim, logos and three CTAs right in an award site [Live]. **Direkt:** outcome H1 + who/where + "Free audit ↗" visible without motion |
| 4 | **Accessibility and SEO left last** | On 16 of 17 Awwwards dev breakdowns, the lowest sub-score was Accessibility or Semantics/SEO (e.g. Mat Voyce a11y 6.4; Exat SEO 6.6) [Aw] | SplitText `aria: 'auto'`; semantic headings, `<del>/<ins>`, `<details>`, real tables; focus-visible; a motion toggle. It is the cheapest way to *beat* SOTD sites on the Developer criteria |
| 5 | **Animating everything** (the "AI landing page" fade-up on every block) | BONT: animation is hierarchy, so leave the text still while the video moves (Y3) | One big move on load, small moves on scroll, micro-interactions on controls. Text blocks mostly static |
| 6 | **Hidden navigation** (hamburger-only on desktop; mega menus as spectacle) | Exat lists "Hamburger menu"; Mat Voyce a "Mega menu" [Aw] | Lama Lama and Terminal keep visible links + CTA [Live]. **Direkt:** 5–6 visible links + CTA + SQ/EN on desktop; hamburger only below 768 px |
| 7 | **Custom cursors replacing the system cursor; hover-only content** | Common on portfolio SOTDs (Mat Voyce custom cursor [CS]) | Cursor effects are additive (#4, #10, #16) and gated to `(hover:hover) and (pointer:fine)`. Every hover reveal has a focus and tap equivalent |
| 8 | **Heavy WebGL on phones** (heat, battery, jank) | Lando/Immersive Garden needed lazy-loading and KTX compression to stay fast [CS] | DPR cap, pause off-screen, poster fallback, idle-time init, and the device-capability gate (#18). The juror test: CPU 4× + Fast 3G |
| 9 | **Horizontal-scroll sections** | Unseen Wrapped is a horizontal one-pager [2nd] | Fine for a showcase; on a sales page it hides content and confuses trackpads. Direkt uses horizontal motion only for small components (ticker, tabs) |
| 10 | **Sound** | Büro's WebGL audio; Mat Voyce soundscapes [2nd/CS] | Off by default; Direkt uses none |
| 11 | **Auto-moving marquees without controls** | WCAG 2.2.2 (Level A): content that auto-moves for more than 5 s alongside other content needs pause/stop/hide (W3C link above) | Ticker #13 has a pause button, pauses on hover/focus, and is static under reduced motion |
| 12 | **Variable-font animation jank** | Axis animation reflows and can't be GPU-accelerated; long runs heat devices (valhead.com; Mona Sans has no grade axis) | Short display lines only, reserved width, run-once on load, IntersectionObserver pause (#2, #8, #10) |
| 13 | **Page transitions that block or break navigation** | Long wipes on every click; broken back button or scroll restoration | Kononenko: two tiers + **interruptible** transitions [2nd]. Direkt ≤ 600 ms, crossfade for minor pages, no transition on first load, focus to H1 |
| 14 | **Content hidden until JS runs** (opacity 0 by default) | Scroll-driven CSS animations aren't in stable Firefox yet; a site using them without a fallback shows invisible cards (caniuse; dev.to/csstools summaries) | Final state rendered on the server; the "from" state is applied only by JS or inside `@supports (animation-timeline: view())` |
| 15 | **Pricing and offer hidden behind interaction or calls** | Most agencies hide prices (`research_web.md` 2.7) | PX PUSH prints prices inside an award-winning site [Live]. Direkt shows from-prices and deliverables (#12) |
| 16 | **Style over brand fit** ("trendy, not right") | BONT's story of a yellow brand nearly redesigned in fashionable neon (Y3) | Orange, paper and ink come from the Direkt mark itself. No purple-teal gradients, glass or neon |

---

## Sources (all accessed 2026-10-05)

**Award listings**
- https://www.awwwards.com/websites/sites_of_the_month/
- https://www.awwwards.com/annual-awards/winners
- https://www.cssdesignawards.com/blog/2025-website-of-the-year-winners/430/

**Awwwards site pages**
- https://www.awwwards.com/sites/lando-norris
- https://www.awwwards.com/sites/dropbox-brand
- https://www.awwwards.com/sites/immersive-garden-website
- https://www.awwwards.com/sites/terminal-industries
- https://www.awwwards.com/sites/mindmarket
- https://www.awwwards.com/sites/lama-lama-2
- https://www.awwwards.com/sites/px-push
- https://www.awwwards.com/sites/kononenko-architectural-bureau
- https://www.awwwards.com/sites/exat-typeface
- https://www.awwwards.com/sites/mat-voyce
- https://www.awwwards.com/sites/uncommon-website
- https://www.awwwards.com/sites/oryzo-ai
- https://www.awwwards.com/sites/unseen-studio-2025-wrapped
- https://www.awwwards.com/sites/anime-js
- https://www.awwwards.com/sites/the-renaissance-edition
- https://www.awwwards.com/sites/floema
- https://www.awwwards.com/sites/son-daven
- https://www.awwwards.com/sites/thelinestudio-com
- https://www.awwwards.com/sites/malvah-studio
- https://www.awwwards.com/inspiration/menu-transition-immersive-garden-website

**CSSDA pages**
- https://www.cssdesignawards.com/sites/we-are-buro/47381/
- https://www.cssdesignawards.com/sites/terminal-industries/47847/
- https://www.cssdesignawards.com/wotm/exat-typeface/47246/

**Case studies and articles**
- https://www.awwwards.com/case-study-immersive-gardens-new-website.html
- https://www.awwwards.com/case-study-mat-voyce-designing-a-digital-home-for-a-kinetic-creative.html
- https://www.itsoffbrand.com/our-work/lando-norris
- https://www.rejouice.com/work/terminal-industries
- https://rive.app/blog/dropbox-launches-interactive-brand-guidelines-site-using-rive
- https://webdesignerdepot.com/dropbox-unveils-new-brand-identity-microsite/
- https://brand.dropbox.com/typography
- https://www.siteinspire.com/website/13010-dropbox-brand-guidelines
- https://abduzeedo.com/exat-variable-font-microsite
- https://discourse.threejs.org/t/how-to-recreate-this-liquid-blob-masking-cursor-effect-from-landonorris-com/87857
- https://www.hontran.dev/blog/best-award-winning-websites-2026 (juror's blog; the author is co-credited on Mat Voyce)
- Codrops (403 to fetch; used via search summaries only):
  - https://tympanus.net/codrops/2026/09/18/kononenko-architectural-bureau/
  - https://tympanus.net/codrops/2026/08/07/the-department-is-open-building-the-px-push-website/
  - https://tympanus.net/codrops/2026/04/10/the-exat-microsite-pushing-a-typography-showcase-to-new-creative-extremes/
  - https://tympanus.net/codrops/2026/09/16/house-of-yellow/

**Live sites read**
- https://terminal-industries.com
- https://pxpush.com/
- https://lamalama.com/
- https://immersive-g.com/
- https://animejs.com
- https://brand.dropbox.com/
- https://thelinestudio.com/

**Technical references**
- https://gsap.com/docs/v3/Plugins/SplitText/
- https://gsap.com/blog/3-13/
- https://github.com/darkroomengineering/lenis
- https://motion.dev/docs/react-accessibility
- https://www.digitalapplied.com/blog/react-19-2-view-transitions-animate-navigation-nextjs-16
- https://caniuse.com/mdn-css_properties_animation-timeline_view
- https://valhead.com/2020/11/15/animating-variable-fonts-with-css/
- https://github.blog/news-insights/company-news/introducing-mona-sans-and-hubot-sans/
- https://web.dev/articles/vitals
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- https://www.nngroup.com/articles/scrolljacking-101/
- https://www.sitebuilderreport.com/website-speed-statistics (secondary source for the Google bounce stat)

**YouTube (transcribed)**
- https://www.youtube.com/watch?v=Dt0LpwQn0eo
- https://www.youtube.com/watch?v=fHm0I23cUzw
- https://www.youtube.com/watch?v=9TUzpQujYHA
- https://www.youtube.com/watch?v=lxVVWKfLZz0
