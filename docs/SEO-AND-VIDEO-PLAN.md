# SEO and video plan (30 Nov 2026)

Two parts: what each page targets in search, and which stock clips each page needs.
Research notes: Albanian agencies and searchers spell the same things in several ways
("agjenci" and "agjensi" marketingu, "rrjete sociale" and "media sociale", "faqe interneti",
"uebfaqe" and "website"), people search prices directly ("Sa kushton një faqe interneti?"),
local SEO in Albanian revolves around the Google business profile ("Google My Business"),
and Kosovo readers often write in Gheg. Tirana alone lists dozens of web and marketing
agencies, so every page targets one specific phrase instead of "marketing" in general.

## 1. SEO per page

| Page | Main phrase (in title + H1 or first lines) | Variants used in copy / FAQ | Done in code |
|---|---|---|---|
| Home `/sq` | agjenci marketingu dixhital në Shqipëri dhe Kosovë | marketing dixhital, rrjete sociale, reklama, website | Visible line inside the H1, title, ProfessionalService JSON-LD |
| Services `/sq/services` | shërbime marketingu dixhital | all 8 service names | Albanian title, H2 per service tile |
| Marketing dixhital | agjenci marketingu dixhital | strategji, plan 90-ditor, raport mujor | seoTitle/seoDescription, 3 FAQs, Service + FAQPage + Breadcrumb JSON-LD |
| Rrjete sociale | menaxhim i rrjeteve sociale | menaxhim i mediave sociale, Instagram, Facebook, TikTok, "Sa kushton menaxhimi i rrjeteve sociale?" | 4 FAQs incl. the price question |
| Reklama | reklama në Facebook, Instagram dhe Google | sponsorizime, Boost, Meta Ads, Google Ads | 3 FAQs, blog article "Boost apo fushatë?" |
| Marketing produkti | marketing produkti, lançim produkti | dyqan online, foto produkti | 3 FAQs |
| Foto dhe video | foto produktesh dhe video për rrjete sociale | Reels, TikTok, xhirim | 3 FAQs |
| Web design | krijim faqe interneti, web design | website, landing page, "Sa kushton një faqe interneti?" | 4 FAQs incl. the price question |
| Branding | krijim logo, branding, identitet vizual | kartëvizita, paketim, menu | 3 FAQs |
| SEO | SEO lokale, Google My Business | profili i biznesit në Google, Google Maps, vlerësime | 3 FAQs, blog article on the Google profile |
| Packages | paketa mujore marketingu | sa kushton, buxheti i reklamave | No prices (client decision); FAQ |
| About | agjencia Direkt Marketing | Shqipëri, Kosovë, Tiranë | Profile page, local statement |
| Contact | kontakt, analizë falas | WhatsApp, Viber | ContactPage JSON-LD |
| Health check | vlerësim falas i marketingut | auditim, analizë | Quiz |
| Blog | blog marketing dixhital | the three article topics | Article JSON-LD, sitemap |

Still to do for SEO (needs the client):
- Real address, phone and NIPT in `src/content/site.ts` (NAP must match Google, Facebook and the site).
- Create and verify the Google Business Profile with the same details.
- One new blog article per month on a question customers actually ask.
- Real case studies when clients agree (one per service page).

## 2. Stock videos per page

Rules for every clip: no people (no faces, no bodies; hands only if approved), real camera
footage (no AI or 3D), slow camera movement, 6 to 10 seconds, muted. Sources with free
commercial licences: Pexels, Mixkit, Coverr, Pixabay. Keep the source URL for each file.

Until a clip exists, each slot shows a Direkt-branded mockup rendered from code
(`public/mockups`), so the site is complete without them. Hero frames 2 and 3 and the black
studio band already play Direkt-branded animations rendered from code (`scripts/mockups/anim.py`,
files in `public/videos`); a real stock clip can replace the studio band one.

| Page | Slot (videos.ts key) | What to find | Search terms | Save as |
|---|---|---|---|---|
| Home hero, frame 2 | `heroUnboxing` | Opened shipping box with printed material inside, slow push-in | "box packaging close up", "product box studio" | `/public/videos/hero-unboxing.mp4` |
| Home hero, frame 3 | `heroCamera` | Camera on a tripod recording a product, viewfinder visible | "camera tripod product", "dslr close up" | `/public/videos/hero-camera.mp4` |
| Home feed: Reel | `formatReel` | Phone on a gimbal or tripod filming a product, vertical | "smartphone tripod filming product" | `/public/videos/format-reel.mp4` |
| Home feed: Carousel | `formatCarousel` | Printed flyers, business cards, brochures, slow pan | "business cards print", "flyers table" | `/public/videos/format-carousel.mp4` |
| Home feed: Ad | `formatAd` | Ring light or softbox switching on in an empty studio | "studio light turning on", "ring light empty" | `/public/videos/format-ad.mp4` |
| Home black band | `studio` | Wide slow dolly past camera, softboxes and products on a set | "photo studio equipment", "stage lights turning on" | `/public/videos/studio.mp4` |
| Marketing dixhital | `svcDigitalMarketing` | Analytics dashboard on a monitor, slow push-in | "analytics dashboard screen" | `/public/videos/svc-digital-marketing.mp4` |
| Rrjete sociale | `svcSocialMedia` | Phone on a desk lighting up with notifications | "phone notifications desk" | `/public/videos/svc-social-media.mp4` |
| Reklama | `svcPaidAds` | Laptop with an ads dashboard and a rising chart | "laptop chart dashboard" | `/public/videos/svc-paid-ads.mp4` |
| Marketing produkti | `svcProductMarketing` | Product turning on a turntable in a light box | "product turntable studio", "rotating product" | `/public/videos/svc-product-marketing.mp4` |
| Foto dhe video | `svcContentVideo` | Lens focusing, camera recording on a tripod | "camera lens focus close up" | `/public/videos/svc-content-video.mp4` |
| Web design | `svcWebDesign` | Website scrolling on a laptop and phone on a desk | "website laptop screen scrolling" | `/public/videos/svc-web-design.mp4` |
| Branding | `svcBranding` | Printer printing business cards, colour swatches | "printing press business cards" | `/public/videos/svc-branding.mp4` |
| SEO | `svcSeo` | Map on a screen with a location pin | "map location pin screen" | `/public/videos/svc-seo.mp4` |

In place (1 Dec 2026): home black band (DSLR close-up), Marketing dixhital (marketing data HUD),
Rrjete sociale (phone on laptop), Foto dhe video (lens focus), About (city at dusk), Health check
(growth graph). All Mixkit, no people. Still open: Reklama, Marketing produkti, Web design,
Branding, SEO (their mockups show until a clip is added).

Candidates already found (check each for people before using):
- Mixkit, "Close shot on a DSLR camera": https://mixkit.co/free-stock-video/close-shot-on-a-dslr-camera-44076/ (hero frame 3 or content-video)
- Mixkit, "Stage lights turning on and off": https://mixkit.co/free-stock-video/stage-lights-turning-on-and-off-25473/ (studio band)
- Pexels, "Warehouse Storage with Stacked Cardboard Boxes": https://www.pexels.com/video/warehouse-storage-with-stacked-cardboard-boxes-37208839/ (product marketing)
- Pexels, "Close Up Video of Carton Box": https://www.pexels.com/video/close-up-video-of-carton-box-7464140/ (hero frame 2)

To add a clip: put the MP4 (H.264, under 3 MB) and a poster JPG in `public/videos`, then set
`mp4`, `poster` and `source` on its key in `src/content/videos.ts`. Encode with:
`ffmpeg -i in.mov -an -c:v libx264 -preset veryfast -crf 24 -vf scale=1920:-2 -movflags +faststart out.mp4`
