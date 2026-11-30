/**
 * English copy. The Albanian file (sq.ts) must match this shape exactly.
 * Placeholders in {braces} are filled with format() from "@/lib/format".
 *
 * Claims that describe how Direkt works (reply time, ownership, contract terms,
 * package contents) are draft copy for the client to confirm. See README.
 */
const en = {
  meta: {
    // Page titles for search results.
    pageTitles: {
      services: "Digital marketing services",
      packages: "Monthly marketing packages",
      check: "Free marketing health check",
      about: "About the Direkt Marketing agency",
      contact: "Contact and free audit",
      blog: "Digital marketing blog",
    },
    siteTitle: "Direkt Marketing | Digital marketing agency for Albania and Kosovo",
    titleTemplate: "%s | Direkt Marketing",
    description:
      "Social media, paid ads, content and websites for businesses in Albania and Kosovo. One team, clear monthly numbers, and a free audit to start.",
    ogTagline: "Straight to your next customer.",
  },

  nav: {
    homeTab: "Home",
    services: "Services",
    packages: "Packages",
    check: "Health check",
    about: "About",
    contact: "Contact",
    blog: "Blog",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    language: "Language",
    home: "Direkt Marketing home",
    main: "Main navigation",
  },

  cta: {
    audit: "Get a free audit",
    whatsapp: "Message us on WhatsApp",
    viber: "Message us on Viber",
    reassurance: "Free and without obligation. We reply within one working day.",
    packages: "See packages",
    check: "Take the 3-minute check",
    allServices: "All services",
    quote: "Ask for a quote",
  },

  home: {
    hero: {
      kicker: "Digital marketing agency in Albania and Kosovo",
      title: "Straight to your next customer.",
      titleLead: "Straight to your",
      titleTail: "next customer.",
      carousel: { pause: "Pause photos", play: "Play photos", show: "Show photo {n}" },
      sub: "Social media, ads, content and websites for businesses in Albania and Kosovo. One team, clear numbers every month.",
      story: {
        name: "direkt",
        segments: ["Digital marketing", "From the box to the camera", "Ready to post"],
        pause: "Pause video",
        play: "Play video",
        segment: "Part {n} of {total}",
      },
    },
    channels: {
      label: "Channels we plan, run and report on",
    },
    manifesto: {
      lines: [
        { from: "Template posts", to: "real photos and video of your business" },
        { from: "Boosted posts", to: "campaigns with one clear goal" },
        { from: "Reports full of likes", to: "messages, calls and bookings" },
        { from: "Days of waiting", to: "a direct line to your team" },
      ],
    },
    problem: {
      title: "Less noise. More customers.",
      sub: "What usually goes wrong, and what we do instead.",
      wrongLabel: "What usually happens",
      rightLabel: "What we do instead",
      rows: [
        {
          wrong: "Template posts that look the same as every other page.",
          right: "Photos and videos made in your business, with your products and your people.",
        },
        {
          wrong: "Boosted posts with no plan, hoping something happens.",
          right: "Ads with one clear goal, a set budget and tracking from click to customer.",
        },
        {
          wrong: "Reports full of likes and reach.",
          right: "A monthly report on messages, calls, bookings and what each one cost.",
        },
        {
          wrong: "Waiting days for an answer from the agency.",
          right: "A direct line to the people who run your marketing.",
        },
      ],
    },
    services: {
      title: "Eight services. One team that connects them.",
      sub: "Pick one, or let us run the whole thing. Every service is measured against the same goal: more customers.",
      indexLabel: "The eight services",
      more: "See everything included",
    },
    market: {
      title: "Your customers are already on their phones.",
      sub: "How many people social ads can reach today, according to DataReportal.",
      lockTitle: "Market notifications",
      stats: [
        {
          app: "Instagram · Albania",
          value: "1.35M",
          label: "people in Albania can be reached with Instagram ads",
          source: "DataReportal, Digital 2026: Albania (October 2025 data)",
          href: "https://datareportal.com/reports/digital-2026-albania",
        },
        {
          app: "TikTok · Albania",
          value: "1.23M",
          label: "adults in Albania can be reached with TikTok ads",
          source: "DataReportal, Digital 2026: Albania (October 2025 data)",
          href: "https://datareportal.com/reports/digital-2026-albania",
        },
        {
          app: "Facebook · Kosovo",
          value: "855K",
          label: "people in Kosovo can be reached with Facebook ads",
          source: "DataReportal, Digital 2026: Kosovo (October 2025 data)",
          href: "https://datareportal.com/reports/digital-2026-kosovo",
        },
      ],
      note: "Ad reach is the audience each platform reports to advertisers. It is not the same as a count of unique people.",
      newTab: "opens in a new tab",
    },
    process: {
      title: "Starting takes one conversation.",
      opener: "Hi. I want more customers from Instagram.",
      when: ["Day 1", "Week 1", "Every month"],
      steps: [
        {
          title: "Free audit",
          body: "We look at your social pages, ads, Google profile and website, then send you the three fixes that matter most. They are yours to keep, whether we work together or not.",
        },
        {
          title: "Plan and launch",
          body: "We agree on the goal, the budget and the content plan. Then we shoot, design, set up tracking and go live.",
        },
        {
          title: "Report and improve",
          body: "Every month you get the numbers in plain language: what it cost, what it brought in, and what we change next.",
        },
      ],
    },
    industries: {
      title: "Built for businesses that live on local customers.",
      sub: "We focus on the sectors where social media and Google decide who gets the visit.",
      items: [
        {
          id: "food",
          name: "Restaurants and cafés",
          body: "Dishes, menus and atmosphere people want to share, plus ads that fill the quiet days.",
        },
        {
          id: "beauty",
          name: "Beauty, clinics and wellness",
          body: "Content that builds trust, and a booking flow that turns messages into appointments.",
        },
        {
          id: "retail",
          name: "Shops and e-commerce",
          body: "Product content that sells, catalog ads, and offers timed to the season.",
        },
        {
          id: "realestate",
          name: "Real estate",
          body: "Listings presented properly, and leads qualified before they reach your agents.",
        },
        {
          id: "tourism",
          name: "Hotels and tourism",
          body: "Direct bookings from local, diaspora and foreign guests, in their own language.",
        },
        {
          id: "fitness",
          name: "Gyms and studios",
          body: "Trial offers, member stories and steady sign-ups all year, not only in January.",
        },
      ],
    },
    report: {
      title: "You will always know what your money did.",
      body: "One page, every month. What we spent, what it brought in, and what we change next. No numbers for show.",
      sampleLabel: "Example report. Illustrative numbers.",
      month: "September",
      business: "Café in Tirana",
      sheetTitle: "Monthly report",
      deltaNote: "Change compared with the previous month.",
      kpis: [
        { label: "Messages received", value: "184", delta: "+23%", good: true },
        { label: "Cost per message", value: "€1.42", delta: "−12%", good: true },
        { label: "Calls from Google profile", value: "61", delta: "+9%", good: true },
        { label: "Bookings tracked", value: "47", delta: "+15%", good: true },
      ],
      changedTitle: "What we changed",
      changed: [
        "Moved 30% of the budget to the two best-performing videos.",
        "Added a WhatsApp button to the Google profile.",
      ],
      nextTitle: "Next month",
      next: "Test a weekday lunch offer for offices nearby.",
    },
    check: {
      title: "How healthy is your marketing?",
      body: "Ten yes-or-no questions, three minutes, and a score with the fixes that matter most for your business. Free, and no email needed to see your result.",
    },
    packages: {
      title: "Clear packages. No surprises.",
      sub: "Monthly packages with everything written down. Ad budget is paid directly to the platforms, so you always see where it goes.",
    },
    faq: {
      title: "Questions before you start",
    },
    stories: {
      title: "Eight services. One team that connects them.",
      sub: "Tap a circle to see how each service works, in three short frames.",
      viewerLabel: "Service story: {name}",
      close: "Close",
      prev: "Previous frame",
      next: "Next frame",
      pause: "Pause",
      play: "Resume",
      problemLabel: "What we often hear",
      includedLabel: "What we do",
      outcomeLabel: "What you get",
      open: "See the service",
    },
    formats: {
      title: "The formats we produce every month.",
      sub: "Reels, carousels and ads made for the phone, not for a presentation.",
      example: "Example",
      items: [
        {
          kind: "Reel",
          caption: "A 15-second Reel: the product, the price and how to order, in the first three seconds.",
        },
        {
          kind: "Carousel",
          caption: "A five-page carousel: what the customer gets, with the price and a message button.",
        },
        {
          kind: "Ad",
          caption: "A WhatsApp message ad with one goal and a set daily budget.",
        },
      ],
    },
    studio: {
      title: "From the box to the camera.",
      sub: "We photograph and film your products for social media, in the format each platform needs.",
      pause: "Pause video",
      play: "Play video",
    },
    final: {
      chatName: "direkt",
      chatStatus: "replies within one working day",
      greeting: "Hi! Send us your Instagram or website and we will send back a short audit.",
      title: "Let's find your next customer.",
      sub: "Send us your Instagram or website. Within one working day you get a short audit with the three fixes we would make first.",
    },
  },

  services: {
    pageTitle: "Services that work together.",
    pageSub:
      "Each service stands on its own. Together they cover the whole path from the first view to a paying customer.",
    includesTitle: "What is included",
    goodForTitle: "A good fit if",
    outcomeTitle: "What you get",
    otherTitle: "Other services",
    faqTitle: "Questions about this service",
    otherSub: "Services work best together. Tap one to see it.",
    items: {
      "digital-marketing": {
        name: "Digital marketing",
        story: "Digital marketing",
        short: "One strategy for social media, ads, Google and your website, with a goal you can measure.",
        seoTitle: "Digital marketing agency in Albania and Kosovo",
        seoDescription:
          "Digital marketing strategy for small and mid-size businesses: social media, Meta and Google ads, SEO and a monthly report with clear numbers.",
        problem:
          "We post, we boost now and then, we even have a website, but we don't know what actually brings customers.",
        intro:
          "Most businesses do not need more channels. They need one plan that connects them. We start from your goal, pick the channels worth paying for, and show you every month what each one brought in.",
        deliverables: [
          "A full audit of your online presence and your competitors",
          "A 90-day strategy with a goal, a budget and chosen channels",
          "The customer path: from a post or ad to a message, call or purchase",
          "Tracking set up correctly on your website, social media and WhatsApp",
          "Social media, ads, SEO and website coordinated as one",
          "A monthly report in plain language and a call about next steps",
        ],
        goodFor:
          "You do a bit of everything, but nobody holds the full picture and you cannot tell what works.",
        outcome:
          "A clear plan, channels that work together and one number you understand: what a new customer costs you.",
        faq: [
          {
            q: "What does digital marketing include for a small business?",
            a: "Everything that brings a customer from their phone to your door: social media, ads, your Google profile and your website. We plan them together so you never pay for channels that bring nothing.",
          },
          {
            q: "When do the first results show?",
            a: "Ads can bring messages in the first weeks, while social media and SEO build over months. The 90-day strategy writes down what we expect you to see and when.",
          },
          {
            q: "Do I need every service?",
            a: "No. After the audit we recommend only the channels that make sense for your business and budget. You can start with one and add more later.",
          },
        ],
      },
      "social-media": {
        name: "Social media management",
        story: "Social media",
        short: "A plan, content and community care for Instagram, Facebook and TikTok.",
        seoTitle: "Social media management: Instagram, Facebook, TikTok",
        seoDescription:
          "We run your business's Instagram, Facebook and TikTok: a monthly plan, posts, short videos, replies to messages and a monthly report.",
        problem:
          "We post when we have time, followers are not growing and messages go unanswered.",
        intro:
          "We run your pages as part of your business, because they are. A monthly plan, content that looks like you, and replies that do not keep customers waiting.",
        deliverables: [
          "A monthly content plan, approved by you before anything goes live",
          "Posts, carousels and stories designed for each platform",
          "Short videos for Reels and TikTok",
          "Replies to comments and messages on working days",
          "Profile clean-up: bio, highlights, links and contact buttons",
          "A monthly report on what worked and what changes next",
        ],
        goodFor:
          "You post irregularly, rely on templates, or have no time to answer messages.",
        outcome:
          "A page that looks active and trustworthy, and a steady flow of messages from people nearby.",
        faq: [
          {
            q: "How much does social media management cost?",
            a: "It depends on the number of platforms and the amount of content. The monthly packages spell out what is included, and we send you the price in writing after the free audit.",
          },
          {
            q: "How many posts do you publish a month?",
            a: "It depends on the package. The number of posts, videos and stories is written down in every package, and you approve the plan before anything goes live.",
          },
          {
            q: "Who creates the content?",
            a: "We plan, design and edit it. For real photos and videos of your business we organise shoots, so your page does not rely on stock photos.",
          },
          {
            q: "Which platforms do you work on?",
            a: "Mostly Instagram, Facebook and TikTok. We choose together where your customers are, and we do not push you onto platforms that bring you nothing.",
          },
        ],
      },
      "paid-ads": {
        name: "Paid ads",
        story: "Paid ads",
        short: "Meta, Google and TikTok campaigns with one goal, a set budget and real tracking.",
        seoTitle: "Facebook, Instagram, Google and TikTok ads",
        seoDescription:
          "Ad campaigns on Meta, Google and TikTok for businesses in Albania and Kosovo, with one clear goal, accurate tracking and a report on the cost of every result.",
        problem:
          "We have boosted posts and paid for it, but we have no idea whether a single customer came from it.",
        intro:
          "Boosting a post is not a strategy. We build campaigns around one goal at a time, track every message, call and sale we can, and move the budget to what works.",
        deliverables: [
          "Campaign strategy and budget plan",
          "Ad creative: images, videos and copy in Albanian and English",
          "Meta (Facebook and Instagram), Google Search and Maps, TikTok",
          "Pixel, conversion and WhatsApp tracking set up correctly",
          "Retargeting for people who already showed interest",
          "Weekly checks and a monthly report on cost per result",
        ],
        goodFor:
          "You are ready to put a monthly budget behind growth and want to know exactly what it returns.",
        outcome:
          "A predictable cost per message, call or sale, and a clear answer to the question: is it worth it?",
        faq: [
          {
            q: "Is the ad budget included in the price?",
            a: "No. You pay the ad budget directly to Meta, Google or TikTok. Our fee covers strategy, creative, setup and management, so every euro is visible in your own account.",
          },
          {
            q: "How much should I spend on ads?",
            a: "It depends on your goal and on what a customer is worth to your business. We propose a starting amount, test it, and raise it only when the numbers justify it.",
          },
          {
            q: "What is the difference between Boost and a campaign?",
            a: "Boost shows a post to more people. A campaign has a goal such as messages or calls, a chosen audience, several ad versions and tracking, so the budget goes to what brings customers.",
          },
        ],
      },
      "product-marketing": {
        name: "Product marketing",
        story: "Product marketing",
        short: "Positioning, photos, video and launch campaigns that make your product stand out and sell.",
        seoTitle: "Product marketing and new product launches",
        seoDescription:
          "We help businesses in Albania and Kosovo launch and sell products: positioning, product photography, video, product pages and ad campaigns.",
        problem:
          "We have a good product, but online it looks like everyone else's and people do not see why it is worth it.",
        intro:
          "A product sells when people quickly understand who it is for and why it is the best choice for them. We find that reason, show it with real photos and video, and take it to the right people with a launch plan.",
        deliverables: [
          "Positioning: who the product is for, what problem it solves and how it compares",
          "The core message and copy for social media, ads and the product page",
          "Product photos and short videos that show it in use",
          "A product page or landing page for online sales",
          "A launch plan with ads, posts and offers for the first weeks",
          "Sales tracking and weekly campaign improvements",
        ],
        goodFor:
          "You are launching a new product, selling online, or your product gets lost among competitors' offers.",
        outcome:
          "A product people understand in seconds, that looks trustworthy and has a clear plan to sell.",
        faq: [
          {
            q: "How is product marketing different from ads?",
            a: "Ads carry the message to people. Product marketing decides what that message is: who the product is for, why it is worth it and how to show it. Without that step even a large budget is spent badly.",
          },
          {
            q: "Do you photograph and film the product yourselves?",
            a: "Yes. We photograph and film your products in the formats each platform and your product page need.",
          },
          {
            q: "Do you work with online shops?",
            a: "Yes. We prepare the photos, copy and product pages for your online shop, and the campaigns that bring buyers to those pages.",
          },
        ],
      },
      "content-video": {
        name: "Photo and video production",
        story: "Photo and video",
        short: "Photo and video shoot days in your business, edited for every channel.",
        seoTitle: "Photo and video production for social media and ads",
        seoDescription:
          "Photos and video for your business: on-site shoots, product photography, Reels and TikToks edited with subtitles, ready for social media and ads.",
        problem:
          "Our photos come from a phone or the internet and do not show how good the business really is.",
        intro:
          "Customers trust what looks real. We come to your business, shoot your space, products and people, and edit everything for social media, ads and your website.",
        deliverables: [
          "Shoot planning: shot list, scripts and opening hooks",
          "On-site photo and video shoot days",
          "Short-form video editing with subtitles",
          "Product and menu photography",
          "Ad content in the formats each platform needs",
          "A library of your photos and videos that you keep",
        ],
        goodFor: "Your feed relies on stock photos, templates or AI images.",
        outcome:
          "Months of content that looks like your business, not like everyone else's.",
        faq: [
          {
            q: "Where do the shoots happen?",
            a: "Usually at your business, because customers want to see the real place. For products we can also shoot in a space with controlled light and background.",
          },
          {
            q: "Do you use stock photos or AI images?",
            a: "Not for your business. Customers trust what looks real, so we photograph and film your space, your products and your work.",
          },
          {
            q: "Who owns the photos and videos?",
            a: "You do. You receive a library of the edited photos and videos that you can use anywhere.",
          },
        ],
      },
      "web-design": {
        name: "Web design and websites",
        story: "Web design",
        short: "Fast websites and landing pages built to turn visits into enquiries.",
        seoTitle: "Website design and development in Albania",
        seoDescription:
          "We design and build fast, bilingual websites and landing pages made for phones and Google, that bring in calls and messages.",
        problem:
          "Our website is old, loads slowly on a phone and nobody contacts us through it.",
        intro:
          "Your ads and posts send people somewhere. We make sure that place loads fast, works on a phone, and makes it easy to call, message or book.",
        deliverables: [
          "Website or landing page design and build",
          "Bilingual pages in Albanian and English",
          "WhatsApp, call and booking buttons where people need them",
          "Google Business Profile and SEO basics",
          "Analytics and conversion tracking",
          "Hosting setup and handover, with training",
        ],
        goodFor:
          "You have no website, an outdated one, or ads that send people to a page that does not convert.",
        outcome:
          "A site that answers questions quickly and turns visitors into calls, messages and bookings.",
        faq: [
          {
            q: "How much does a website cost?",
            a: "It depends on the number of pages, languages and features such as bookings or an online shop. After a short conversation we send you a written quote with a fixed price, before we start.",
          },
          {
            q: "How long does a website take?",
            a: "It depends on the number of pages and the content. A landing page is ready sooner than a multi-page site. We write the exact timeline in the quote before we start.",
          },
          {
            q: "Will my website show up on Google?",
            a: "Every site is built with SEO basics: a title and description for each page, phone speed, a sitemap and a link to your Google profile. For more visits from search, see the SEO service.",
          },
          {
            q: "Can I update it myself after handover?",
            a: "Yes. At handover you get the access and the files, and we train you to change texts, photos and prices yourself.",
          },
        ],
      },
      branding: {
        name: "Branding and visual identity",
        story: "Branding",
        short: "Logo, colors, type and templates that make you recognisable everywhere.",
        seoTitle: "Branding, logo and visual identity for businesses",
        seoDescription:
          "We create logos, colors, type and templates for social media, menus and packaging, so your business is recognised instantly wherever it appears.",
        problem:
          "Our logo looks different everywhere and people do not recognise us from our posts.",
        intro:
          "A brand is what people remember after they scroll past. We build simple identities that work on a shopfront, a menu and a vertical video.",
        deliverables: [
          "Logo and logo variations",
          "Colors, type and a simple brand guide",
          "Social media templates",
          "Menus, flyers, signs and packaging",
          "Brand voice: how you speak in Albanian and English",
          "Organised files, handed over to you",
        ],
        goodFor:
          "You are starting out, rebranding, or your look changes with every designer.",
        outcome:
          "One consistent look, so every post, ad and sign builds the same brand.",
        faq: [
          {
            q: "What do I get from a branding project?",
            a: "Your logo and its variations, colors, type, a simple brand guide, social media templates and organised files for every use.",
          },
          {
            q: "Can you refresh the logo we already have?",
            a: "Yes. If people already know your logo, refreshing it is often better than replacing it. We decide together after the audit.",
          },
          {
            q: "Do you also design packaging and print?",
            a: "Yes: menus, flyers, business cards, signs and packaging, all in the same look as your social media.",
          },
        ],
      },
      seo: {
        name: "SEO and Google Business",
        story: "SEO and Google",
        short: "So your business is found on Google and Maps when someone nearby searches for what you offer.",
        seoTitle: "Local SEO and Google Business Profile for businesses",
        seoDescription:
          "Local SEO in Albania and Kosovo: your Google Maps profile, reviews, a fast website and articles that put you in front of customers when they search.",
        problem: "When we search for ourselves on Google, our competitors show up first.",
        intro:
          "When someone looks for a restaurant, a clinic or a shop near them, they choose from the ones they see first. We fix your Google profile, your website and your content, so you are there when people search.",
        deliverables: [
          "A complete Google Business Profile: categories, hours, photos and services",
          "A plan for more reviews and for replying to them",
          "Keyword research in Albanian and English",
          "Technical fixes: speed, titles, descriptions and sitemap",
          "Articles and pages that answer your customers' questions",
          "A monthly report: rankings, visits and calls from Google",
        ],
        goodFor:
          "Customers mostly find you through word of mouth and you want Google to bring more.",
        outcome:
          "More calls, direction requests and visits from people searching for exactly what you offer.",
        faq: [
          {
            q: "What is a Google Business Profile?",
            a: "It is your business profile that appears on Google Maps and next to search results, with hours, photos, reviews and a call button. For local businesses it is often the first place customers find you.",
          },
          {
            q: "When do SEO results show?",
            a: "Changes to your Google profile often show within a few weeks. Your website's search rankings grow more slowly, usually over several months.",
          },
          {
            q: "Do you guarantee the first spot on Google?",
            a: "No, and nobody can honestly guarantee it. We work on what affects rankings and show you every month how positions and calls are moving.",
          },
        ],
      },
    },
  },

  packages: {
    pageTitle: "Clear packages. Everything written down.",
    pageSub:
      "Monthly packages for businesses that want steady growth. Ad budget is separate and paid directly to the platforms.",
    priceOnRequest: "Price on request",
    from: "From",
    perMonth: "/month",
    recommended: "Recommended",
    items: {
      start: {
        name: "Start",
        for: "For businesses that need a consistent, professional presence.",
        features: [
          "Social media management on 2 platforms",
          "12 posts and stories per month",
          "Monthly content plan",
          "Replies to comments and messages on working days",
          "Monthly report",
        ],
      },
      growth: {
        name: "Growth",
        for: "For businesses ready to grow with content and ads together.",
        features: [
          "Everything in Start",
          "4 short videos per month",
          "Ads on Meta, plus Google or TikTok",
          "Conversion and WhatsApp tracking",
          "Monthly call to review results",
        ],
      },
      full: {
        name: "Full service",
        for: "For brands that want one team for content, ads and web.",
        features: [
          "Everything in Growth",
          "A monthly shoot day in your business",
          "Landing pages for campaigns",
          "Brand design support",
          "Priority support",
        ],
      },
    },
    adBudget:
      "Ad budget is not included. You pay the platforms directly, so every euro is visible in your own ad account.",
    customTitle: "Need one service only?",
    customBody:
      "Branding, a website or a single shoot day can be a project on its own. Tell us what you need and we will send a fixed quote.",
  },

  about: {
    title: "The name is the promise.",
    intro:
      "Direkt means direct. Direct answers, direct reporting, and a direct line to the people doing your marketing. We built the agency we would want to hire ourselves.",
    principlesTitle: "How we work",
    principles: [
      {
        title: "Straight answers",
        body: "If something is not working, you hear it from us first, together with the plan to fix it.",
      },
      {
        title: "Real content",
        body: "We photograph and film your business. No stock photos pretending to be you.",
      },
      {
        title: "Numbers you understand",
        body: "We report on messages, calls, bookings and sales, not on likes.",
      },
      {
        title: "Two languages, one voice",
        body: "Albanian and English, written by people, for customers at home and in the diaspora.",
      },
    ],
    marketTitle: "Made for Albania and Kosovo",
    marketBody:
      "We know how people here search, scroll and decide: WhatsApp before email, Instagram before websites, and a friend's recommendation before any ad. Our work starts from there.",
    facts: { services: "services", languages: "languages", countries: "countries" },
    servicesTitle: "What we do",
    teamTitle: "The team",
  },

  contact: {
    title: "Start with a free audit.",
    sub: "Send us your Instagram or website and the best way to reach you. You get a short audit with the three fixes we would make first.",
    directTitle: "Prefer to talk now?",
    whatsapp: "WhatsApp",
    viber: "Viber",
    email: "Email",
    phone: "Phone",
    hoursTitle: "Working hours",
    hours: "Monday to Friday, 9:00 to 18:00",
    locationTitle: "Where to find us",
    nextTitle: "What happens next",
    next: [
      "We look at your pages, ads and website.",
      "Within one working day you get your audit by WhatsApp or email.",
      "If it makes sense, we book a 20-minute call. No pressure.",
    ],
  },

  form: {
    linkLabel: "Your Instagram, Facebook or website",
    linkPlaceholder: "instagram.com/yourbusiness",
    contactLabel: "WhatsApp number or email",
    contactPlaceholder: "+355 6x xxx xxxx or name@email.com",
    nameLabel: "Your name (optional)",
    messageLabel: "Anything we should know? (optional)",
    more: "Add your name and a message",
    submit: "Get a free audit",
    sending: "Sending",
    successTitle: "Got it. Thank you.",
    successBody: "We will look at your pages and reply within one working day.",
    errors: {
      link: "Add a link or a profile name so we know where to look.",
      contact: "Add a WhatsApp number or an email so we can reply.",
      generic: "Something went wrong. Please try again, or message us on WhatsApp.",
      notConfigured:
        "Our form is not connected yet. Please message us on WhatsApp or by email instead.",
    },
    fallbackTitle: "One last tap.",
    fallbackBody: "Send your details straight to us on WhatsApp or by email. Everything is already written for you.",
    fallbackWhatsApp: "Send on WhatsApp",
    fallbackEmail: "Send by email",
    fallbackSubject: "Free audit request",
    fallbackMessage:
      "Hello Direkt! I would like a free audit.\nProfile or website: {link}\nReply to: {contact}\nName: {name}\nMessage: {message}",
    privacyBefore: "We only use these details to reply to you. Read our ",
    privacyLink: "privacy notice",
    privacyAfter: ".",
  },

  check: {
    title: "How healthy is your marketing?",
    sub: "Ten yes-or-no questions about your content, ads and online presence. About three minutes. You see your score straight away.",
    start: "Start the check",
    duration: "3 minutes",
    questionsCount: "10 questions",
    noEmail: "No email needed",
    areas: {
      content: "Content",
      ads: "Ads",
      presence: "Presence and tracking",
    },
    yes: "Yes",
    no: "No",
    unsure: "Not sure",
    back: "Back",
    progress: "Question {n} of {total}",
    keysHint: "Or answer with the keys 1, 2 and 3.",
    questions: [
      {
        area: "content",
        q: "Do you post on your main social channel at least twice a week?",
        fix: "Post at least twice a week on one main channel. Consistency beats volume.",
      },
      {
        area: "content",
        q: "Do your posts show your real business: your space, products and people?",
        fix: "Replace templates and stock photos with real photos and videos of your business.",
      },
      {
        area: "content",
        q: "Do you publish short videos (Reels or TikTok) every week?",
        fix: "Start with one short video a week. Reels and TikTok reach people who do not follow you yet.",
      },
      {
        area: "content",
        q: "Does someone answer comments and messages within a few hours on working days?",
        fix: "Answer messages within a few hours. Slow replies send customers to whoever answers first.",
      },
      {
        area: "ads",
        q: "Do your ads have one specific goal, such as messages, calls or sales?",
        fix: "Stop relying on boosted posts. Run campaigns with one goal each, such as messages or calls.",
      },
      {
        area: "ads",
        q: "Do you know what you pay for one message, call or sale?",
        fix: "Track cost per result. Without it you cannot tell a good campaign from an expensive one.",
      },
      {
        area: "ads",
        q: "Do you show ads to people who already visited your page or website?",
        fix: "Set up retargeting. People who already know you are the cheapest customers to win back.",
      },
      {
        area: "presence",
        q: "Is your Google Business Profile complete, with recent photos and replies to reviews?",
        fix: "Complete your Google Business Profile, add fresh photos and reply to every review.",
      },
      {
        area: "presence",
        q: "Can customers reach you in one tap from your profile or website?",
        fix: "Add WhatsApp, call and booking buttons wherever customers find you.",
      },
      {
        area: "presence",
        q: "Do you check your marketing numbers at least once a month?",
        fix: "Pick three numbers, such as messages, calls and sales, and check them every month.",
      },
    ],
    qualify: {
      title: "Three quick questions, so the advice fits you",
      business: {
        label: "What kind of business do you run?",
        options: [
          "Restaurant or café",
          "Beauty, clinic or wellness",
          "Shop or e-commerce",
          "Real estate",
          "Hotel or tourism",
          "Gym or studio",
          "Something else",
        ],
      },
      goal: {
        label: "What is your main goal for the next 90 days?",
        options: [
          "More messages and bookings",
          "More people through the door",
          "More online sales",
          "A stronger brand",
        ],
      },
      who: {
        label: "Who handles your marketing today?",
        options: [
          "I do it myself",
          "Someone on my team",
          "An agency or freelancer",
          "Nobody at the moment",
        ],
      },
      seeResult: "See my result",
    },
    result: {
      title: "Your score",
      outOf: "out of 100",
      areasTitle: "By area",
      areaScore: "{score} of {max}",
      bands: {
        low: {
          title: "Plenty of room to grow",
          body: "The basics are not in place yet. That is good news: the first fixes are usually the cheapest and the fastest.",
        },
        mid: {
          title: "A solid base with clear gaps",
          body: "Some things work well. A few gaps are probably costing you customers every week.",
        },
        high: {
          title: "In good shape",
          body: "Your basics are covered. The next gains come from testing offers, creative and new channels.",
        },
      },
      fixesTitle: "The fixes we would make first",
      allGood:
        "We found no gaps in the basics. In the free audit we look at the offers, creative and channels you could test next.",
      ctaTitle: "Want us to take a closer look?",
      ctaBody: "Send us your profile and we will reply with a short audit based on these answers.",
      retake: "Take it again",
      whatsapp: "Send my score on WhatsApp",
      whatsappText:
        "Hello Direkt! I took the marketing health check and scored {score}/100. I would like the free audit.",
    },
    guide: {
      areasTitle: "What we check",
      areasSub: "Ten questions in three areas. Every yes is worth 10 points.",
      points: "{n} points",
      scaleTitle: "How to read your score",
      scaleSub: "A score from 0 to 100 puts you in one of three levels.",
      getTitle: "What you get at the end",
      get: [
        "Your score out of 100 and the points for each area",
        "Up to five concrete fixes, based on your answers",
        "Advice that fits your type of business and your goal",
        "If you want, a free audit from our team on WhatsApp or email",
      ],
      faqTitle: "Questions about the check",
      faq: [
        { q: "Is it really free?", a: "Yes. You see your score on screen straight away, with no payment and no obligation." },
        { q: "Do I need to give my email?", a: "No. Contact details are only needed if you want our team to send you the free audit." },
        { q: "What happens to my answers?", a: "Your answers stay in your browser. They only reach us if you fill in the form for the free audit." },
        { q: "How often should I take it?", a: "Once every three months is enough to see whether your changes are working." },
      ],
    },
    privacyNote: "Your answers stay in your browser unless you send them to us.",
  },

  blog: {
    title: "Blog: digital marketing in practice",
    sub: "Short guides for businesses in Albania and Kosovo: ads, social media, Google and websites.",
    read: "{n} min read",
    published: "Published",
    relatedTitle: "Want us to do it for you?",
    relatedCta: "See the service",
    more: "Read the article",
    topicsTitle: "Topics",
    featured: "Latest",
    others: "More articles",
  },

  faq: [
    {
      q: "How much does it cost?",
      a: "It depends on the channels and the amount of content. Our monthly packages start with social media management and go up to full service. The free audit comes first, then a written proposal with a fixed monthly fee.",
    },
    {
      q: "Is the ad budget included?",
      a: "No. You pay the ad budget directly to Meta, Google or TikTok. Our fee covers strategy, creative, setup and management, so every euro you spend on ads is visible in your own account.",
    },
    {
      q: "How soon will I see results?",
      a: "Ads can bring messages and calls in the first weeks. Organic content and Google take longer, usually a few months. We set expectations for each channel in the plan and report every month.",
    },
    {
      q: "Do I have to sign a long contract?",
      a: "Our packages are monthly. Any minimum term is written in the proposal before you start, so there are no surprises.",
    },
    {
      q: "Who owns the pages, ad accounts and content?",
      a: "You do. Your pages, your ad accounts and the photos and videos we make for you stay yours, whatever happens.",
    },
    {
      q: "Do you work in English, and outside Albania and Kosovo?",
      a: "Yes. We work in Albanian and English and can meet online. Bilingual content matters for businesses that serve the diaspora and foreign visitors, so it is part of how we work.",
    },
    {
      q: "Do you shoot the photos and videos yourselves?",
      a: "Yes. Content production is included in the Full service package and can be added to the others. We plan the shoot, come to your business and edit everything for each channel.",
    },
    {
      q: "What do you need from me?",
      a: "Access to your pages and ad accounts, a short call each month, and quick approvals when we send content. We handle the rest.",
    },
  ],

  footer: {
    tagline: "Digital marketing for businesses in Albania and Kosovo.",
    servicesTitle: "Services",
    companyTitle: "Company",
    contactTitle: "Contact",
    privacy: "Privacy",
    rights: "All rights reserved.",
    registration: "Company registration",
    social: "Follow us",
    colophon: "Set in Mona Sans.",
  },

  notFound: {
    title: "This page took a detour.",
    body: "The link may be old or mistyped. Here is the direct way back.",
    cta: "Back to the homepage",
  },

  privacy: {
    title: "Privacy notice",
    updated: "Last updated: October 2026",
    intro:
      "This notice explains what personal data Direkt Marketing collects through this website and how we use it.",
    sections: [
      {
        title: "What we collect",
        body: "When you use our forms we collect what you enter: a link to your business profile or website, a phone number or email address, and, if you add them, your name, a message and your health check answers. Our hosting provider also processes standard technical data such as IP addresses to deliver the site securely.",
      },
      {
        title: "Why we use it",
        body: "Only to reply to your request, prepare your audit and, if you ask for one, send you a proposal. We do not sell your data and we do not add you to newsletters without your consent.",
      },
      {
        title: "How long we keep it",
        body: "We keep enquiry data for up to 12 months after our last contact. If you become a client, we keep it for as long as the contract and the law require.",
      },
      {
        title: "Who we share it with",
        body: "Only with service providers that help us run this website and receive messages, under agreements that protect your data. We share nothing else unless the law requires it.",
      },
      {
        title: "The health check",
        body: "The health check runs in your browser. Your answers are not sent to us unless you submit the form on the result screen.",
      },
      {
        title: "Your rights",
        body: "You can ask to see, correct or delete your data, or object to how we use it, at any time. Write to us at {email}. You can also contact the Information and Data Protection Commissioner in Albania or the Information and Privacy Agency in Kosovo.",
      },
    ],
  },

  innerPages: {
    railPrev: "Previous service",
    railNext: "Next service",
    privacyToc: "On this page",
  },

  common: {
    source: "Source",
    optional: "optional",
    learnMore: "Learn more",
    sample: "Example",
  },
};

export default en;

export type Dictionary = typeof en;
