import type { Locale } from "@/i18n/config";
import type { ServiceSlug } from "./services";
import type { ImageKey } from "./images";

/**
 * Blog articles (SEO). Each answers one question business owners in Albania and
 * Kosovo search for, and links to the matching service. Practical advice only:
 * no invented statistics, clients or results.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type PostContent = {
  title: string;
  /** Meta description, under 160 characters. */
  description: string;
  /** Short line for the feed. */
  excerpt: string;
  body: Block[];
};

export type Post = {
  slug: string;
  published: string;
  readMinutes: number;
  service: ServiceSlug;
  /** Header visual: a Direkt-branded mockup from the image registry. */
  media: ImageKey;
  content: Record<Locale, PostContent>;
};

export const posts: Post[] = [
  {
    slug: "boost-apo-fushate",
    published: "2026-11-30",
    readMinutes: 4,
    service: "paid-ads",
    media: "mockAds",
    content: {
      sq: {
        title: "Boost apo fushatë? Si të reklamoni në Facebook dhe Instagram pa humbur buxhetin",
        description:
          "Ndryshimi mes butonit Boost dhe një fushate në Meta, kur ia vlen secila dhe pesë hapa për reklama që sjellin mesazhe, jo vetëm pëlqime.",
        excerpt: "Butoni Boost është i shpejtë, por rrallë sjell klientë. Ja kur mjafton dhe kur ju duhet një fushatë e vërtetë.",
        body: [
          {
            type: "p",
            text: "Shumica e bizneseve e nisin reklamimin në Facebook dhe Instagram me butonin Boost nën një postim. Është i lehtë dhe kërkon dy minuta. Problemi është se Boost optimizon për ata që ka më lehtë t'i arrijë: njerëz që pëlqejnë, jo njerëz që blejnë.",
          },
          { type: "h2", text: "Çfarë bën butoni Boost" },
          {
            type: "p",
            text: "Boost e shfaq një postim ekzistues te më shumë njerëz. Zgjidhni një audiencë të përgjithshme, një buxhet dhe disa ditë. Nuk keni kontroll të plotë mbi vendet ku shfaqet reklama, nuk mund të testoni versione të ndryshme dhe matja ndalet te pëlqimet, komentet dhe klikimet.",
          },
          { type: "h2", text: "Çfarë shton një fushatë në Ads Manager" },
          {
            type: "ul",
            items: [
              "Një qëllim të qartë: mesazhe në WhatsApp ose Messenger, telefonata, vizita në website ose blerje.",
              "Audiencë të zgjedhur: qyteti, mosha, interesat dhe njerëzit që ju kanë vizituar tashmë.",
              "Disa versione reklame njëkohësisht, që buxheti të kalojë te ai që funksionon.",
              "Matje të vendosur saktë, që të dini sa ju kushton një mesazh ose një shitje.",
            ],
          },
          { type: "h2", text: "Kur mjafton Boost" },
          {
            type: "p",
            text: "Boost ka kuptim kur doni që një njoftim të shihet nga ndjekësit tuaj ekzistues, për shembull orari i ri ose një event i afërt. Për çdo gjë që duhet të sjellë klientë të rinj, ia vlen një fushatë.",
          },
          { type: "h2", text: "Pesë hapa për një fushatë që sjell mesazhe" },
          {
            type: "ol",
            items: [
              "Zgjidhni një qëllim të vetëm për fushatën, për shembull mesazhe në WhatsApp.",
              "Shkruani ofertën në një fjali: çfarë merr klienti, me çfarë çmimi dhe si porosit.",
              "Përgatitni dy ose tri video të shkurtra vertikale, me produktin ose shërbimin në tre sekondat e para.",
              "Vendosni një buxhet ditor të vogël për një javë testimi dhe mos e ndryshoni çdo ditë.",
              "Pas testit, mbani reklamën me koston më të ulët për mesazh dhe ndalni të tjerat.",
            ],
          },
          { type: "h2", text: "Si ta dini nëse po funksionon" },
          {
            type: "p",
            text: "Mos e gjykoni reklamën nga pëlqimet. Shikoni sa mesazhe, telefonata ose porosi erdhën dhe sa kushtoi secila. Nëse një mesazh ju kushton më pak se sa fitoni nga një klient i ri, fushata ia vlen. Nëse jo, ndryshoni ofertën ose videon para se të rrisni buxhetin.",
          },
        ],
      },
      en: {
        title: "Boost or campaign? How to advertise on Facebook and Instagram without wasting your budget",
        description:
          "The difference between the Boost button and a Meta campaign, when each one makes sense, and five steps to ads that bring messages, not just likes.",
        excerpt: "Boost is quick, but it rarely brings customers. Here is when it is enough and when you need a real campaign.",
        body: [
          {
            type: "p",
            text: "Most businesses start advertising on Facebook and Instagram with the Boost button under a post. It is easy and takes two minutes. The problem is that Boost optimises for the people easiest to reach: people who like, not people who buy.",
          },
          { type: "h2", text: "What the Boost button does" },
          {
            type: "p",
            text: "Boost shows an existing post to more people. You pick a broad audience, a budget and a few days. You do not fully control where the ad appears, you cannot test different versions, and tracking stops at likes, comments and clicks.",
          },
          { type: "h2", text: "What a campaign in Ads Manager adds" },
          {
            type: "ul",
            items: [
              "One clear goal: WhatsApp or Messenger messages, calls, website visits or purchases.",
              "A chosen audience: city, age, interests and people who already visited you.",
              "Several ad versions at once, so the budget moves to the one that works.",
              "Tracking set up correctly, so you know what a message or a sale costs you.",
            ],
          },
          { type: "h2", text: "When Boost is enough" },
          {
            type: "p",
            text: "Boost makes sense when you want your existing followers to see an announcement, such as new opening hours or an upcoming event. For anything that should bring new customers, a campaign is worth it.",
          },
          { type: "h2", text: "Five steps to a campaign that brings messages" },
          {
            type: "ol",
            items: [
              "Pick a single goal for the campaign, for example WhatsApp messages.",
              "Write the offer in one sentence: what the customer gets, at what price and how to order.",
              "Prepare two or three short vertical videos with the product or service in the first three seconds.",
              "Set a small daily budget for a one-week test and do not change it every day.",
              "After the test, keep the ad with the lowest cost per message and pause the rest.",
            ],
          },
          { type: "h2", text: "How to know it is working" },
          {
            type: "p",
            text: "Do not judge an ad by its likes. Look at how many messages, calls or orders came in and what each one cost. If a message costs less than what a new customer brings you, the campaign is worth it. If not, change the offer or the video before you raise the budget.",
          },
        ],
      },
    },
  },
  {
    slug: "profili-i-biznesit-ne-google",
    published: "2026-11-30",
    readMinutes: 5,
    service: "seo",
    media: "mockSeo",
    content: {
      sq: {
        title: "Profili i biznesit në Google: 8 hapa që sjellin telefonata",
        description:
          "Si ta plotësoni profilin e biznesit në Google (Google My Business) që klientët afër jush t'ju gjejnë në Maps dhe në kërkim: kategoria, oraret, fotot dhe vlerësimet.",
        excerpt: "Për një biznes lokal, profili në Google shpesh është vendi i parë ku ju gjen klienti. Ja si ta bëni të punojë.",
        body: [
          {
            type: "p",
            text: "Kur dikush kërkon një restorant, një klinikë dentare ose një dyqan afër tij, Google i tregon së pari bizneset në hartë. Ai profil, i quajtur dikur Google My Business, sot Google Business Profile, shpesh vendos nëse klienti ju telefonon juve apo konkurrentit.",
          },
          { type: "h2", text: "8 hapa për një profil që punon" },
          {
            type: "ol",
            items: [
              "Kërkoni dhe verifikoni profilin. Pa verifikim, ndryshimet tuaja nuk shfaqen gjithmonë.",
              "Zgjidhni kategorinë kryesore më të saktë, për shembull «Restorant peshku», jo vetëm «Restorant».",
              "Shkruani emrin, adresën dhe telefonin njësoj si në website dhe në rrjetet sociale.",
              "Plotësoni oraret, përfshirë festat, që askush të mos gjejë derën të mbyllur.",
              "Ngarkoni foto të vërteta: fasada, ambienti, produktet dhe ekipi, jo foto stock.",
              "Shtoni shërbimet ose produktet me përshkrime të shkurtra dhe çmime aty ku ka kuptim.",
              "Kërkojuni klientëve të kënaqur një vlerësim dhe përgjigjuni çdo vlerësimi, edhe atyre negativë.",
              "Publikoni postime për oferta dhe risi, që profili të duket aktiv.",
            ],
          },
          { type: "h2", text: "Gabimet më të shpeshta" },
          {
            type: "ul",
            items: [
              "Numri i telefonit ndryshon mes Google, Facebook dhe website-it.",
              "Kategori shumë e përgjithshme, që ju fut në garë me të gjithë.",
              "Vlerësime pa përgjigje, që i japin përshtypjen e një biznesi që nuk dëgjon.",
              "Foto të vjetra që nuk përputhen me atë që klienti gjen kur vjen.",
            ],
          },
          { type: "h2", text: "Si ta matni" },
          {
            type: "p",
            text: "Në panelin e profilit shihni sa njerëz ju telefonuan, kërkuan rrugën për te ju ose klikuan te website-i. Krahasojini këto numra çdo muaj. Nëse rriten pasi keni shtuar foto ose vlerësime, jeni në rrugën e duhur.",
          },
        ],
      },
      en: {
        title: "Your Google Business Profile: 8 steps that bring in calls",
        description:
          "How to complete your Google Business Profile so nearby customers find you on Maps and in search: category, hours, photos and reviews.",
        excerpt: "For a local business, Google is often the first place a customer finds you. Here is how to make the profile work.",
        body: [
          {
            type: "p",
            text: "When someone searches for a restaurant, a dental clinic or a shop near them, Google shows businesses on the map first. That profile, once called Google My Business and now Google Business Profile, often decides whether the customer calls you or a competitor.",
          },
          { type: "h2", text: "8 steps to a profile that works" },
          {
            type: "ol",
            items: [
              "Claim and verify the profile. Without verification your changes do not always show.",
              "Choose the most precise main category, for example «Seafood restaurant», not just «Restaurant».",
              "Write your name, address and phone exactly as on your website and social media.",
              "Fill in your hours, holidays included, so nobody finds the door closed.",
              "Upload real photos: the front, the space, the products and the team, not stock photos.",
              "Add services or products with short descriptions, and prices where it makes sense.",
              "Ask happy customers for a review and reply to every review, negative ones too.",
              "Publish posts for offers and news, so the profile looks active.",
            ],
          },
          { type: "h2", text: "The most common mistakes" },
          {
            type: "ul",
            items: [
              "The phone number differs between Google, Facebook and the website.",
              "A category so broad that you compete with everyone.",
              "Unanswered reviews, which look like a business that does not listen.",
              "Old photos that do not match what the customer finds when they arrive.",
            ],
          },
          { type: "h2", text: "How to measure it" },
          {
            type: "p",
            text: "In the profile dashboard you can see how many people called you, asked for directions or clicked through to your website. Compare these numbers every month. If they rise after you add photos or reviews, you are on the right track.",
          },
        ],
      },
    },
  },
  {
    slug: "plan-mujor-per-rrjetet-sociale",
    published: "2026-11-30",
    readMinutes: 4,
    service: "social-media",
    media: "mockCarousel",
    content: {
      sq: {
        title: "Plan mujor për rrjetet sociale: çfarë të postoni kur nuk keni kohë",
        description:
          "Një plan i thjeshtë mujor për Instagram, Facebook dhe TikTok për bizneset e vogla: katër lloje postimesh, një ditë xhirimi dhe si të matni çfarë funksionon.",
        excerpt: "Katër lloje postimesh, një ditë xhirimi në muaj dhe dy numra për t'i ndjekur. Kaq mjafton për të nisur.",
        body: [
          {
            type: "p",
            text: "Shumë biznese postojnë kur kanë kohë, pastaj heshtin për javë të tëra. Klientët e vënë re, dhe faqja duket e braktisur. Nuk ju duhet të postoni çdo ditë. Ju duhet një plan që e mbani.",
          },
          { type: "h2", text: "Katër lloje postimesh që mjaftojnë" },
          {
            type: "ul",
            items: [
              "Produkti ose shërbimi: çfarë shisni, për kë është dhe sa kushton.",
              "Prapaskena: si përgatitet porosia, si duket dita në biznes, kush punon aty.",
              "Pyetjet e klientëve: përgjigjuni në video pyetjeve që dëgjoni çdo ditë.",
              "Thirrja për veprim: një ofertë ose një arsye për të shkruar sot.",
            ],
          },
          { type: "h2", text: "Një ditë xhirimi për gjithë muajin" },
          {
            type: "p",
            text: "Në vend që të filmoni çdo ditë, caktoni një ditë në muaj. Përgatitni listën e pamjeve paraprakisht, xhironi produktet, ambientin dhe disa përgjigje të shkurtra, dhe ndajini në postime për katër javë. Kështu përmbajtja duket e njëtrajtshme dhe nuk ju merr kohë çdo ditë.",
          },
          { type: "h2", text: "Ritmi javor" },
          {
            type: "ol",
            items: [
              "E hënë: produkti ose shërbimi i javës.",
              "E mërkurë: një video e shkurtër prapaskene.",
              "E premte: përgjigje për një pyetje të klientëve ose ofertë për fundjavën.",
              "Çdo ditë: stories të shkurtra dhe përgjigje ndaj mesazheve.",
            ],
          },
          { type: "h2", text: "Çfarë të matni" },
          {
            type: "p",
            text: "Ndiqni dy numra: sa mesazhe ju erdhën nga rrjetet dhe cilat postime u ruajtën ose u ndanë më shumë. Pëlqimet tregojnë pak. Në fund të muajit, përsëritni llojin e postimit që solli më shumë mesazhe dhe hiqni atë që nuk solli asnjë.",
          },
        ],
      },
      en: {
        title: "A monthly social media plan: what to post when you have no time",
        description:
          "A simple monthly plan for Instagram, Facebook and TikTok for small businesses: four post types, one shoot day and how to measure what works.",
        excerpt: "Four post types, one shoot day a month and two numbers to follow. That is enough to start.",
        body: [
          {
            type: "p",
            text: "Many businesses post when they have time, then go quiet for weeks. Customers notice, and the page looks abandoned. You do not need to post every day. You need a plan you can keep.",
          },
          { type: "h2", text: "Four post types are enough" },
          {
            type: "ul",
            items: [
              "The product or service: what you sell, who it is for and what it costs.",
              "Behind the scenes: how an order is prepared, what a day looks like, who works there.",
              "Customer questions: answer on video the questions you hear every day.",
              "The call to action: an offer or a reason to message you today.",
            ],
          },
          { type: "h2", text: "One shoot day for the whole month" },
          {
            type: "p",
            text: "Instead of filming every day, set one day a month. Prepare the shot list in advance, film the products, the space and a few short answers, and split them into posts for four weeks. Your content looks consistent and does not eat your time every day.",
          },
          { type: "h2", text: "The weekly rhythm" },
          {
            type: "ol",
            items: [
              "Monday: the product or service of the week.",
              "Wednesday: a short behind-the-scenes video.",
              "Friday: an answer to a customer question or a weekend offer.",
              "Every day: short stories and replies to messages.",
            ],
          },
          { type: "h2", text: "What to measure" },
          {
            type: "p",
            text: "Follow two numbers: how many messages came from social media, and which posts were saved or shared most. Likes say little. At the end of the month, repeat the post type that brought the most messages and drop the one that brought none.",
          },
        ],
      },
    },
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
