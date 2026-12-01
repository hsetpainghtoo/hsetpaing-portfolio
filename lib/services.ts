/* The services page reads everything from this file. Flip a flag to switch
   a package, care plan or section on; no other code needs to change.
   Anything in double curly braces is a fact the owner still has to fill in. */

export const servicesConfig = {
  packages: { starter: true, growth: false, pro: false },
  carePlans: { basic: true, growth: false, pro: false },
  showFoundingOffer: true,
  showSampleSite: false,
  sampleSite: {
    url: "{{SAMPLE_SITE_URL}}",
    /* A path in /public (e.g. "/sample-site.webp") or a full https URL. */
    image: "{{SAMPLE_SITE_IMAGE}}",
  },
  contact: {
    messenger: "https://m.me/hset.htoo.35",
    /* Viber has no web chat link: this opens a chat with the number in the
       Viber app (phone or desktop). Without the app installed it does nothing. */
    viber: "viber://chat?number=%2B959781999018",
    line: "https://line.me/ti/p/_uL1Om80qB",
  },
} as const;

export type PackageId = keyof typeof servicesConfig.packages;
export type CarePlanId = keyof typeof servicesConfig.carePlans;

export const packages: {
  id: PackageId;
  price: string;
  title: string;
  /** Shown on the muted card while the package is switched off. */
  soon: string;
  items: string[];
}[] = [
  {
    id: "starter",
    price: "฿12,000",
    title: "Get found online",
    soon: "",
    items: [
      "5-page mobile website",
      "Google Business Profile setup",
      "Messenger/Viber/LINE chat button",
      "Basic SEO",
    ],
  },
  {
    id: "growth",
    price: "฿25,000",
    title: "Take orders & bookings automatically",
    soon: "Orders and bookings that log themselves.",
    // Hidden until enabled.
    items: [
      "Everything in Starter",
      "Order/booking form → Google Sheet/Calendar",
      "Automatic confirmation and reminder messages",
    ],
  },
  {
    id: "pro",
    price: "฿42,000",
    title: "An AI assistant that answers customers",
    soon: "An AI that replies to customers any time.",
    // Hidden until enabled.
    items: [
      "Everything in Growth",
      "AI chatbot that answers common questions on Messenger/LINE",
      "Monthly report",
    ],
  },
];

export const carePlans: {
  id: CarePlanId;
  name: string;
  price: string;
  items: string;
}[] = [
  {
    id: "basic",
    name: "Basic",
    price: "฿1,400",
    items: "Uptime monitoring, backups, 1 hour of edits per month",
  },
  {
    // Hidden until enabled.
    id: "growth",
    name: "Growth",
    price: "฿3,500",
    items: "Basic + automation monitoring, content updates, monthly report",
  },
  {
    // Hidden until enabled.
    id: "pro",
    name: "Pro",
    price: "฿7,000",
    items: "Growth + 1 new automation per month, chatbot tuning",
  },
];

/* Every other string on the page. In headings, *words* are set in the ember
   serif italic; in body text, **words** are bold. */
export const copy = {
  hero: {
    title: "Digital solutions built around *your business.*",
    sub: "I build business websites, custom web applications, and practical digital tools that help teams serve customers, manage operations, and work more efficiently.",
    primary: "Discuss a project",
    secondary: "View selected work",
  },
  services: {
    label: "What I *build*",
    items: [
      {
        title: "Business & corporate websites",
        text: "Professional, mobile-friendly websites that explain what your business offers, build trust, and make it easy for customers to contact you.",
        examples: [
          "Corporate and company websites",
          "Small-business websites and landing pages",
          "Product, service and multilingual pages",
          "Contact forms, maps and messaging links",
        ],
        price: "Fixed-price package",
        link: { label: "See the website package", href: "#website-package" },
      },
      {
        title: "Custom web applications",
        text: "Web-based tools designed around the way your business works, helping teams manage information and everyday operations in one place.",
        examples: [
          "Admin panels and management interfaces",
          "Ordering and inventory workflows",
          "Customer-facing and internal apps",
          "Data entry and operational workflows",
        ],
        price: "Quoted per project",
        note: "Features and scope are agreed for each project.",
      },
      {
        title: "Dashboards & reporting",
        text: "Clear dashboards that turn operational data into information your team can monitor, review, and act on.",
        examples: [
          "Analytics and operational dashboards",
          "Tables, filters and reporting views",
          "Exports and printable reports",
          "Frequently refreshed data views",
        ],
        price: "Quoted per project",
        note: "Live data depends on what your systems can provide.",
      },
      {
        title: "Integrations, automation & industrial interfaces",
        text: "Practical interfaces and integrations that connect business tools, operational data, and monitoring workflows.",
        examples: [
          "API and third-party integrations",
          "AI chat experiences on websites",
          "Workflow automation interfaces",
          "IoT and industrial monitoring dashboards",
        ],
        price: "Quoted per project",
        note: "Software and interfaces only, not hardware installation or control systems.",
      },
    ],
  },
  work: {
    label: "Selected *work*",
    intro: "Real projects I have worked on as a frontend developer, from a customer-facing website to the tools behind daily operations.",
    role: "My role",
    view: "View project",
    all: "View all work",
    items: [
      {
        project: "Myanmar Express Hub",
        summary: "A multilingual website with an AI chat assistant that answers customer questions any time.",
        role: "Frontend developer at Transtak Pte Ltd",
      },
      {
        project: "Wholesale Management System",
        summary: "Customers order on WhatsApp, and stock, invoices and delivery routes are tracked in one system.",
        role: "Frontend developer at Transtak Pte Ltd",
      },
      {
        project: "Terminal Monitoring System",
        summary: "Tank levels from a fuel terminal shown as certified volumes on a live dashboard, with alerts to engineers.",
        role: "Frontend developer at Transtak Pte Ltd",
      },
    ],
  },
  packages: {
    label: "Need a website for your *business?*",
    intro: "A practical website package for restaurants, shops, agencies, and local businesses that want a professional place online for customers to find information and get in touch.",
    name: "Starter website",
    soon: "Coming soon",
    interested: "Interested? Message me",
    popular: "Most popular",
    oneTime: "One-time payment",
    included: [
      {
        title: "5-page mobile website",
        text: "For example: home, menu or products, about, location and contact. Designed for phones first.",
      },
      {
        title: "Google Business Profile",
        text: "Your free listing on Google Search and Maps, with your address, hours, photos and phone number. Setup depends on Google's eligibility and verification.",
      },
      {
        title: "Messenger, Viber & LINE buttons",
        text: "One tap opens a chat in the apps your customers already use, for the channels you choose.",
      },
      {
        title: "Basic SEO",
        text: "On-page setup so Google understands what you sell and where you are. It helps local searches, but no one can guarantee rankings.",
      },
      {
        title: "2 rounds of changes",
        text: "Two rounds of revisions before launch, so the site reads and looks right.",
      },
      {
        title: "About 3–4 weeks",
        text: "Counted from when your content arrives, and depending on how quickly changes are approved.",
      },
    ],
    notIncluded: {
      label: "Not included:",
      text: "online payments or e-commerce, custom back-end systems, professional photography, logo design and paid advertising.",
    },
    terms: "50% to start, 50% at launch.",
    ownership: "Your domain and project accounts are registered in your name, so you remain in control.",
    founding:
      "Founding offer: the first 2 businesses get the Starter website for **฿7,200** instead of ฿12,000, in exchange for a short video review after launch.",
  },
  sample: {
    label: "See a *sample*",
    text: "A demo restaurant website I built to show what you'd get. It's a sample, not a real client.",
    button: "Open the sample site",
  },
  custom: {
    label: "Have a more specific system in *mind?*",
    text: "Not every project fits a standard website package. For custom applications, management dashboards, reporting tools, and integrations, let's discuss your workflow and define the right scope before preparing a proposal.",
    note: "Custom projects are scoped and quoted on their own, not added to the website package. I review the requirements first, so I can tell you honestly whether I'm the right fit.",
  },
  process: {
    label: "How a project *works*",
    steps: [
      { title: "Discovery", text: "We discuss your goals, users, and requirements." },
      { title: "Plan & proposal", text: "I outline the scope, deliverables, timeline, and cost." },
      { title: "Design & development", text: "I build the agreed solution and share progress for review." },
      {
        title: "Testing & handover",
        text: "We check the result, address agreed revisions, and hand over the project and accounts.",
      },
    ],
    timing: [
      {
        label: "Starter website",
        text: "About 3–4 weeks, counted from when your content arrives and depending on how quickly changes are approved.",
      },
      { label: "Custom projects", text: "The timeline is confirmed once we have defined the scope." },
    ],
  },
  needs: {
    label: "What I *need* from you",
    website: {
      title: "For a website",
      items: [
        "Your logo, if you have one",
        "Photos of your shop, products or services",
        "Your menu, product list or services, with prices",
        "Opening hours, address and Google Maps location",
        "The contact channels and details customers should use",
      ],
    },
    custom: {
      title: "For a custom project",
      text: "We will first discuss your users, current process, required features, and any existing tools or data.",
    },
  },
  support: {
    label: "Costs after *launch*",
    domain: {
      name: "Domain name",
      value: "About ฿400–500 a year",
      text: "Your web address, registered in your name. The exact price depends on the registrar and the domain ending you choose.",
    },
    hosting: {
      name: "Hosting",
      value: "Free for a small site",
      text: "On a free plan, in an account in your name. Paid hosting or third-party services may cost extra where a project needs them.",
    },
    carePerMonth: " a month",
    careText: "Optional. Without it, your site stays online and stays yours, and I quote changes as they come.",
  },
  why: {
    label: "Why work *with me*",
    items: [
      { title: "Clear communication", text: "Burmese and English, explained without unnecessary jargon." },
      {
        title: "Practical engineering experience",
        text: "I've worked on real business applications and monitoring interfaces, not only marketing websites.",
      },
      {
        title: "Transparent ownership",
        text: "For the website package, your domain and accounts are registered in your name.",
      },
      { title: "Built around your needs", text: "We agree the scope and deliverables before development starts." },
    ],
  },
  faq: {
    label: "Questions",
    items: [
      {
        q: "Do I need technical skills to work with you?",
        a: "No. You tell me what you need in plain language, send your content by chat, and I handle the setup. I'll also show you how to update your hours and photos on Google.",
      },
      {
        q: "I already have a Facebook page. Why would I need a website?",
        a: "Keep your Facebook page. A website and Google profile help people find you on Google and Maps, and give them one clear place for your menu, prices and hours. The site links to your Facebook page.",
      },
      {
        q: "What kinds of projects do you take on?",
        a: "Business websites, custom web applications, dashboards and reporting tools, and integrations between business tools. For anything beyond the website package, I review the requirements first and tell you honestly whether it's a good fit.",
      },
      {
        q: "Can my website be in Burmese or English?",
        a: "English, Burmese, or both. Thai is possible if you provide the Thai text. I speak Burmese and English, so we can work together in Burmese.",
      },
      {
        q: "Can you build a custom management system or dashboard?",
        a: "Yes, scoped per project. I've worked on ordering, reporting and monitoring interfaces. We start with your users, current process and data, then I send a proposal with the scope, timeline and cost.",
      },
      {
        q: "Can I update my website myself?",
        a: "Yes for your Google profile: I'll show you how to update hours, photos and contact details. For website changes, message me. The Basic care plan (฿1,400/month) includes 1 hour of edits each month; without it, I quote each change.",
      },
      {
        q: "What is included in the website package, and what is not?",
        a: "A 5-page mobile website, Google Business Profile setup, Messenger, Viber and LINE buttons, basic SEO, and 2 rounds of changes before launch. Not included: online payments or e-commerce, custom back-end systems, professional photography, logo design and paid advertising.",
      },
      {
        q: "How long does a project take?",
        a: "A Starter website takes about 3–4 weeks from when your content arrives, depending on how quickly changes are approved. Custom projects get a timeline once the scope is defined.",
      },
      {
        q: "How do payments work?",
        a: "For the Starter website: 50% to start and 50% at launch, by bank transfer or PromptPay. Payment terms for custom projects are set out in the proposal.",
      },
      {
        q: "Who owns the domain and website accounts?",
        a: "You do. For the website package, your domain and accounts are registered in your name, and they are handed over at launch.",
      },
      {
        q: "Do you provide ongoing maintenance?",
        a: "Yes, as an option. The Basic care plan is ฿1,400 a month and covers uptime monitoring, backups and 1 hour of edits. Without it, your site stays online and I quote changes as they come.",
      },
    ],
  },
  final: {
    label: "Have a project in mind? *Let's talk.*",
    text: "Tell me a little about what you want to build. We can start with a short conversation in Burmese or English and work out the next step.",
    reply: "I usually reply the same day.",
    messenger: "Messenger",
    viber: "Viber",
    line: "LINE",
    email: "Email",
  },
} satisfies Record<string, Record<string, unknown>>;
