import type { Dictionary } from "./en";

/**
 * Teksti në shqip. Duhet të ketë saktësisht të njëjtën strukturë si en.ts.
 * Shqipe standarde, me "ju" në drejtim të klientit.
 */
const sq: Dictionary = {
  meta: {
    // Albanian page titles for search results (nav labels stay in English).
    pageTitles: {
      services: "Shërbime marketingu dixhital",
      packages: "Paketa mujore marketingu",
      check: "Vlerësim falas i marketingut tuaj",
      about: "Rreth agjencisë Direkt Marketing",
      contact: "Kontakt dhe analizë falas",
      blog: "Blog për marketing dixhital",
    },
    siteTitle: "Direkt Marketing | Agjenci marketingu dixhital për Shqipërinë dhe Kosovën",
    titleTemplate: "%s | Direkt Marketing",
    description:
      "Rrjete sociale, reklama me pagesë, foto e video dhe website për bizneset në Shqipëri dhe Kosovë. Një ekip, numra të qartë çdo muaj dhe një analizë falas për të filluar.",
    ogTagline: "Direkt te klienti juaj i radhës.",
  },

  nav: {
    // Navigation and footer link labels stay in English in both languages (client decision).
    homeTab: "Home",
    services: "Services",
    packages: "Packages",
    check: "Health check",
    about: "About",
    contact: "Contact",
    blog: "Blog",
    menu: "Menyja",
    close: "Mbyll",
    skip: "Kalo te përmbajtja",
    language: "Gjuha",
    home: "Faqja kryesore e Direkt Marketing",
    main: "Navigimi kryesor",
  },

  cta: {
    audit: "Merrni analizën falas",
    whatsapp: "Na shkruani në WhatsApp",
    viber: "Na shkruani në Viber",
    reassurance: "Falas dhe pa asnjë detyrim. Ju përgjigjemi brenda një dite pune.",
    packages: "Shihni paketat",
    check: "Bëni vlerësimin në 3 minuta",
    allServices: "Të gjitha shërbimet",
    quote: "Kërkoni një ofertë",
  },

  home: {
    hero: {
      kicker: "Agjenci marketingu dixhital në Shqipëri dhe Kosovë",
      title: "Direkt te klienti juaj i radhës.",
      titleLead: "Direkt te klienti",
      titleTail: "juaj i radhës.",
      carousel: { pause: "Ndalo fotot", play: "Luaj fotot", show: "Shfaq foton {n}" },
      sub: "Rrjete sociale, reklama, foto e video dhe website për bizneset në Shqipëri dhe Kosovë. Një ekip, numra të qartë çdo muaj.",
      story: {
        name: "direkt",
        segments: ["Marketing dixhital", "Nga kutia te kamera", "Gati për publikim"],
        pause: "Ndalo videon",
        play: "Luaj videon",
        segment: "Pjesa {n} nga {total}",
      },
    },
    channels: {
      label: "Kanalet që planifikojmë, menaxhojmë dhe raportojmë",
    },
    manifesto: {
      lines: [
        { from: "Postime me shabllone", to: "foto dhe video të vërteta të biznesit tuaj" },
        { from: "Postime të sponsorizuara pa plan", to: "fushata me një qëllim të qartë" },
        { from: "Raporte plot pëlqime", to: "mesazhe, telefonata dhe rezervime" },
        { from: "Ditë në pritje", to: "një linjë direkte me ekipin tuaj" },
      ],
    },
    problem: {
      title: "Më pak zhurmë. Më shumë klientë.",
      sub: "Çfarë shkon zakonisht keq, dhe çfarë bëjmë ne ndryshe.",
      wrongLabel: "Ajo që ndodh zakonisht",
      rightLabel: "Ajo që bëjmë ne",
      rows: [
        {
          wrong: "Postime me shabllone që duken njësoj si ato të çdo faqeje tjetër.",
          right: "Foto dhe video të bëra në biznesin tuaj, me produktet dhe njerëzit tuaj.",
        },
        {
          wrong: "Postime të sponsorizuara pa plan, me shpresën se do të ndodhë diçka.",
          right: "Reklama me një qëllim të qartë, buxhet të caktuar dhe matje nga klikimi deri te klienti.",
        },
        {
          wrong: "Raporte plot me pëlqime dhe shikime.",
          right: "Një raport mujor për mesazhet, telefonatat, rezervimet dhe sa kushtoi secila.",
        },
        {
          wrong: "Ditë të tëra në pritje të një përgjigjeje nga agjencia.",
          right: "Një linjë direkte me njerëzit që merren me marketingun tuaj.",
        },
      ],
    },
    services: {
      title: "Tetë shërbime. Një ekip që i lidh bashkë.",
      sub: "Zgjidhni një, ose na lini të merremi me gjithçka. Çdo shërbim matet me të njëjtin qëllim: më shumë klientë.",
      indexLabel: "Tetë shërbimet",
      more: "Shihni gjithçka që përfshihet",
    },
    market: {
      title: "Klientët tuaj janë tashmë në telefon.",
      sub: "Sa njerëz mund të arrijnë sot reklamat në rrjetet sociale, sipas DataReportal.",
      lockTitle: "Njoftime nga tregu",
      stats: [
        {
          app: "Instagram · Shqipëri",
          value: "1,35 mln",
          label: "njerëz në Shqipëri mund të arrihen me reklama në Instagram",
          source: "DataReportal, Digital 2026: Albania (të dhëna të tetorit 2025)",
          href: "https://datareportal.com/reports/digital-2026-albania",
        },
        {
          app: "TikTok · Shqipëri",
          value: "1,23 mln",
          label: "të rritur në Shqipëri mund të arrihen me reklama në TikTok",
          source: "DataReportal, Digital 2026: Albania (të dhëna të tetorit 2025)",
          href: "https://datareportal.com/reports/digital-2026-albania",
        },
        {
          app: "Facebook · Kosovë",
          value: "855 mijë",
          label: "njerëz në Kosovë mund të arrihen me reklama në Facebook",
          source: "DataReportal, Digital 2026: Kosovo (të dhëna të tetorit 2025)",
          href: "https://datareportal.com/reports/digital-2026-kosovo",
        },
      ],
      note: "Shtrirja e reklamave është audienca që çdo platformë u raporton reklamuesve. Nuk është e njëjtë me numrin e personave unikë.",
      newTab: "hapet në një skedë të re",
    },
    process: {
      title: "Për të filluar mjafton një bisedë.",
      opener: "Përshëndetje. Dua më shumë klientë nga Instagrami.",
      when: ["Dita 1", "Java 1", "Çdo muaj"],
      steps: [
        {
          title: "Analizë falas",
          body: "Shohim faqet tuaja sociale, reklamat, profilin në Google dhe website-in, dhe ju dërgojmë tri ndryshimet që kanë më shumë rëndësi. Janë tuajat, edhe nëse nuk punojmë bashkë.",
        },
        {
          title: "Plan dhe nisje",
          body: "Biem dakord për qëllimin, buxhetin dhe planin e përmbajtjes. Pastaj xhirojmë, dizajnojmë, vendosim matjet dhe nisim.",
        },
        {
          title: "Raport dhe përmirësim",
          body: "Çdo muaj merrni numrat në gjuhë të thjeshtë: sa kushtoi, çfarë solli dhe çfarë ndryshojmë më pas.",
        },
      ],
    },
    industries: {
      title: "Për bizneset që jetojnë nga klientët vendas.",
      sub: "Fokusohemi te sektorët ku rrjetet sociale dhe Google vendosin kush e merr klientin.",
      items: [
        {
          id: "food",
          name: "Restorante dhe kafene",
          body: "Pjata, menu dhe atmosferë që njerëzit duan t'i ndajnë, plus reklama që mbushin ditët e qeta.",
        },
        {
          id: "beauty",
          name: "Bukuri, klinika dhe mirëqenie",
          body: "Përmbajtje që ndërton besim dhe një rrugë rezervimi që i kthen mesazhet në takime.",
        },
        {
          id: "retail",
          name: "Dyqane dhe e-commerce",
          body: "Përmbajtje produktesh që shet, reklama katalogu dhe oferta sipas sezonit.",
        },
        {
          id: "realestate",
          name: "Patundshmëri",
          body: "Prona të prezantuara si duhet dhe kontakte të filtruara para se të arrijnë te agjentët tuaj.",
        },
        {
          id: "tourism",
          name: "Hotele dhe turizëm",
          body: "Rezervime direkte nga mysafirë vendas, nga diaspora dhe të huaj, në gjuhën e tyre.",
        },
        {
          id: "fitness",
          name: "Palestra dhe studio",
          body: "Oferta prove, histori anëtarësh dhe regjistrime të qëndrueshme gjatë gjithë vitit, jo vetëm në janar.",
        },
      ],
    },
    report: {
      title: "Do ta dini gjithmonë çfarë bënë paratë tuaja.",
      body: "Një faqe, çdo muaj. Sa shpenzuam, çfarë solli dhe çfarë ndryshojmë më pas. Pa numra për sy e faqe.",
      sampleLabel: "Shembull raporti. Numrat janë ilustrues.",
      month: "Shtator",
      business: "Kafene në Tiranë",
      sheetTitle: "Raport mujor",
      deltaNote: "Ndryshimi krahasuar me muajin e mëparshëm.",
      kpis: [
        { label: "Mesazhe të marra", value: "184", delta: "+23%", good: true },
        { label: "Kosto për mesazh", value: "1,42 €", delta: "−12%", good: true },
        { label: "Telefonata nga profili në Google", value: "61", delta: "+9%", good: true },
        { label: "Rezervime të matura", value: "47", delta: "+15%", good: true },
      ],
      changedTitle: "Çfarë ndryshuam",
      changed: [
        "Kaluam 30% të buxhetit te dy videot me rezultatin më të mirë.",
        "Shtuam butonin e WhatsApp në profilin e Google.",
      ],
      nextTitle: "Muajin tjetër",
      next: "Testojmë një ofertë dreke për zyrat përreth.",
    },
    check: {
      title: "Sa i shëndetshëm është marketingu juaj?",
      body: "Dhjetë pyetje po ose jo, tre minuta, dhe një rezultat me ndryshimet që kanë më shumë rëndësi për biznesin tuaj. Falas, dhe pa email për ta parë rezultatin.",
    },
    packages: {
      title: "Paketa të qarta. Pa surpriza.",
      sub: "Paketa mujore me gjithçka të shkruar. Buxheti i reklamave paguhet direkt te platformat, që ta shihni gjithmonë ku shkon.",
    },
    faq: {
      title: "Pyetje para se të filloni",
    },
    stories: {
      title: "Tetë shërbime. Një ekip që i lidh bashkë.",
      sub: "Prekni një rreth për të parë si punon secili shërbim, në tri pamje të shkurtra.",
      viewerLabel: "Historia e shërbimit: {name}",
      close: "Mbyll",
      prev: "Pamja e mëparshme",
      next: "Pamja tjetër",
      pause: "Ndalo",
      play: "Vazhdo",
      problemLabel: "Ajo që dëgjojmë shpesh",
      includedLabel: "Çfarë bëjmë",
      outcomeLabel: "Çfarë fitoni",
      open: "Shiko shërbimin",
    },
    formats: {
      title: "Formatet që prodhojmë çdo muaj.",
      sub: "Reels, karusele dhe reklama të menduara për telefonin, jo për prezantimin.",
      example: "Shembull",
      items: [
        {
          kind: "Reel",
          caption: "Reel 15 sekonda: produkti, çmimi dhe si porositet, brenda tre sekondave të para.",
        },
        {
          kind: "Karusel",
          caption: "Karusel me pesë faqe: çfarë merr klienti, me çmim dhe butonin për mesazh.",
        },
        {
          kind: "Reklamë",
          caption: "Reklamë për mesazhe në WhatsApp, me një qëllim dhe buxhet ditor të caktuar.",
        },
      ],
    },
    studio: {
      title: "Nga kutia te kamera.",
      sub: "Produktet tuaja i fotografojmë dhe i filmojmë për rrjetet sociale, në formatin që kërkon çdo platformë.",
      pause: "Ndalo videon",
      play: "Luaj videon",
    },
    final: {
      chatName: "direkt",
      chatStatus: "përgjigjet brenda një dite pune",
      greeting: "Përshëndetje! Na dërgoni Instagramin ose website-in tuaj dhe ju kthejmë një analizë të shkurtër.",
      title: "Le ta gjejmë klientin tuaj të radhës.",
      sub: "Na dërgoni Instagramin ose website-in tuaj. Brenda një dite pune merrni një analizë të shkurtër me tri ndryshimet që do të bënim të parat.",
    },
  },

  services: {
    pageTitle: "Shërbime që punojnë bashkë.",
    pageSub:
      "Çdo shërbim qëndron më vete. Bashkë mbulojnë gjithë rrugën nga shikimi i parë te klienti që paguan.",
    includesTitle: "Çfarë përfshihet",
    goodForTitle: "Ju përshtatet nëse",
    outcomeTitle: "Çfarë fitoni",
    otherTitle: "Shërbime të tjera",
    faqTitle: "Pyetje për këtë shërbim",
    otherSub: "Shërbimet punojnë më mirë bashkë. Prekni një për ta parë.",
    items: {
      "digital-marketing": {
        name: "Marketing dixhital",
        story: "Marketing dixhital",
        short: "Një strategji e vetme për rrjetet sociale, reklamat, Google dhe website-in, me një qëllim që matet.",
        seoTitle: "Agjenci marketingu dixhital në Shqipëri dhe Kosovë",
        seoDescription:
          "Strategji marketingu dixhital për biznese të vogla dhe të mesme: rrjete sociale, reklama në Meta dhe Google, SEO dhe raport mujor me numra të qartë.",
        problem:
          "Postojmë, sponsorizojmë herë pas here, kemi edhe website, por nuk e dimë çfarë na sjell klientë.",
        intro:
          "Shumica e bizneseve nuk kanë nevojë për më shumë kanale, por për një plan që i lidh ato. Nisemi nga qëllimi juaj, zgjedhim kanalet që ia vlejnë dhe çdo muaj ju tregojmë çfarë solli secili.",
        deliverables: [
          "Analizë e plotë e pranisë suaj online dhe e konkurrentëve",
          "Strategji 90-ditore me qëllim, buxhet dhe kanale të zgjedhura",
          "Rruga e klientit: nga postimi ose reklama te mesazhi, telefonata ose blerja",
          "Matje të vendosura saktë në website, rrjete sociale dhe WhatsApp",
          "Koordinim i rrjeteve sociale, reklamave, SEO-së dhe website-it",
          "Raport mujor në gjuhë të thjeshtë dhe takim për hapat e radhës",
        ],
        goodFor:
          "Bëni pak nga të gjitha, por askush nuk e mban pamjen e plotë dhe nuk e dini çfarë funksionon.",
        outcome:
          "Një plan i qartë, kanale që punojnë bashkë dhe një numër që e kuptoni: sa ju kushton një klient i ri.",
        faq: [
          {
            q: "Çfarë përfshin marketingu dixhital për një biznes të vogël?",
            a: "Gjithçka që e sjell një klient nga telefoni te dera juaj: rrjetet sociale, reklamat, profilin në Google dhe website-in. I planifikojmë bashkë, që të mos paguani për kanale që nuk sjellin asgjë.",
          },
          {
            q: "Kur shihen rezultatet e para?",
            a: "Reklamat mund të sjellin mesazhe që në javët e para, ndërsa rrjetet sociale dhe SEO-ja ndërtohen me muaj. Në strategjinë 90-ditore shkruajmë çfarë presim të shihni dhe kur.",
          },
          {
            q: "A duhet t'i marr të gjitha shërbimet?",
            a: "Jo. Pas analizës ju rekomandojmë vetëm kanalet që kanë kuptim për biznesin dhe buxhetin tuaj. Mund të filloni me një dhe të shtoni më vonë.",
          },
        ],
      },
      "social-media": {
        name: "Menaxhim i rrjeteve sociale",
        story: "Rrjete sociale",
        short: "Plan, përmbajtje dhe komunikim me ndjekësit në Instagram, Facebook dhe TikTok.",
        seoTitle: "Menaxhim i rrjeteve sociale: Instagram, Facebook, TikTok",
        seoDescription:
          "Menaxhim i mediave sociale për biznesin tuaj: Instagram, Facebook dhe TikTok me plan mujor, postime, video të shkurtra, përgjigje ndaj mesazheve dhe raport.",
        problem:
          "Postojmë kur kemi kohë, ndjekësit nuk rriten dhe mesazhet mbeten pa përgjigje.",
        intro:
          "I menaxhojmë faqet tuaja si pjesë e biznesit, sepse janë të tilla. Plan mujor, përmbajtje që ju ngjan dhe përgjigje që nuk i lënë klientët të presin.",
        deliverables: [
          "Plan mujor përmbajtjeje, i miratuar nga ju para publikimit",
          "Postime, karusele dhe stories të dizajnuara për çdo platformë",
          "Video të shkurtra për Reels dhe TikTok",
          "Përgjigje në komente dhe mesazhe në ditët e punës",
          "Rregullim i profilit: bio, highlights, lidhje dhe butona kontakti",
          "Raport mujor: çfarë funksionoi dhe çfarë ndryshon më pas",
        ],
        goodFor:
          "Postoni rrallë, mbështeteni te shabllonet, ose nuk keni kohë t'u përgjigjeni mesazheve.",
        outcome:
          "Një faqe që duket aktive dhe e besueshme, dhe një rrjedhë e rregullt mesazhesh nga njerëz afër jush.",
        faq: [
          {
            q: "Sa kushton menaxhimi i rrjeteve sociale?",
            a: "Varet nga numri i platformave dhe sasia e përmbajtjes. Paketat mujore e shkruajnë qartë çfarë përfshihet, dhe çmimin jua dërgojmë me shkrim pas analizës falas.",
          },
          {
            q: "Sa postime bëni në muaj?",
            a: "Varet nga paketa. Numri i postimeve, videove dhe stories shkruhet qartë në çdo paketë, dhe planin e miratoni ju para se të publikohet.",
          },
          {
            q: "Kush e krijon përmbajtjen?",
            a: "Ne e planifikojmë, e dizajnojmë dhe e montojmë. Për foto dhe video të vërteta të biznesit tuaj organizojmë xhirime, që faqja të mos mbështetet te fotot stock.",
          },
          {
            q: "Në cilat platforma punoni?",
            a: "Kryesisht në Instagram, Facebook dhe TikTok. Zgjedhim bashkë ku janë klientët tuaj dhe nuk ju shtyjmë në platforma që nuk ju sjellin asgjë.",
          },
        ],
      },
      "paid-ads": {
        name: "Reklama me pagesë",
        story: "Reklama",
        short: "Fushata në Meta, Google dhe TikTok me një qëllim, buxhet të caktuar dhe matje të vërtetë.",
        seoTitle: "Reklama në Facebook, Instagram dhe Google (sponsorizime)",
        seoDescription:
          "Fushata reklamash në Meta, Google dhe TikTok për bizneset në Shqipëri dhe Kosovë, me qëllim të qartë, matje të saktë dhe raport për koston e çdo rezultati.",
        problem:
          "Kemi sponsorizuar postime dhe kemi paguar, por nuk e dimë nëse na erdhi ndonjë klient prej tyre.",
        intro:
          "Sponsorizimi i një postimi nuk është strategji. Ndërtojmë fushata rreth një qëllimi të vetëm, masim çdo mesazh, telefonatë dhe shitje që mundemi, dhe e kalojmë buxhetin te ajo që funksionon.",
        deliverables: [
          "Strategji fushate dhe plan buxheti",
          "Kreativë reklamash: foto, video dhe tekste në shqip dhe anglisht",
          "Meta (Facebook dhe Instagram), Google Search dhe Maps, TikTok",
          "Pixel, matje konvertimesh dhe e WhatsApp, të vendosura saktë",
          "Retargeting për njerëzit që kanë treguar interes",
          "Kontrolle javore dhe raport mujor për koston për rezultat",
        ],
        goodFor:
          "Jeni gati të vini një buxhet mujor pas rritjes dhe doni të dini saktë çfarë ju kthen.",
        outcome:
          "Një kosto e parashikueshme për mesazh, telefonatë ose shitje, dhe një përgjigje e qartë për pyetjen: a ia vlen?",
        faq: [
          {
            q: "A përfshihet buxheti i reklamave në çmim?",
            a: "Jo. Buxhetin e reklamave e paguani ju direkt te Meta, Google ose TikTok. Tarifa jonë mbulon strategjinë, kreativët, konfigurimin dhe menaxhimin, që çdo euro të shihet në llogarinë tuaj.",
          },
          {
            q: "Sa duhet të shpenzoj për reklama?",
            a: "Varet nga qëllimi dhe nga vlera e një klienti për biznesin tuaj. Ju propozojmë një shumë fillestare, e testojmë dhe e rrisim vetëm kur numrat e justifikojnë.",
          },
          {
            q: "Çfarë ndryshimi ka mes butonit Boost dhe një fushate?",
            a: "Boost e shfaq një postim te më shumë njerëz. Një fushatë ka një qëllim, si mesazhe ose telefonata, një audiencë të zgjedhur, disa versione reklamash dhe matje, që buxheti të shkojë te ajo që sjell klientë.",
          },
        ],
      },
      "product-marketing": {
        name: "Marketing produkti",
        story: "Marketing produkti",
        short: "Pozicionim, foto, video dhe fushata lançimi që e bëjnë produktin tuaj të dallohet dhe të shitet.",
        seoTitle: "Marketing produkti dhe lançim produktesh të reja",
        seoDescription:
          "Ndihmojmë bizneset në Shqipëri dhe Kosovë të lançojnë dhe të shesin produkte: pozicionim, foto produkti, video, faqe produkti dhe fushata reklamash.",
        problem:
          "Kemi një produkt të mirë, por në rrjete duket si gjithë të tjerët dhe njerëzit nuk e kuptojnë pse ia vlen.",
        intro:
          "Një produkt shitet kur njerëzit kuptojnë shpejt për kë është dhe pse është më i miri për ta. E gjejmë atë arsye, e tregojmë me foto dhe video të vërteta dhe e çojmë te njerëzit e duhur me një plan lançimi.",
        deliverables: [
          "Pozicionim: për kë është produkti, çfarë problemi zgjidh dhe si krahasohet",
          "Mesazhi kryesor dhe tekste për rrjete, reklama dhe faqen e produktit",
          "Foto produkti dhe video të shkurtra që e tregojnë në përdorim",
          "Faqe produkti ose landing page për shitje online",
          "Plan lançimi me reklama, postime dhe oferta për javët e para",
          "Matje e shitjeve dhe përmirësim i fushatës çdo javë",
        ],
        goodFor:
          "Po lançoni një produkt të ri, shitni online, ose produkti juaj humbet mes ofertave të konkurrentëve.",
        outcome:
          "Një produkt që kuptohet në pak sekonda, duket i besueshëm dhe ka një plan të qartë për t'u shitur.",
        faq: [
          {
            q: "Çfarë ndryshimi ka mes marketingut të produktit dhe reklamave?",
            a: "Reklamat e çojnë mesazhin te njerëzit. Marketingu i produktit vendos cili është ai mesazh: për kë është produkti, pse ia vlen dhe si tregohet. Pa këtë hap, edhe buxheti më i madh shpenzohet keq.",
          },
          {
            q: "A e fotografoni dhe e filmoni produktin vetë?",
            a: "Po. I fotografojmë dhe i filmojmë produktet tuaja në formatet që kërkon çdo platformë dhe faqja e produktit.",
          },
          {
            q: "A punoni edhe me dyqane online?",
            a: "Po. Përgatisim fotot, tekstet dhe faqet e produkteve për dyqanin tuaj online, si dhe fushatat që sjellin blerës te ato faqe.",
          },
        ],
      },
      "content-video": {
        name: "Prodhim foto dhe video",
        story: "Foto dhe video",
        short: "Ditë xhirimi foto dhe video në biznesin tuaj, të përpunuara për çdo kanal.",
        seoTitle: "Foto produktesh dhe video për rrjete sociale",
        seoDescription:
          "Foto dhe video për biznesin tuaj: xhirime në vend, foto produktesh, Reels dhe TikTok të montuara me titra, gati për rrjetet sociale dhe reklamat.",
        problem:
          "Fotot tona janë nga telefoni ose nga interneti dhe nuk e tregojnë sa i mirë është biznesi.",
        intro:
          "Klientët i besojnë asaj që duket e vërtetë. Vijmë në biznesin tuaj, fotografojmë dhe filmojmë ambientin, produktet dhe njerëzit, dhe i përpunojmë për rrjetet sociale, reklamat dhe website-in.",
        deliverables: [
          "Planifikim xhirimi: lista e pamjeve, skenarë dhe hapje që tërheqin vëmendjen",
          "Ditë xhirimi foto dhe video në vend",
          "Montim videosh të shkurtra me titra",
          "Fotografi produktesh dhe menush",
          "Përmbajtje për reklama në formatet që kërkon çdo platformë",
          "Një arkivë me fotot dhe videot tuaja, që mbetet e juaja",
        ],
        goodFor: "Faqja juaj mbështetet te fotot stock, shabllonet ose imazhet me AI.",
        outcome:
          "Muaj të tërë përmbajtjeje që duket si biznesi juaj, jo si i gjithë të tjerëve.",
        faq: [
          {
            q: "Ku bëhen xhirimet?",
            a: "Zakonisht në biznesin tuaj, sepse klientët duan të shohin vendin e vërtetë. Për produktet mund të xhirojmë edhe në një ambient me dritë dhe sfond të kontrolluar.",
          },
          {
            q: "A përdorni foto stock ose imazhe me AI?",
            a: "Jo për biznesin tuaj. Klientët i besojnë asaj që duket e vërtetë, prandaj fotografojmë dhe filmojmë ambientin, produktet dhe punën tuaj.",
          },
          {
            q: "Kujt i përkasin fotot dhe videot?",
            a: "Juve. Merrni një arkivë me fotot dhe videot e përpunuara, që mund t'i përdorni kudo.",
          },
        ],
      },
      "web-design": {
        name: "Web design dhe website",
        story: "Web design",
        short: "Website dhe landing page të shpejta, të ndërtuara për t'i kthyer vizitat në kërkesa.",
        seoTitle: "Krijim faqe interneti dhe web design në Shqipëri",
        seoDescription:
          "Krijim faqe interneti dhe landing page: të shpejta, dygjuhëshe, të përshtatura për telefonin dhe Google, që sjellin telefonata dhe mesazhe.",
        problem:
          "Website-i ynë është i vjetër, hapet ngadalë në telefon dhe askush nuk na kontakton prej tij.",
        intro:
          "Reklamat dhe postimet i dërgojnë njerëzit diku. Ne sigurohemi që ai vend hapet shpejt, punon mirë në telefon dhe e bën të lehtë të telefononi, të shkruani ose të rezervoni.",
        deliverables: [
          "Dizajn dhe ndërtim website-i ose landing page",
          "Faqe dygjuhëshe në shqip dhe anglisht",
          "Butona për WhatsApp, telefonatë dhe rezervim aty ku duhen",
          "Profil në Google dhe bazat e SEO-së",
          "Analitikë dhe matje konvertimesh",
          "Konfigurim hostingu dhe dorëzim, me trajnim",
        ],
        goodFor:
          "Nuk keni website, e keni të vjetruar, ose reklamat i dërgojnë njerëzit në një faqe që nuk sjell kërkesa.",
        outcome:
          "Një website që u përgjigjet pyetjeve shpejt dhe i kthen vizitorët në telefonata, mesazhe dhe rezervime.",
        faq: [
          {
            q: "Sa kushton një faqe interneti?",
            a: "Varet nga numri i faqeve, gjuhët dhe funksionet, si rezervimet ose dyqani online. Pas një bisede të shkurtër ju dërgojmë një ofertë me shkrim me çmim fiks, para se të fillojmë.",
          },
          {
            q: "Sa kohë duhet për të ndërtuar një website?",
            a: "Varet nga numri i faqeve dhe nga përmbajtja. Një landing page është gati më shpejt se një website me shumë faqe. Afatin e saktë e shkruajmë në ofertë para se të fillojmë.",
          },
          {
            q: "A do të duket website-i im në Google?",
            a: "Çdo website ndërtohet me bazat e SEO-së: tituj dhe përshkrime për çdo faqe, shpejtësi në telefon, hartë të faqes dhe lidhje me profilin tuaj në Google. Për më shumë vizita nga kërkimi, shihni shërbimin SEO.",
          },
          {
            q: "A mund ta përditësoj vetë pas dorëzimit?",
            a: "Po. Në dorëzim ju japim aksesin dhe skedarët, dhe ju trajnojmë si të ndryshoni tekstet, fotot dhe çmimet vetë.",
          },
        ],
      },
      branding: {
        name: "Branding dhe identitet vizual",
        story: "Branding",
        short: "Logo, ngjyra, shkrime dhe shabllone që ju bëjnë të njohshëm kudo.",
        seoTitle: "Krijim logo, branding dhe identitet vizual",
        seoDescription:
          "Krijojmë logo, ngjyra, shkrime dhe shabllone për rrjete sociale, menu dhe paketim, që biznesi juaj të njihet menjëherë kudo ku shfaqet.",
        problem:
          "Logoja jonë duket ndryshe në çdo vend dhe njerëzit nuk na njohin nga postimet.",
        intro:
          "Marka është ajo që njerëzit mbajnë mend pasi ju kalojnë me scroll. Ndërtojmë identitete të thjeshta që funksionojnë në vitrinë, në menu dhe në një video vertikale.",
        deliverables: [
          "Logo dhe variantet e saj",
          "Ngjyra, shkrime dhe një udhëzues i thjeshtë marke",
          "Shabllone për rrjetet sociale",
          "Menu, fletëpalosje, tabela dhe paketim",
          "Zëri i markës: si flisni në shqip dhe në anglisht",
          "Skedarë të rregullt, të dorëzuar te ju",
        ],
        goodFor:
          "Sapo po filloni, po ribrandoheni, ose pamja juaj ndryshon me çdo dizajner.",
        outcome:
          "Një pamje e njëtrajtshme, që çdo postim, reklamë dhe tabelë të ndërtojë të njëjtën markë.",
        faq: [
          {
            q: "Çfarë merr me një projekt brandingu?",
            a: "Logon dhe variantet e saj, ngjyrat, shkrimet, një udhëzues të thjeshtë marke, shabllone për rrjetet sociale dhe skedarët e rregullt për çdo përdorim.",
          },
          {
            q: "A mund ta rifreskoni logon që kemi?",
            a: "Po. Nëse logoja juaj njihet tashmë, shpesh është më mirë ta rifreskojmë se ta ndërrojmë plotësisht. E vendosim bashkë pas analizës.",
          },
          {
            q: "A punoni edhe për paketim dhe materiale të printuara?",
            a: "Po: menu, fletëpalosje, kartëvizita, tabela dhe paketim, të gjitha në të njëjtën pamje me rrjetet sociale.",
          },
        ],
      },
      seo: {
        name: "SEO dhe Google Business",
        story: "SEO dhe Google",
        short: "Që biznesi juaj të gjendet në Google dhe në Maps kur dikush afër jush kërkon atë që ofroni.",
        seoTitle: "SEO lokale dhe Google My Business për biznese",
        seoDescription:
          "SEO lokal në Shqipëri dhe Kosovë: profil në Google Maps, vlerësime, website i shpejtë dhe artikuj që ju nxjerrin në kërkimet e klientëve tuaj.",
        problem: "Kur kërkojmë veten në Google, dalin konkurrentët para nesh.",
        intro:
          "Kur dikush kërkon një restorant, një klinikë ose një dyqan afër tij, zgjedh nga ata që sheh të parët. Rregullojmë profilin tuaj në Google, website-in dhe përmbajtjen, që të jeni aty kur ju kërkojnë.",
        deliverables: [
          "Profil i plotë në Google Business: kategori, orare, foto dhe shërbime",
          "Plan për më shumë vlerësime dhe përgjigje ndaj tyre",
          "Kërkim fjalësh kyçe në shqip dhe anglisht",
          "Rregullime teknike: shpejtësi, tituj, përshkrime dhe hartë e faqes",
          "Artikuj dhe faqe për pyetjet që bëjnë klientët tuaj",
          "Raport mujor: pozicionet, vizitat dhe telefonatat nga Google",
        ],
        goodFor:
          "Klientët ju gjejnë kryesisht nga rekomandimet dhe doni që Google të sjellë më shumë.",
        outcome:
          "Më shumë telefonata, kërkesa për rrugë dhe vizita nga njerëz që kërkojnë pikërisht atë që ofroni.",
        faq: [
          {
            q: "Çfarë është Google Business Profile?",
            a: "Është profili i biznesit tuaj që shfaqet në Google Maps dhe pranë rezultateve të kërkimit, me orare, foto, vlerësime dhe butonin për telefonatë. Për bizneset lokale shpesh është vendi i parë ku ju gjejnë klientët.",
          },
          {
            q: "Kur shihen rezultatet e SEO-së?",
            a: "Ndryshimet në profilin e Google shpesh duken brenda disa javësh. Pozicionet e website-it në kërkim rriten më ngadalë, zakonisht gjatë disa muajve.",
          },
          {
            q: "A garantoni vendin e parë në Google?",
            a: "Jo, dhe askush nuk mund ta garantojë me ndershmëri. Punojmë për gjërat që ndikojnë renditjen dhe çdo muaj ju tregojmë si lëvizin pozicionet dhe telefonatat.",
          },
        ],
      },
    },
  },

  packages: {
    pageTitle: "Paketa të qarta. Gjithçka me shkrim.",
    pageSub:
      "Paketa mujore për bizneset që duan rritje të qëndrueshme. Buxheti i reklamave është veçmas dhe paguhet direkt te platformat.",
    priceOnRequest: "Çmimi sipas kërkesës",
    from: "Nga",
    perMonth: "/muaj",
    recommended: "E rekomanduar",
    items: {
      start: {
        name: "Start",
        for: "Për bizneset që duan një prani të rregullt dhe profesionale.",
        features: [
          "Menaxhim rrjetesh sociale në 2 platforma",
          "12 postime dhe stories në muaj",
          "Plan mujor përmbajtjeje",
          "Përgjigje në komente dhe mesazhe në ditët e punës",
          "Raport mujor",
        ],
      },
      growth: {
        name: "Rritje",
        for: "Për bizneset gati të rriten me përmbajtje dhe reklama bashkë.",
        features: [
          "Gjithçka që përfshin Start",
          "4 video të shkurtra në muaj",
          "Reklama në Meta, plus Google ose TikTok",
          "Matje konvertimesh dhe e WhatsApp",
          "Takim mujor për rezultatet",
        ],
      },
      full: {
        name: "Shërbim i plotë",
        for: "Për markat që duan një ekip për përmbajtjen, reklamat dhe web-in.",
        features: [
          "Gjithçka që përfshin Rritje",
          "Një ditë xhirimi në muaj në biznesin tuaj",
          "Landing page për fushatat",
          "Mbështetje me dizajnin e markës",
          "Mbështetje me përparësi",
        ],
      },
    },
    adBudget:
      "Buxheti i reklamave nuk përfshihet. E paguani direkt te platformat, që çdo euro të shihet në llogarinë tuaj të reklamave.",
    customTitle: "Ju duhet vetëm një shërbim?",
    customBody:
      "Branding-u, një website ose një ditë xhirimi mund të bëhen si projekt më vete. Na tregoni çfarë ju duhet dhe ju dërgojmë një ofertë me çmim fiks.",
  },

  about: {
    title: "Emri është premtimi.",
    intro:
      "Direkt do të thotë drejtpërdrejt. Përgjigje direkte, raportim direkt dhe një linjë direkte me njerëzit që merren me marketingun tuaj. Ndërtuam agjencinë që do të donim ta punësonim vetë.",
    principlesTitle: "Si punojmë",
    principles: [
      {
        title: "Përgjigje të drejtpërdrejta",
        body: "Nëse diçka nuk funksionon, e dëgjoni së pari nga ne, bashkë me planin për ta rregulluar.",
      },
      {
        title: "Përmbajtje e vërtetë",
        body: "Fotografojmë dhe filmojmë biznesin tuaj. Pa foto stock që shtiren si ju.",
      },
      {
        title: "Numra që kuptohen",
        body: "Raportojmë mesazhe, telefonata, rezervime dhe shitje, jo pëlqime.",
      },
      {
        title: "Dy gjuhë, një zë",
        body: "Shqip dhe anglisht, të shkruara nga njerëz, për klientë në vend dhe në diasporë.",
      },
    ],
    marketTitle: "Për Shqipërinë dhe Kosovën",
    marketBody:
      "E dimë si kërkojnë, shfletojnë dhe vendosin njerëzit këtu: WhatsApp para email-it, Instagram para website-it dhe rekomandimi i një shoku para çdo reklame. Puna jonë nis prej këtej.",
    facts: { services: "shërbime", languages: "gjuhë", countries: "vende" },
    servicesTitle: "Çfarë bëjmë",
    teamTitle: "Ekipi",
  },

  contact: {
    title: "Filloni me një analizë falas.",
    sub: "Na dërgoni Instagramin ose website-in tuaj dhe mënyrën më të mirë për t'ju kontaktuar. Merrni një analizë të shkurtër me tri ndryshimet që do të bënim të parat.",
    directTitle: "Doni të flisni tani?",
    whatsapp: "WhatsApp",
    viber: "Viber",
    email: "Email",
    phone: "Telefon",
    hoursTitle: "Orari i punës",
    hours: "E hënë deri të premte, 9:00 deri 18:00",
    locationTitle: "Ku na gjeni",
    nextTitle: "Çfarë ndodh më pas",
    next: [
      "Shohim faqet, reklamat dhe website-in tuaj.",
      "Brenda një dite pune ju dërgojmë analizën në WhatsApp ose email.",
      "Nëse ka kuptim, caktojmë një telefonatë 20-minutëshe. Pa presion.",
    ],
  },

  form: {
    linkLabel: "Instagrami, Facebook-u ose website-i juaj",
    linkPlaceholder: "instagram.com/biznesijuaj",
    contactLabel: "Numri i WhatsApp ose email-i",
    contactPlaceholder: "+355 6x xxx xxxx ose emri@email.com",
    nameLabel: "Emri juaj (opsional)",
    messageLabel: "Diçka që duhet ta dimë? (opsionale)",
    more: "Shtoni emrin dhe një mesazh",
    submit: "Merrni analizën falas",
    sending: "Po dërgohet",
    successTitle: "E morëm. Faleminderit.",
    successBody: "Do t'i shohim faqet tuaja dhe do t'ju përgjigjemi brenda një dite pune.",
    errors: {
      link: "Shtoni një lidhje ose emrin e profilit, që të dimë ku të shohim.",
      contact: "Shtoni një numër WhatsApp ose një email, që t'ju përgjigjemi.",
      generic: "Diçka nuk shkoi mirë. Provoni sërish, ose na shkruani në WhatsApp.",
      notConfigured:
        "Formulari ende nuk është i lidhur. Ju lutemi na shkruani në WhatsApp ose me email.",
    },
    fallbackTitle: "Edhe një prekje.",
    fallbackBody: "Na i dërgoni të dhënat direkt në WhatsApp ose me email. Gjithçka është shkruar gati për ju.",
    fallbackWhatsApp: "Dërgoni në WhatsApp",
    fallbackEmail: "Dërgoni me email",
    fallbackSubject: "Kërkesë për analizë falas",
    fallbackMessage:
      "Përshëndetje Direkt! Do të doja një analizë falas.\nProfili ose website-i: {link}\nMë përgjigjuni te: {contact}\nEmri: {name}\nMesazhi: {message}",
    privacyBefore: "Këto të dhëna i përdorim vetëm për t'ju përgjigjur. Lexoni ",
    privacyLink: "njoftimin e privatësisë",
    privacyAfter: ".",
  },

  check: {
    title: "Sa i shëndetshëm është marketingu juaj?",
    sub: "Dhjetë pyetje po ose jo për përmbajtjen, reklamat dhe praninë tuaj online. Rreth tre minuta. Rezultatin e shihni menjëherë.",
    start: "Filloni vlerësimin",
    duration: "3 minuta",
    questionsCount: "10 pyetje",
    noEmail: "Pa email",
    areas: {
      content: "Përmbajtja",
      ads: "Reklamat",
      presence: "Prania online dhe matjet",
    },
    yes: "Po",
    no: "Jo",
    unsure: "Nuk e di",
    back: "Mbrapa",
    progress: "Pyetja {n} nga {total}",
    keysHint: "Ose përgjigjuni me tastet 1, 2 dhe 3.",
    questions: [
      {
        area: "content",
        q: "A postoni në kanalin tuaj kryesor të paktën dy herë në javë?",
        fix: "Postoni të paktën dy herë në javë në një kanal kryesor. Rregullsia vlen më shumë se sasia.",
      },
      {
        area: "content",
        q: "A e tregojnë postimet biznesin tuaj të vërtetë: ambientin, produktet dhe njerëzit?",
        fix: "Zëvendësoni shabllonet dhe fotot stock me foto dhe video të vërteta të biznesit tuaj.",
      },
      {
        area: "content",
        q: "A publikoni video të shkurtra (Reels ose TikTok) çdo javë?",
        fix: "Filloni me një video të shkurtër në javë. Reels dhe TikTok arrijnë edhe njerëz që ende nuk ju ndjekin.",
      },
      {
        area: "content",
        q: "A u përgjigjet dikush komenteve dhe mesazheve brenda pak orësh në ditët e punës?",
        fix: "Përgjigjuni mesazheve brenda pak orësh. Përgjigjet e vonuara i çojnë klientët te kushdo që përgjigjet i pari.",
      },
      {
        area: "ads",
        q: "A kanë reklamat tuaja një qëllim të caktuar, si mesazhe, telefonata ose shitje?",
        fix: "Mos u mbështetni vetëm te postimet e sponsorizuara. Krijoni fushata me një qëllim secila, si mesazhe ose telefonata.",
      },
      {
        area: "ads",
        q: "A e dini sa paguani për një mesazh, telefonatë ose shitje?",
        fix: "Matni koston për rezultat. Pa të, nuk dalloni dot një fushatë të mirë nga një e shtrenjtë.",
      },
      {
        area: "ads",
        q: "A u shfaqni reklama njerëzve që e kanë vizituar tashmë faqen ose website-in tuaj?",
        fix: "Vendosni retargeting. Njerëzit që ju njohin tashmë janë klientët më të lirë për t'i rikthyer.",
      },
      {
        area: "presence",
        q: "A është profili juaj në Google i plotë, me foto të fundit dhe përgjigje ndaj vlerësimeve?",
        fix: "Plotësoni profilin në Google, shtoni foto të reja dhe përgjigjuni çdo vlerësimi.",
      },
      {
        area: "presence",
        q: "A mund t'ju kontaktojnë klientët me një prekje nga profili ose website-i?",
        fix: "Shtoni butona për WhatsApp, telefonatë dhe rezervim kudo ku ju gjejnë klientët.",
      },
      {
        area: "presence",
        q: "A i shihni numrat e marketingut të paktën një herë në muaj?",
        fix: "Zgjidhni tre numra, si mesazhet, telefonatat dhe shitjet, dhe kontrollojini çdo muaj.",
      },
    ],
    qualify: {
      title: "Tri pyetje të shpejta, që këshillat t'ju përshtaten",
      business: {
        label: "Çfarë biznesi keni?",
        options: [
          "Restorant ose kafene",
          "Bukuri, klinikë ose mirëqenie",
          "Dyqan ose e-commerce",
          "Patundshmëri",
          "Hotel ose turizëm",
          "Palestër ose studio",
          "Diçka tjetër",
        ],
      },
      goal: {
        label: "Cili është qëllimi juaj kryesor për 90 ditët e ardhshme?",
        options: [
          "Më shumë mesazhe dhe rezervime",
          "Më shumë njerëz që hyjnë në dyqan",
          "Më shumë shitje online",
          "Një markë më e fortë",
        ],
      },
      who: {
        label: "Kush merret sot me marketingun tuaj?",
        options: [
          "E bëj vetë",
          "Dikush në ekipin tim",
          "Një agjenci ose freelancer",
          "Askush për momentin",
        ],
      },
      seeResult: "Shihni rezultatin",
    },
    result: {
      title: "Rezultati juaj",
      outOf: "nga 100",
      areasTitle: "Sipas fushave",
      areaScore: "{score} nga {max}",
      bands: {
        low: {
          title: "Shumë hapësirë për rritje",
          body: "Bazat ende nuk janë në vend. Ky është lajm i mirë: ndryshimet e para zakonisht janë më të lirat dhe më të shpejtat.",
        },
        mid: {
          title: "Bazë e mirë, me boshllëqe të qarta",
          body: "Disa gjëra funksionojnë mirë. Disa boshllëqe ndoshta ju kushtojnë klientë çdo javë.",
        },
        high: {
          title: "Në formë të mirë",
          body: "Bazat i keni të mbuluara. Rritja e radhës vjen nga testimi i ofertave, kreativëve dhe kanaleve të reja.",
        },
      },
      fixesTitle: "Ndryshimet që do të bënim të parat",
      allGood:
        "Nuk gjetëm boshllëqe në bazat. Në analizën falas shohim ofertat, kreativët dhe kanalet që mund të testoni më pas.",
      ctaTitle: "Doni që ta shohim nga afër?",
      ctaBody: "Na dërgoni profilin tuaj dhe ju kthejmë një analizë të shkurtër, të bazuar në këto përgjigje.",
      retake: "Bëjeni sërish",
      whatsapp: "Dërgoni rezultatin në WhatsApp",
      whatsappText:
        "Përshëndetje Direkt! Bëra vlerësimin e marketingut dhe mora {score}/100. Do të doja analizën falas.",
    },
    guide: {
      areasTitle: "Çfarë kontrollojmë",
      areasSub: "Dhjetë pyetje në tri fusha. Çdo «po» vlen 10 pikë.",
      points: "{n} pikë",
      scaleTitle: "Si lexohet rezultati",
      scaleSub: "Rezultati nga 0 deri në 100 ju vendos në një nga tri nivelet.",
      getTitle: "Çfarë merrni në fund",
      get: [
        "Rezultatin nga 100 dhe pikët për secilën fushë",
        "Deri në pesë ndryshime konkrete, sipas përgjigjeve tuaja",
        "Këshilla të përshtatura për llojin e biznesit dhe qëllimin tuaj",
        "Nëse doni, një analizë falas nga ekipi ynë në WhatsApp ose email",
      ],
      faqTitle: "Pyetje për vlerësimin",
      faq: [
        { q: "A është vërtet falas?", a: "Po. Rezultatin e shihni menjëherë në ekran, pa pagesë dhe pa detyrim." },
        { q: "A më duhet të jap email-in?", a: "Jo. Kontakti kërkohet vetëm nëse doni që ekipi ynë t'ju dërgojë analizën falas." },
        { q: "Çfarë ndodh me përgjigjet e mia?", a: "Përgjigjet mbeten në shfletuesin tuaj. Na arrijnë vetëm nëse plotësoni formularin për analizën falas." },
        { q: "Sa shpesh ta bëj?", a: "Një herë në tre muaj mjafton për të parë nëse ndryshimet që bëtë po funksionojnë." },
      ],
    },
    privacyNote: "Përgjigjet mbeten në shfletuesin tuaj, përveç nëse na i dërgoni.",
  },

  blog: {
    title: "Blog: marketing dixhital në praktikë",
    sub: "Udhëzime të shkurtra për bizneset në Shqipëri dhe Kosovë: reklama, rrjete sociale, Google dhe website.",
    read: "{n} min lexim",
    published: "Publikuar më",
    relatedTitle: "Doni ta bëjmë ne për ju?",
    relatedCta: "Shiko shërbimin",
    more: "Lexo artikullin",
    topicsTitle: "Temat",
    featured: "Më i ri",
    others: "Artikuj të tjerë",
  },

  faq: [
    {
      q: "Sa kushton?",
      a: "Varet nga kanalet dhe sasia e përmbajtjes. Paketat tona mujore nisin me menaxhimin e rrjeteve sociale dhe shkojnë deri te shërbimi i plotë. Fillimisht bëjmë analizën falas, pastaj ju dërgojmë një ofertë me shkrim me tarifë mujore fikse.",
    },
    {
      q: "A përfshihet buxheti i reklamave?",
      a: "Jo. Buxhetin e reklamave e paguani ju direkt te Meta, Google ose TikTok. Tarifa jonë mbulon strategjinë, kreativët, konfigurimin dhe menaxhimin, që çdo euro që shpenzoni për reklama të shihet në llogarinë tuaj.",
    },
    {
      q: "Sa shpejt do të shoh rezultate?",
      a: "Reklamat mund të sjellin mesazhe dhe telefonata që në javët e para. Përmbajtja organike dhe Google kërkojnë më shumë kohë, zakonisht disa muaj. Pritshmëritë për çdo kanal i vendosim në plan dhe raportojmë çdo muaj.",
    },
    {
      q: "A duhet të nënshkruaj një kontratë të gjatë?",
      a: "Paketat tona janë mujore. Çdo afat minimal shkruhet në ofertë para se të filloni, që të mos ketë surpriza.",
    },
    {
      q: "Kujt i përkasin faqet, llogaritë e reklamave dhe përmbajtja?",
      a: "Juve. Faqet, llogaritë e reklamave dhe fotot e videot që bëjmë për ju mbeten tuajat, çfarëdo që të ndodhë.",
    },
    {
      q: "A punoni në anglisht dhe jashtë Shqipërisë dhe Kosovës?",
      a: "Po. Punojmë në shqip dhe anglisht dhe mund të takohemi online. Përmbajtja dygjuhëshe ka rëndësi për bizneset që u shërbejnë diasporës dhe vizitorëve të huaj, ndaj është pjesë e mënyrës si punojmë.",
    },
    {
      q: "A i bëni vetë fotot dhe videot?",
      a: "Po. Prodhimi i përmbajtjes përfshihet në paketën Shërbim i plotë dhe mund t'u shtohet paketave të tjera. E planifikojmë xhirimin, vijmë në biznesin tuaj dhe i përpunojmë të gjitha për çdo kanal.",
    },
    {
      q: "Çfarë ju duhet nga unë?",
      a: "Qasje në faqet dhe llogaritë e reklamave, një telefonatë e shkurtër çdo muaj dhe miratime të shpejta kur ju dërgojmë përmbajtjen. Pjesën tjetër e bëjmë ne.",
    },
  ],

  footer: {
    tagline: "Marketing dixhital për bizneset në Shqipëri dhe Kosovë.",
    servicesTitle: "Services",
    companyTitle: "Company",
    contactTitle: "Contact",
    privacy: "Privacy",
    rights: "Të gjitha të drejtat e rezervuara.",
    registration: "NIPT",
    social: "Na ndiqni",
    colophon: "Shkruar me Mona Sans.",
  },

  notFound: {
    title: "Kjo faqe mori një rrugë tjetër.",
    body: "Lidhja mund të jetë e vjetër ose e shkruar gabim. Ja rruga direkte për t'u kthyer.",
    cta: "Kthehuni në faqen kryesore",
  },

  privacy: {
    title: "Njoftim privatësie",
    updated: "Përditësuar së fundi: tetor 2026",
    intro:
      "Ky njoftim shpjegon cilat të dhëna personale mbledh Direkt Marketing përmes këtij website-i dhe si i përdorim.",
    sections: [
      {
        title: "Çfarë mbledhim",
        body: "Kur përdorni formularët tanë, mbledhim atë që shkruani: lidhjen e profilit ose të website-it të biznesit, një numër telefoni ose adresë email-i dhe, nëse i shtoni, emrin, një mesazh dhe përgjigjet e vlerësimit. Ofruesi ynë i hostingut përpunon gjithashtu të dhëna teknike standarde, si adresat IP, për ta shërbyer faqen në mënyrë të sigurt.",
      },
      {
        title: "Pse i përdorim",
        body: "Vetëm për t'iu përgjigjur kërkesës suaj, për të përgatitur analizën dhe, nëse e kërkoni, për t'ju dërguar një ofertë. Nuk i shesim të dhënat tuaja dhe nuk ju shtojmë në buletine pa pëlqimin tuaj.",
      },
      {
        title: "Sa kohë i ruajmë",
        body: "Të dhënat e kërkesave i ruajmë deri në 12 muaj pas kontaktit të fundit. Nëse bëheni klient, i ruajmë për aq kohë sa kërkojnë kontrata dhe ligji.",
      },
      {
        title: "Me kë i ndajmë",
        body: "Vetëm me ofrues shërbimesh që na ndihmojnë ta mbajmë këtë website dhe të marrim mesazhe, sipas marrëveshjeve që i mbrojnë të dhënat tuaja. Nuk ndajmë asgjë tjetër, përveç kur e kërkon ligji.",
      },
      {
        title: "Vlerësimi i marketingut",
        body: "Vlerësimi funksionon në shfletuesin tuaj. Përgjigjet nuk na dërgohen, përveç nëse plotësoni formularin në faqen e rezultatit.",
      },
      {
        title: "Të drejtat tuaja",
        body: "Në çdo kohë mund të kërkoni t'i shihni, t'i korrigjoni ose t'i fshini të dhënat tuaja, ose të kundërshtoni mënyrën si i përdorim. Na shkruani në {email}. Mund t'i drejtoheni edhe Komisionerit për të Drejtën e Informimit dhe Mbrojtjen e të Dhënave Personale në Shqipëri, ose Agjencisë për Informim dhe Privatësi në Kosovë.",
      },
    ],
  },

  innerPages: {
    railPrev: "Shërbimi i mëparshëm",
    railNext: "Shërbimi tjetër",
    privacyToc: "Në këtë faqe",
  },

  common: {
    source: "Burimi",
    optional: "opsionale",
    learnMore: "Më shumë",
    sample: "Shembull",
  },
};

export default sq;
