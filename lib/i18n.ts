/**
 * Public-site translations. English is the reference dictionary; German must
 * have exactly the same shape (checked by tests/i18n.test.ts).
 *
 * Database content (projects, skills, career entries, certificates) is authored
 * in the dashboard and is shown as written. The dictionaries only cover the
 * interface around it.
 */

export const LOCALES = ["en", "de"] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = "en"
export const LOCALE_COOKIE = "locale"
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value)
}

const en = {
  nav: {
    home: "Home",
    projects: "Work",
    about: "About",
    contact: "Contact",
    newsletter: "Newsletter",
    menu: "Menu",
    close: "Close menu",
    theme: "Theme",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    language: "Language",
    account: "Account",
    dashboard: "Dashboard",
    settings: "Settings",
    logout: "Sign out",
    login: "Sign in",
    register: "Register",
    talk: "Let's talk",
  },
  common: {
    skipToContent: "Skip to content",
    opensInNewTab: "opens in a new tab",
    present: "today",
    backToTop: "Back to top",
    loading: "Loading",
  },
  stack: {
    empty: "No technologies listed yet.",
    coreLegend: "Filled entries are my first choice for client work.",
    categories: {
      Languages: "Languages",
      Frontend: "Frontend",
      "Backend & APIs": "Backend & APIs",
      Databases: "Databases",
      "Cloud & Hosting": "Cloud & hosting",
      "DevOps & CI/CD": "DevOps & CI/CD",
      Testing: "Testing",
      "Mobile & Desktop": "Mobile & desktop",
      "AI & Automation": "AI & automation",
      "Bots & Integrations": "Bots & integrations",
    } as Record<string, string>,
  },
  certificates: {
    empty: "No certificates listed yet.",
    proof: "Proof",
    issued: "Issued",
  },
  newsletterForm: {
    title: "Subscribe to my newsletter",
    description: "Get notified about new projects, skills, and career updates",
    namePlaceholder: "Your name (optional)",
    emailPlaceholder: "Your email address",
    subscribe: "Subscribe",
    subscribing: "Subscribing...",
    successTitle: "Subscription successful!",
    successText: "Please check your email to confirm your subscription.",
    errorTitle: "Subscription failed",
    errorText: "Something went wrong",
    manageBefore: "Prefer to opt out? Manage your inbox anytime on the",
    manageLink: "newsletter preferences page",
    manageAfter: ".",
  },
  newsletterPage: {
    kicker: "Newsletter",
    title: "Notes from the workshop",
    lead: "A short email when something ships: a project, a certificate, a change worth mentioning. No fixed schedule, no filler.",
    whatTitle: "What you get",
    items: [
      {
        title: "New projects",
        text: "Launches and larger updates, with links to the code or the live site.",
      },
      {
        title: "Skills and career",
        text: "New certificates, technologies and roles, when they are worth a note.",
      },
      {
        title: "Occasional notes",
        text: "What I am building, what broke, and what I learned from it.",
      },
    ],
    manageTitle: "Already subscribed?",
    manageText: "Every email includes a personal link to change topics or unsubscribe.",
    preferencesLink: "Manage preferences",
    privacyTitle: "Privacy",
    privacyText:
      "Double opt-in, no third-party tracking, and your address is only used for this newsletter.",
  },
  notFound: {
    kicker: "Error 404",
    title: "This page does not exist",
    text: "The link may be old or mistyped. Try the start page or browse the projects.",
    home: "Go to the start page",
    projects: "See projects",
  },
  home: {
    eyebrow: "Full-stack developer · Founder of UplyTech",
    location: "Itzehoe, Germany",
    lead: "I build software end to end: the interface, the API behind it, and the server that keeps it running.",
    secondary: "For companies, clubs and founders. Remote or on site.",
    ctaWork: "See selected work",
    ctaContact: "Write a message",
    copyEmail: "Copy email",
    copied: "Copied",
    copyFailed: "Could not copy",
    availability: "Open to client projects, freelance work and a permanent role.",
    facts: {
      basedIn: "Based in",
      role: "Role",
      roleValue: "Founder, UplyTech",
      codingSince: "Building software since",
      languages: "Languages",
      languagesValue: "German (native), English",
      place: "Itzehoe, Schleswig-Holstein",
    },
    work: {
      kicker: "01 / Work",
      title: "Selected work",
      description: "Apps, tools and platforms I have built and keep running.",
      action: "All projects",
    },
    about: {
      kicker: "02 / About",
      title: "Behind the code",
      description:
        "Self-taught developer from Itzehoe, founder of UplyTech, and someone who likes to own a project from the first sketch to the running server.",
      action: "More about me",
    },
    services: {
      kicker: "03 / Services",
      title: "What I do",
      description: "For companies, clubs and founders.",
      items: [
        {
          title: "Websites & web apps",
          text: "Company sites, web apps and dashboards, usually Next.js or React with a Node.js or Laravel backend.",
        },
        {
          title: "Custom software",
          text: "Internal tools, admin panels, CLIs and desktop apps with Electron.",
        },
        {
          title: "APIs & bots",
          text: "REST and GraphQL APIs with authentication, plus Discord bots with their own dashboard.",
        },
        {
          title: "Hosting & operations",
          text: "Linux servers with Docker and Nginx, CI/CD on GitHub Actions, hosting and technical support.",
        },
        {
          title: "AI & automation",
          text: "Connecting tools and taking repetitive work off your plate.",
        },
        {
          title: "Consulting",
          text: "Picking a stack, scoping a project, or cleaning up an existing codebase.",
        },
      ],
    },
    stack: {
      kicker: "04 / Stack",
      title: "Tools of the trade",
      description: "What I reach for first, grouped by area.",
      action: "The full stack",
    },
    certificates: {
      kicker: "05 / Certificates",
      title: "Proof of learning",
      description: "Courses from freeCodeCamp, LinkedIn Learning and Programming Hub.",
      action: "All certificates",
    },
    studio: {
      kicker: "06 / Studio",
      title: "UplyTech",
      lead: "The community and studio behind much of my work.",
      text: "UplyTech develops software and digital services: open-source tools, web projects, and the infrastructure they run on. It has existed as a community since 2021; the GitHub organisation followed in March 2024.",
      note: "Capacity is rented in EU data centres and operated by UplyTech. The hardware belongs to the providers.",
      site: "uplytech.de",
      github: "GitHub",
      tags: ["Open source", "Web & APIs", "Hosting & operations", "Discord bots"],
    },
    contact: {
      kicker: "07 / Contact",
      title: "Have something in mind?",
      text: "Tell me what you want to build, or what is not working. I read every message myself and answer in German or English.",
      cta: "Write a message",
      mail: "Or send an email directly",
    },
  },
  about: {
    kicker: "About",
    title: "I like software that is still running years later.",
    lead: "I am Tim Hauke, a self-taught full-stack developer from Itzehoe in northern Germany. I plan, build and operate software, from the first sketch to the server it runs on.",
    storyTitle: "The short version",
    story: [
      "I started with HTML, CSS and JavaScript at twelve, learned from YouTube tutorials, and ran my first Minecraft network while I was still at school. That is where I learned to think in systems: a website, a bot, a database and the machine underneath all of it.",
      "Today I work across the whole stack: React and Next.js on the front, Node.js, Python, Go or PHP on the back, MySQL, PostgreSQL or MongoDB for data, and Linux, Docker and Nginx for the machines. UplyTech is the community and studio around it, founded in 2021.",
      "Most of my projects start as fixes for my own problems: a music bot for my Discord server, a script that redeploys apps when I push, a cooking app because the existing ones wanted my data. That is still how I like to work: understand the problem, build the smallest good thing, then keep it running.",
    ],
    jump: {
      career: "Career",
      stack: "Stack",
      certificates: "Certificates",
      contact: "Contact",
    },
    facts: {
      basedIn: "Based in",
      languages: "Languages",
      education: "Education",
      openTo: "Open to",
      focus: "Focus",
      focusValue: "Full-stack development, APIs, hosting and operations",
    },
    career: {
      kicker: "01 / Career",
      title: "Where I have worked",
      description: "Software, clubs and teams since 2017, followed by work outside IT.",
    },
    otherRoles: {
      title: "Other jobs and internships",
      description: "Work outside software, from school internships to phone jobs.",
    },
    stack: {
      kicker: "02 / Stack",
      title: "What I work with",
      description:
        "Everything listed here appears in my own code, public or private. Filled entries are my first choice for client work.",
    },
    operations: {
      kicker: "03 / Operations",
      title: "I run what I ship",
      description:
        "Linux servers, containers, certificates and backups are part of the job, not an afterthought.",
      text: "Capacity is rented in EU data centres and operated by UplyTech: containers, routing, certificates, backups and monitoring are ours, the hardware belongs to the providers.",
      link: "See what UplyTech does",
    },
    openSource: {
      kicker: "04 / Open source",
      title: "Code you can read",
      description: "Projects with a public repository. Everything else lives on my GitHub profile.",
      action: "GitHub profile",
    },
    certificates: {
      kicker: "05 / Certificates",
      title: "Certificates",
      description:
        "Online courses from freeCodeCamp, LinkedIn Learning and Programming Hub. Links go to a public verification page where one exists, otherwise to the PDF.",
    },
    contact: {
      kicker: "06 / Contact",
      title: "Get in touch",
      text: "Write in German or English. I answer every message myself.",
      cta: "Write a message",
      projects: "See projects",
    },
  },
  projects: {
    kicker: "Work",
    title: "Projects",
    description:
      "Most of them started as fixes for my own problems. The open-source ones link to their code.",
    filterLabel: "Filter projects by technology",
    all: "All",
    countAll: "{count} projects",
    countFiltered: "{visible} of {total} projects use {tech}",
    empty: "No projects published yet.",
    emptyHint: "The code is on GitHub in the meantime.",
    detail: {
      label: "Project",
      back: "All projects",
      overview: "Overview",
      live: "Live site",
      code: "Code on GitHub",
      details: "Details",
      features: "Features",
      noFeatures: "No features listed yet.",
      technologies: "Technologies used",
      process: "Development process",
      processEmpty: "Not written up yet.",
      challenges: "Challenges faced",
      future: "Future plans",
      logs: "Project logs",
      share: "Share",
      copyLink: "Copy link",
      copied: "Copied",
      copyFailed: "Copy failed",
      copyFailedText: "Please copy the link manually.",
      shareText: "Share it with collaborators or leave a reaction.",
      stack: "Stack",
      links: "Links",
      meta: "At a glance",
      published: "Published",
      updated: "Updated",
    },
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk.",
    lead: "A project, a question, or a problem that needs a second pair of eyes: write in German or English.",
    direct: "Direct",
    email: "Email",
    location: "Location",
    profiles: "Elsewhere",
    response: "What happens next",
    responseText:
      "Every enquiry lands directly in my inbox. I review project details personally before we jump on a call, so the conversation can focus on solutions instead of introductions.",
    steps: [
      "Share what you are building, the current state and the rough timeline.",
      "You get a short summary with next steps, open questions and who does what.",
      "We work transparently, and you keep access to code and documentation.",
    ],
    form: {
      title: "Send a message",
      description: "Fill in the form and I will get back to you as soon as I can.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      subject: "Subject",
      subjectPlaceholder: "What is it about?",
      subjectHelper: "Optional. Leave it blank if you want me to suggest a topic.",
      message: "Message",
      messagePlaceholder: "What can I help you with?",
      privacyBefore:
        "I agree that my details may be used to process and answer my enquiry as described in the",
      privacyLink: "privacy policy",
      privacyAfter: ".",
      submit: "Send message",
      sending: "Sending...",
      required: "Please fill in the required fields.",
      sentTitle: "Message sent",
      sentText: "Thank you for your message. I will get back to you soon.",
      errorTitle: "Message not sent",
      errorText: "Please try again in a moment.",
      invalidName: "Please enter your name (at least 2 characters).",
      invalidEmail: "Please enter a valid email address.",
      invalidMessage: "The message should be at least 10 characters long.",
      invalidPrivacy: "Please accept the privacy notice.",
    },
    resourcesTitle: "More context",
    resources: {
      projects: "Detailed project breakdowns",
      about: "Background, stack and certificates",
      faq: "Questions and answers",
    },
  },
  footer: {
    tagline: "Full-stack developer in Itzehoe. Founder of UplyTech.",
    site: "Site",
    elsewhere: "Elsewhere",
    legal: "Legal",
    newsletter: "Newsletter",
    newsletterHint:
      "A short note when a project launches or changes a lot. Unsubscribe with one click.",
    privacy: "Privacy",
    imprint: "Imprint",
    cookies: "Cookie settings",
    source: "Source",
    rights: "All rights reserved.",
  },
  faq: {
    kicker: "Questions",
    title: "Questions and answers",
    description: "Short answers about community profiles, the newsletter and contact.",
    items: [
      {
        q: "Can I register just to leave feedback?",
        a: "Yes. A free community profile lets you react to and comment on projects. It gives you no access to admin tools.",
      },
      {
        q: "How do I unsubscribe from the newsletter?",
        a: "Every email has an unsubscribe link. It opens a page that shows your address. Unsubscribe with one click or change individual topics, no login needed.",
      },
      {
        q: "Who reads my message?",
        a: "Messages from the contact form go straight to my inbox, and I answer them myself by email.",
      },
      {
        q: "Do you send marketing emails after I unsubscribe?",
        a: "No. After you unsubscribe, you get no more newsletters unless you sign up again.",
      },
    ],
  },
}

export type Dictionary = typeof en

const de: Dictionary = {
  nav: {
    home: "Start",
    projects: "Projekte",
    about: "Über mich",
    contact: "Kontakt",
    newsletter: "Newsletter",
    menu: "Menü",
    close: "Menü schließen",
    theme: "Design",
    themeLight: "Hell",
    themeDark: "Dunkel",
    themeSystem: "System",
    language: "Sprache",
    account: "Konto",
    dashboard: "Dashboard",
    settings: "Einstellungen",
    logout: "Abmelden",
    login: "Anmelden",
    register: "Registrieren",
    talk: "Lass uns reden",
  },
  common: {
    skipToContent: "Zum Inhalt springen",
    opensInNewTab: "öffnet in einem neuen Tab",
    present: "heute",
    backToTop: "Nach oben",
    loading: "Wird geladen",
  },
  stack: {
    empty: "Noch keine Technologien hinterlegt.",
    coreLegend: "Ausgefüllte Einträge sind meine erste Wahl für Kundenarbeit.",
    categories: {
      Languages: "Sprachen",
      Frontend: "Frontend",
      "Backend & APIs": "Backend & APIs",
      Databases: "Datenbanken",
      "Cloud & Hosting": "Cloud & Hosting",
      "DevOps & CI/CD": "DevOps & CI/CD",
      Testing: "Tests",
      "Mobile & Desktop": "Mobile & Desktop",
      "AI & Automation": "KI & Automatisierung",
      "Bots & Integrations": "Bots & Integrationen",
    },
  },
  certificates: {
    empty: "Noch keine Zertifikate hinterlegt.",
    proof: "Nachweis",
    issued: "Ausgestellt",
  },
  newsletterForm: {
    title: "Meinen Newsletter abonnieren",
    description: "Neuigkeiten zu Projekten, Skills und Werdegang per E-Mail",
    namePlaceholder: "Dein Name (optional)",
    emailPlaceholder: "Deine E-Mail-Adresse",
    subscribe: "Abonnieren",
    subscribing: "Wird abonniert...",
    successTitle: "Anmeldung erfolgreich!",
    successText: "Bitte prüfe deine E-Mail, um die Anmeldung zu bestätigen.",
    errorTitle: "Anmeldung fehlgeschlagen",
    errorText: "Etwas ist schiefgelaufen",
    manageBefore: "Lieber abbestellen? Verwalte dein Postfach jederzeit auf der",
    manageLink: "Newsletter-Einstellungen",
    manageAfter: ".",
  },
  newsletterPage: {
    kicker: "Newsletter",
    title: "Notizen aus der Werkstatt",
    lead: "Eine kurze E-Mail, wenn etwas fertig wird: ein Projekt, ein Zertifikat, eine Änderung, die sich lohnt. Kein fester Rhythmus, keine Fülltexte.",
    whatTitle: "Was du bekommst",
    items: [
      {
        title: "Neue Projekte",
        text: "Starts und größere Updates, mit Links zum Code oder zur Live-Seite.",
      },
      {
        title: "Skills und Werdegang",
        text: "Neue Zertifikate, Technologien und Stationen, wenn sie einen Hinweis wert sind.",
      },
      {
        title: "Gelegentliche Notizen",
        text: "Woran ich baue, was kaputtging und was ich daraus gelernt habe.",
      },
    ],
    manageTitle: "Schon angemeldet?",
    manageText:
      "Jede E-Mail enthält einen persönlichen Link, um Themen zu ändern oder dich abzumelden.",
    preferencesLink: "Einstellungen verwalten",
    privacyTitle: "Datenschutz",
    privacyText:
      "Double-Opt-in, kein Tracking durch Dritte, und deine Adresse wird nur für diesen Newsletter genutzt.",
  },
  notFound: {
    kicker: "Fehler 404",
    title: "Diese Seite gibt es nicht",
    text: "Der Link ist vielleicht alt oder falsch geschrieben. Versuch die Startseite oder sieh dir die Projekte an.",
    home: "Zur Startseite",
    projects: "Projekte ansehen",
  },
  home: {
    eyebrow: "Full-Stack-Entwickler · Gründer von UplyTech",
    location: "Itzehoe, Deutschland",
    lead: "Ich baue Software von Anfang bis Ende: die Oberfläche, die API dahinter und den Server, der sie am Laufen hält.",
    secondary: "Für Unternehmen, Vereine und Gründer. Remote oder vor Ort.",
    ctaWork: "Ausgewählte Projekte",
    ctaContact: "Nachricht schreiben",
    copyEmail: "E-Mail kopieren",
    copied: "Kopiert",
    copyFailed: "Kopieren fehlgeschlagen",
    availability: "Offen für Kundenprojekte, Freelance-Arbeit und eine Festanstellung.",
    facts: {
      basedIn: "Standort",
      role: "Rolle",
      roleValue: "Gründer, UplyTech",
      codingSince: "Entwicklung seit",
      languages: "Sprachen",
      languagesValue: "Deutsch (Muttersprache), Englisch",
      place: "Itzehoe, Schleswig-Holstein",
    },
    work: {
      kicker: "01 / Arbeit",
      title: "Ausgewählte Projekte",
      description: "Apps, Tools und Plattformen, die ich gebaut habe und weiterbetreibe.",
      action: "Alle Projekte",
    },
    about: {
      kicker: "02 / Über mich",
      title: "Hinter dem Code",
      description:
        "Autodidakt aus Itzehoe, Gründer von UplyTech, und jemand, der ein Projekt gern von der ersten Skizze bis zum laufenden Server selbst verantwortet.",
      action: "Mehr über mich",
    },
    services: {
      kicker: "03 / Leistungen",
      title: "Was ich mache",
      description: "Für Unternehmen, Vereine und Gründer.",
      items: [
        {
          title: "Websites & Web-Apps",
          text: "Firmenwebsites, Web-Apps und Dashboards, meist mit Next.js oder React und einem Node.js- oder Laravel-Backend.",
        },
        {
          title: "Individuelle Software",
          text: "Interne Tools, Admin-Panels, CLIs und Desktop-Apps mit Electron.",
        },
        {
          title: "APIs & Bots",
          text: "REST- und GraphQL-APIs mit Authentifizierung, dazu Discord-Bots mit eigenem Dashboard.",
        },
        {
          title: "Hosting & Betrieb",
          text: "Linux-Server mit Docker und Nginx, CI/CD über GitHub Actions, Hosting und technischer Support.",
        },
        {
          title: "KI & Automatisierung",
          text: "Werkzeuge verbinden und wiederkehrende Arbeit abnehmen.",
        },
        {
          title: "Beratung",
          text: "Stack auswählen, Projekt zuschneiden oder eine bestehende Codebasis aufräumen.",
        },
      ],
    },
    stack: {
      kicker: "04 / Technik",
      title: "Mein Werkzeugkasten",
      description: "Womit ich zuerst arbeite, nach Bereichen gruppiert.",
      action: "Der ganze Stack",
    },
    certificates: {
      kicker: "05 / Zertifikate",
      title: "Belegte Weiterbildung",
      description: "Kurse von freeCodeCamp, LinkedIn Learning und Programming Hub.",
      action: "Alle Zertifikate",
    },
    studio: {
      kicker: "06 / Studio",
      title: "UplyTech",
      lead: "Die Community und das Studio hinter einem großen Teil meiner Arbeit.",
      text: "UplyTech entwickelt Software und digitale Dienste: Open-Source-Werkzeuge, Webprojekte und die Infrastruktur, auf der sie laufen. Die Community gibt es seit 2021, die GitHub-Organisation seit März 2024.",
      note: "Kapazität wird in EU-Rechenzentren gemietet und von UplyTech selbst betrieben. Die Hardware gehört den Anbietern.",
      site: "uplytech.de",
      github: "GitHub",
      tags: ["Open Source", "Web & APIs", "Hosting & Betrieb", "Discord-Bots"],
    },
    contact: {
      kicker: "07 / Kontakt",
      title: "Etwas im Kopf?",
      text: "Erzähl mir, was du bauen willst, oder was gerade nicht läuft. Ich lese jede Nachricht selbst und antworte auf Deutsch oder Englisch.",
      cta: "Nachricht schreiben",
      mail: "Oder direkt eine E-Mail schreiben",
    },
  },
  about: {
    kicker: "Über mich",
    title: "Ich mag Software, die in ein paar Jahren noch läuft.",
    lead: "Ich bin Tim Hauke, Autodidakt und Full-Stack-Entwickler aus Itzehoe in Norddeutschland. Ich plane, baue und betreibe Software, von der ersten Skizze bis zum Server, auf dem sie läuft.",
    storyTitle: "Die Kurzfassung",
    story: [
      "Mit zwölf Jahren habe ich mit HTML, CSS und JavaScript angefangen, aus YouTube-Tutorials gelernt und noch zur Schulzeit mein erstes Minecraft-Netzwerk betrieben. Dort habe ich gelernt, in Systemen zu denken: Website, Bot, Datenbank und die Maschine darunter.",
      "Heute arbeite ich über den ganzen Stack: React und Next.js im Frontend, Node.js, Python, Go oder PHP im Backend, MySQL, PostgreSQL oder MongoDB für Daten und Linux, Docker und Nginx für die Server. UplyTech ist die Community und das Studio drumherum, gegründet 2021.",
      "Die meisten meiner Projekte beginnen als Lösung für ein eigenes Problem: ein Musik-Bot für meinen Discord-Server, ein Skript, das Apps nach einem Push neu ausrollt, eine Koch-App, weil die vorhandenen meine Daten wollten. So arbeite ich bis heute gern: Problem verstehen, das kleinste gute Ding bauen und es dann am Laufen halten.",
    ],
    jump: {
      career: "Werdegang",
      stack: "Technik",
      certificates: "Zertifikate",
      contact: "Kontakt",
    },
    facts: {
      basedIn: "Standort",
      languages: "Sprachen",
      education: "Ausbildung",
      openTo: "Offen für",
      focus: "Schwerpunkt",
      focusValue: "Full-Stack-Entwicklung, APIs, Hosting und Betrieb",
    },
    career: {
      kicker: "01 / Werdegang",
      title: "Wo ich gearbeitet habe",
      description: "Software, Vereine und Teams seit 2017, danach auch Arbeit außerhalb der IT.",
    },
    otherRoles: {
      title: "Weitere Jobs und Praktika",
      description: "Arbeit außerhalb der Software, von Schulpraktika bis zu Telefonjobs.",
    },
    stack: {
      kicker: "02 / Technik",
      title: "Womit ich arbeite",
      description:
        "Alles hier steht in meinem eigenen Code, öffentlich oder privat. Ausgefüllte Einträge sind meine erste Wahl für Kundenarbeit.",
    },
    operations: {
      kicker: "03 / Betrieb",
      title: "Ich betreibe, was ich baue",
      description:
        "Linux-Server, Container, Zertifikate und Sicherungen gehören zur Arbeit, nicht ans Ende.",
      text: "Kapazität wird in EU-Rechenzentren gemietet und von UplyTech betrieben: Container, Routing, Zertifikate, Sicherungen und Überwachung liegen bei uns, die Hardware bei den Anbietern.",
      link: "Was UplyTech macht",
    },
    openSource: {
      kicker: "04 / Open Source",
      title: "Code zum Nachlesen",
      description:
        "Projekte mit öffentlichem Repository. Alles andere liegt in meinem GitHub-Profil.",
      action: "GitHub-Profil",
    },
    certificates: {
      kicker: "05 / Zertifikate",
      title: "Zertifikate",
      description:
        "Online-Kurse von freeCodeCamp, LinkedIn Learning und Programming Hub. Links führen zu einer öffentlichen Prüfseite, wenn es eine gibt, sonst zum PDF.",
    },
    contact: {
      kicker: "06 / Kontakt",
      title: "Melde dich",
      text: "Schreib auf Deutsch oder Englisch. Ich antworte auf jede Nachricht selbst.",
      cta: "Nachricht schreiben",
      projects: "Projekte ansehen",
    },
  },
  projects: {
    kicker: "Arbeit",
    title: "Projekte",
    description:
      "Die meisten begannen als Lösung für ein eigenes Problem. Die Open-Source-Projekte verlinken ihren Code.",
    filterLabel: "Projekte nach Technologie filtern",
    all: "Alle",
    countAll: "{count} Projekte",
    countFiltered: "{visible} von {total} Projekten nutzen {tech}",
    empty: "Noch keine Projekte veröffentlicht.",
    emptyHint: "Der Code liegt in der Zwischenzeit auf GitHub.",
    detail: {
      label: "Projekt",
      back: "Alle Projekte",
      overview: "Überblick",
      live: "Live-Seite",
      code: "Code auf GitHub",
      details: "Details",
      features: "Funktionen",
      noFeatures: "Noch keine Funktionen hinterlegt.",
      technologies: "Verwendete Technologien",
      process: "Entwicklungsprozess",
      processEmpty: "Noch nicht ausgeschrieben.",
      challenges: "Herausforderungen",
      future: "Weitere Pläne",
      logs: "Projekt-Logs",
      share: "Teilen",
      copyLink: "Link kopieren",
      copied: "Kopiert",
      copyFailed: "Kopieren fehlgeschlagen",
      copyFailedText: "Bitte kopiere den Link manuell.",
      shareText: "Teile es mit Kollegen oder hinterlasse eine Reaktion.",
      stack: "Technik",
      links: "Links",
      meta: "Auf einen Blick",
      published: "Veröffentlicht",
      updated: "Aktualisiert",
    },
  },
  contact: {
    kicker: "Kontakt",
    title: "Lass uns reden.",
    lead: "Ein Projekt, eine Frage oder ein Problem, das einen zweiten Blick braucht: schreib auf Deutsch oder Englisch.",
    direct: "Direkt",
    email: "E-Mail",
    location: "Standort",
    profiles: "Anderswo",
    response: "Wie es weitergeht",
    responseText:
      "Jede Anfrage landet direkt in meinem Postfach. Ich sehe mir die Projektdetails selbst an, bevor wir sprechen, damit das Gespräch direkt um die Lösung gehen kann.",
    steps: [
      "Erzähl, was du baust, wo du gerade stehst und wie der Zeitrahmen aussieht.",
      "Du bekommst eine kurze Zusammenfassung mit nächsten Schritten, offenen Fragen und Zuständigkeiten.",
      "Wir arbeiten transparent, und Code und Dokumentation bleiben bei dir.",
    ],
    form: {
      title: "Nachricht senden",
      description: "Füll das Formular aus, ich melde mich so schnell wie möglich.",
      name: "Name",
      namePlaceholder: "Dein Name",
      email: "E-Mail",
      emailPlaceholder: "du@example.com",
      subject: "Betreff",
      subjectPlaceholder: "Worum geht es?",
      subjectHelper: "Optional. Lass es leer, wenn ich ein Thema vorschlagen soll.",
      message: "Nachricht",
      messagePlaceholder: "Womit kann ich helfen?",
      privacyBefore:
        "Ich bin einverstanden, dass meine Angaben zur Bearbeitung und Beantwortung meiner Anfrage genutzt werden, wie in der",
      privacyLink: "Datenschutzerklärung",
      privacyAfter: " beschrieben.",
      submit: "Nachricht senden",
      sending: "Wird gesendet...",
      required: "Bitte füll die Pflichtfelder aus.",
      sentTitle: "Nachricht gesendet",
      sentText: "Danke für deine Nachricht. Ich melde mich bald.",
      errorTitle: "Nachricht nicht gesendet",
      errorText: "Bitte versuch es gleich noch einmal.",
      invalidName: "Bitte gib deinen Namen an (mindestens 2 Zeichen).",
      invalidEmail: "Bitte gib eine gültige E-Mail-Adresse an.",
      invalidMessage: "Die Nachricht sollte mindestens 10 Zeichen lang sein.",
      invalidPrivacy: "Bitte akzeptiere den Datenschutzhinweis.",
    },
    resourcesTitle: "Mehr Kontext",
    resources: {
      projects: "Projekte im Detail",
      about: "Hintergrund, Stack und Zertifikate",
      faq: "Fragen und Antworten",
    },
  },
  footer: {
    tagline: "Full-Stack-Entwickler in Itzehoe. Gründer von UplyTech.",
    site: "Seite",
    elsewhere: "Anderswo",
    legal: "Rechtliches",
    newsletter: "Newsletter",
    newsletterHint:
      "Kurze Nachricht, wenn ein Projekt erscheint oder sich stark ändert. Abmeldung mit einem Klick.",
    privacy: "Datenschutz",
    imprint: "Impressum",
    cookies: "Cookie-Einstellungen",
    source: "Quellcode",
    rights: "Alle Rechte vorbehalten.",
  },
  faq: {
    kicker: "Fragen",
    title: "Fragen und Antworten",
    description: "Kurze Antworten zu Community-Profil, Newsletter und Kontakt.",
    items: [
      {
        q: "Kann ich mich nur für Feedback registrieren?",
        a: "Ja. Ein kostenloses Community-Profil lässt dich Projekte kommentieren und bewerten. Zugriff auf Admin-Werkzeuge bekommst du dadurch nicht.",
      },
      {
        q: "Wie melde ich mich vom Newsletter ab?",
        a: "Jede E-Mail enthält einen Abmeldelink. Er öffnet eine Seite mit deiner Adresse. Dort kannst du mit einem Klick abbestellen oder einzelne Themen ändern, ohne Anmeldung.",
      },
      {
        q: "Wer liest meine Nachricht?",
        a: "Nachrichten aus dem Kontaktformular landen direkt in meinem Postfach, und ich antworte selbst per E-Mail.",
      },
      {
        q: "Bekomme ich nach der Abmeldung noch Werbe-E-Mails?",
        a: "Nein. Nach der Abmeldung bekommst du keine Newsletter mehr, außer du meldest dich erneut an.",
      },
    ],
  },
}

const dictionaries: Record<Locale, Dictionary> = { en, de }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE]
}

export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}

export function localeTag(locale: Locale): string {
  return locale === "de" ? "de-DE" : "en-GB"
}

export function formatMonthYear(date: Date | string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeTag(locale), {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date))
}
