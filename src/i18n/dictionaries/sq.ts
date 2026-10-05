import type { Dictionary } from "./en";

/**
 * Teksti në shqip. Duhet të ketë saktësisht të njëjtën strukturë si en.ts.
 * Shqipe standarde, me "ju" në drejtim të klientit.
 */
const sq: Dictionary = {
  meta: {
    siteTitle: "Direkt Marketing | Agjenci marketingu dixhital për Shqipërinë dhe Kosovën",
    titleTemplate: "%s | Direkt Marketing",
    description:
      "Rrjete sociale, reklama me pagesë, foto e video dhe website për bizneset në Shqipëri dhe Kosovë. Një ekip, numra të qartë çdo muaj dhe një analizë falas për të filluar.",
    ogTagline: "Direkt te klienti juaj i radhës.",
  },

  nav: {
    services: "Shërbimet",
    packages: "Paketat",
    check: "Vlerësimi falas",
    about: "Rreth nesh",
    contact: "Kontakt",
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
      title: "Direkt te klienti juaj i radhës.",
      titleLead: "Direkt te klienti",
      titleTail: "juaj i radhës.",
      carousel: { pause: "Ndalo fotot", play: "Luaj fotot", show: "Shfaq foton {n}" },
      sub: "Rrjete sociale, reklama, foto e video dhe website për bizneset në Shqipëri dhe Kosovë. Një ekip, numra të qartë çdo muaj.",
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
      title: "Pesë shërbime. Një ekip që i lidh bashkë.",
      sub: "Zgjidhni një, ose na lini të merremi me gjithçka. Çdo shërbim matet me të njëjtin qëllim: më shumë klientë.",
      indexLabel: "Pesë shërbimet",
      more: "Shihni gjithçka që përfshihet",
    },
    market: {
      title: "Klientët tuaj janë tashmë në telefon.",
      sub: "Sa njerëz mund të arrijnë sot reklamat në rrjetet sociale, sipas DataReportal.",
      stats: [
        {
          value: "1,35 mln",
          label: "njerëz në Shqipëri mund të arrihen me reklama në Instagram",
          source: "DataReportal, Digital 2026: Albania (të dhëna të tetorit 2025)",
          href: "https://datareportal.com/reports/digital-2026-albania",
        },
        {
          value: "1,23 mln",
          label: "të rritur në Shqipëri mund të arrihen me reklama në TikTok",
          source: "DataReportal, Digital 2026: Albania (të dhëna të tetorit 2025)",
          href: "https://datareportal.com/reports/digital-2026-albania",
        },
        {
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
    final: {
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
    items: {
      "social-media": {
        name: "Menaxhim i rrjeteve sociale",
        short: "Plan, përmbajtje dhe komunikim me ndjekësit në Instagram, Facebook dhe TikTok.",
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
      },
      "paid-ads": {
        name: "Reklama me pagesë",
        short: "Fushata në Meta, Google dhe TikTok me një qëllim, buxhet të caktuar dhe matje të vërtetë.",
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
      },
      "content-video": {
        name: "Prodhim përmbajtjeje dhe video",
        short: "Ditë xhirimi foto dhe video në biznesin tuaj, të përpunuara për çdo kanal.",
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
      },
      branding: {
        name: "Branding dhe dizajn",
        short: "Logo, ngjyra, shkrime dhe shabllone që ju bëjnë të njohshëm kudo.",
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
      },
      websites: {
        name: "Website dhe landing page",
        short: "Website dhe landing page të shpejta, të ndërtuara për t'i kthyer vizitat në kërkesa.",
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
    privacyNote: "Përgjigjet mbeten në shfletuesin tuaj, përveç nëse na i dërgoni.",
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
    servicesTitle: "Shërbimet",
    companyTitle: "Kompania",
    contactTitle: "Kontakt",
    privacy: "Privatësia",
    rights: "Të gjitha të drejtat e rezervuara.",
    registration: "NIPT",
    social: "Na ndiqni",
    colophon: "Shkruar me Mona Sans. Fotografitë nga Unsplash.",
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
