/**
 * English copy. The Albanian file (sq.ts) must match this shape exactly.
 * Placeholders in {braces} are filled with format() from "@/lib/format".
 *
 * Claims that describe how Direkt works (reply time, ownership, contract terms,
 * package contents) are draft copy for the client to confirm. See README.
 */
const en = {
  meta: {
    siteTitle: "Direkt Marketing | Digital marketing agency for Albania and Kosovo",
    titleTemplate: "%s | Direkt Marketing",
    description:
      "Social media, paid ads, content and websites for businesses in Albania and Kosovo. One team, clear monthly numbers, and a free audit to start.",
    ogTagline: "Straight to your next customer.",
  },

  nav: {
    services: "Services",
    packages: "Packages",
    check: "Health check",
    about: "About",
    contact: "Contact",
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
      title: "Straight to your next customer.",
      titleLead: "Straight to your",
      titleTail: "next customer.",
      carousel: { pause: "Pause photos", play: "Play photos", show: "Show photo {n}" },
      sub: "Social media, ads, content and websites for businesses in Albania and Kosovo. One team, clear numbers every month.",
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
      title: "Five services. One team that connects them.",
      sub: "Pick one, or let us run the whole thing. Every service is measured against the same goal: more customers.",
      indexLabel: "The five services",
      more: "See everything included",
    },
    market: {
      title: "Your customers are already on their phones.",
      sub: "How many people social ads can reach today, according to DataReportal.",
      stats: [
        {
          value: "1.35M",
          label: "people in Albania can be reached with Instagram ads",
          source: "DataReportal, Digital 2026: Albania (October 2025 data)",
          href: "https://datareportal.com/reports/digital-2026-albania",
        },
        {
          value: "1.23M",
          label: "adults in Albania can be reached with TikTok ads",
          source: "DataReportal, Digital 2026: Albania (October 2025 data)",
          href: "https://datareportal.com/reports/digital-2026-albania",
        },
        {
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
    final: {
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
    items: {
      "social-media": {
        name: "Social media management",
        short: "A plan, content and community care for Instagram, Facebook and TikTok.",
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
      },
      "paid-ads": {
        name: "Paid ads",
        short: "Meta, Google and TikTok campaigns with one goal, a set budget and real tracking.",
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
      },
      "content-video": {
        name: "Content and video production",
        short: "Photo and video shoot days in your business, edited for every channel.",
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
      },
      branding: {
        name: "Branding and design",
        short: "Logo, colors, type and templates that make you recognisable everywhere.",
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
      },
      websites: {
        name: "Websites and landing pages",
        short: "Fast websites and landing pages built to turn visits into enquiries.",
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
    privacyNote: "Your answers stay in your browser unless you send them to us.",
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
    colophon: "Set in Mona Sans. Photography from Unsplash.",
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
