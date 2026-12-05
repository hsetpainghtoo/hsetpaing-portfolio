/* The /services and /pricing pages read everything from this file. Flip a flag to switch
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

/* In headings, *words* are set in the ember serif italic; in body text,
   **words** are bold. Services explains what can be built; pricing carries
   the priced offer. Keep prices, terms and the package FAQ on pricing only. */

const contactLine = "Or reach me on Viber, LINE or email.";

export const servicesCopy = {
  hero: {
    title: "Digital solutions built around *your business.*",
    sub: "I build business websites, custom web applications, and practical digital tools that help teams serve customers, manage operations, and work more efficiently.",
    primary: "Discuss a project",
    secondary: "View selected work",
  },
  services: {
    label: "What I can *build*",
    items: [
      {
        title: "Business & corporate websites",
        text: "Professional, mobile-friendly websites that explain what your business offers, build trust, and make it easy for customers to contact you.",
        examples: [
          "Corporate and company websites",
          "Small-business websites and landing pages",
          "Product and service pages",
          "Multilingual websites",
          "Contact forms, maps and messaging links",
        ],
        tag: "Fixed-price package",
        link: { label: "Explore website pricing", href: "/pricing" },
      },
      {
        title: "Custom web applications",
        text: "Web-based tools designed around the way your business works, helping teams manage information and everyday operations in one place.",
        examples: [
          "Admin panels and management interfaces",
          "Ordering and inventory workflows",
          "Internal business applications",
          "Data entry and operational workflows",
        ],
        tag: "Quoted per project",
        note: "Features and scope are agreed for each project.",
      },
      {
        title: "Dashboards & reporting interfaces",
        text: "Clear dashboards that turn operational data into information your team can monitor, review, and act on.",
        examples: [
          "Analytics and operational dashboards",
          "Tables, filters and reporting views",
          "Exports and printable reports",
          "Frequently refreshed data views",
        ],
        tag: "Quoted per project",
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
        tag: "Quoted per project",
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
  process: {
    label: "How I *work*",
    steps: [
      { title: "Understand", text: "We discuss the business, its users, the goals and the problem to solve." },
      { title: "Plan", text: "We agree on the scope, features, timeline and deliverables." },
      { title: "Build", text: "I develop the solution and share progress along the way." },
      { title: "Review & launch", text: "We test and refine the agreed work, then prepare it for delivery." },
    ],
    note: "Timelines depend on scope and are confirmed in the project proposal.",
  },
  tech: {
    label: "Tools I *work with*",
    groups: [
      { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { title: "Back end & data", items: ["Node.js", "Express", "Prisma", "PostgreSQL", "Python", "FastAPI"] },
      { title: "Monitoring & delivery", items: ["InfluxDB", "Grafana", "Telegraf", "Modbus", "Docker"] },
    ],
  },
  bridge: {
    label: "Looking for a business *website?*",
    text: "Explore the website offer, included features, and clear pricing for small businesses.",
    button: "View pricing",
  },
  final: {
    label: "Have a project in *mind?*",
    text: "Tell me what you are trying to build or improve. We can discuss the goals, possible approach, and next steps.",
    button: "Discuss a project",
    others: contactLine,
    reply: "I usually reply the same day.",
  },
} satisfies Record<string, Record<string, unknown>>;

export const pricingCopy = {
  hero: {
    title: "Website solutions for growing *businesses.*",
    sub: "A practical website to help customers discover your business, understand what you offer, and get in touch, with clear pricing and no unnecessary complexity.",
    primary: "Ask about this package",
    secondary: "See what's included",
    /* The hero's preview: common questions on the left, an example site on
       the right. The chat is a demo; it says so and points to Messenger. */
    chat: {
      title: "Starter website",
      subtitle: "Common questions, answered",
      placeholder: "Ask about the package...",
      send: "Send",
      messages: [
        { from: "user", text: "How much is a website for my shop?" },
        {
          from: "me",
          text: "The Starter website is ฿12,000, paid once. It includes a 5-page mobile site, Google Business Profile setup, Messenger, Viber and LINE buttons, and basic SEO.",
        },
        { from: "user", text: "How long does it take?" },
        {
          from: "me",
          text: "About 3–4 weeks, once we've agreed the scope and you've sent your content.",
        },
      ],
      reply: "This box is only a preview, so I won't see what you type here. Send your question on Messenger and I'll reply, usually the same day.",
      replyLink: "Open Messenger",
    },
    preview: {
      label: "Example of a Starter website",
      brand: "Your Shop",
      nav: ["Home", "Menu", "About", "Location", "Contact"],
      cta: "Message us",
      title: "Your shop, open *24/7* online.",
      text: "Menu, prices, opening hours and a one-tap chat, all in one place.",
    },
  },
  audience: {
    label: "Built for *your* business",
    intro: "One clear place online for your business information, products or services, location, opening hours and contact methods.",
    items: [
      {
        title: "Restaurants & tea shops",
        text: "Show your menu, prices and opening hours so nearby customers find you on Google Maps and message you.",
      },
      {
        title: "Groceries & mini-marts",
        text: "Let customers check what you stock, where you are and when you're open before they make the trip.",
      },
      {
        title: "Shops & local services",
        text: "Phone shops, salons, tailors: one clear page with what you offer, your prices and how to reach you.",
      },
      {
        title: "Agencies",
        text: "Travel, document and job agencies: explain your services clearly and give people a trusted place to contact you.",
      },
    ],
  },
  packages: {
    label: "Transparent pricing. No *surprises.*",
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
        text: "Counted from when the scope is agreed and your content arrives, and depending on how quickly changes are approved.",
      },
    ],
    extras: [
      {
        label: "Paid separately",
        text: "Your domain name, about ฿400–500 a year. Paid hosting or third-party services, only if your site needs them.",
      },
      {
        label: "Not included",
        text: "Online payments or e-commerce, custom back-end systems, professional photography, logo design and paid advertising.",
      },
      {
        label: "Discussed separately",
        text: "Copywriting, and translation into Thai. A Thai version is possible when you provide the Thai text.",
      },
    ],
    founding:
      "Founding offer: the first 2 businesses get the Starter website for **฿7,200** instead of ฿12,000, in exchange for a short video review after launch.",
  },
  sample: {
    label: "See a *sample*",
    text: "A demo restaurant website I built to show what you'd get. It's a sample, not a real client.",
    button: "Open the sample site",
  },
  care: {
    label: "Optional *maintenance*",
    intro: "The website is a one-time fee. Maintenance is a separate, optional monthly plan.",
    billing: "Optional, billed monthly",
    perMonth: " / month",
    covers: "What it covers",
    beyond: "Anything beyond 1 hour of edits a month is quoted before I start.",
    without: "Not required. Without it, your site stays online and stays yours, and I quote changes as they come.",
  },
  process: {
    label: "How it *works*",
    steps: [
      { title: "Initial discussion", text: "We talk about your business and what the website needs to do." },
      { title: "Content & confirmation", text: "We confirm the pages, content, scope and quote." },
      { title: "Design & development", text: "I build the agreed website." },
      {
        title: "Review & launch",
        text: "You give feedback, I complete the agreed revisions, and the site goes live.",
      },
    ],
    timing: "About 3–4 weeks in total, counted from when the scope is agreed and your content arrives, and depending on how quickly changes are approved.",
  },
  needs: {
    label: "What I *need* from you",
    items: [
      "Your business name and contact details",
      "Your logo and brand colours, if you have them",
      "A short description of your business, and your products or services with prices",
      "Photos you have permission to use (phone photos are fine to start)",
      "Your address, opening hours and Google Maps location",
      "The contact channels customers should use",
    ],
    access: "If I need access to an account, you add me as a collaborator or manager. Please don't send me your passwords.",
  },
  terms: {
    label: "Payment & *ownership*",
    items: [
      { title: "Payment", text: "50% to start and 50% at launch, by bank transfer or PromptPay." },
      {
        title: "Ownership",
        text: "Your domain and website accounts are registered in your name, not mine, and handed over at launch.",
      },
      {
        title: "Third-party costs",
        text: "Services you choose to add, such as paid hosting or apps, are billed by their providers to you.",
      },
    ],
  },
  faq: {
    label: "Questions",
    items: [
      {
        q: "What is included in the website price?",
        a: "A 5-page mobile website, Google Business Profile setup, Messenger, Viber and LINE buttons, basic SEO, and 2 rounds of changes before launch.",
      },
      {
        q: "Is the price a one-time payment?",
        a: "Yes. ฿12,000 covers building and launching the website. Ongoing costs are only your domain (about ฿400–500 a year), any paid services you choose, and the Basic care plan if you want it.",
      },
      {
        q: "Are domain and hosting included?",
        a: "The domain is paid separately: about ฿400–500 a year depending on the registrar and ending, registered in your name. Hosting is free for a small site like this, on an account in your name. Paid hosting or third-party services may cost extra where a site needs them.",
      },
      {
        q: "How long does the website take?",
        a: "About 3–4 weeks, counted from when the scope is agreed and your content arrives, and depending on how quickly changes are approved.",
      },
      {
        q: "What content do I need to provide?",
        a: "Your business details, logo if you have one, a description with your products or services and prices, photos you have permission to use, your address and opening hours, and the contact channels customers should use.",
      },
      {
        q: "Can I request changes after launch?",
        a: "Yes. The Basic care plan includes 1 hour of edits each month; without it, I quote each change. You can update hours, photos and contact details on your Google profile yourself, and I'll show you how.",
      },
      {
        q: "Who owns the domain and website accounts?",
        a: "You do. Your domain and website accounts are registered in your name and handed over at launch.",
      },
      {
        q: "Is maintenance required?",
        a: "No. The care plan is optional. Without it, your site stays online and stays yours.",
      },
      {
        q: "Can you add online ordering, booking, or payments?",
        a: "Not as part of the Starter package. Ordering, booking and payment features are custom work, so we discuss them separately and I quote them on their own.",
      },
      {
        q: "I already have a Facebook page. Why do I need a website?",
        a: "Keep your Facebook page. A website and Google profile help people find you on Google and Maps, and give them one clear place for your menu, prices and hours. The site links to your Facebook page.",
      },
      {
        q: "Can my website be in Burmese or English?",
        a: "English, Burmese, or both. Thai is possible if you provide the Thai text. I speak Burmese and English, so we can work together in Burmese.",
      },
    ],
  },
  final: {
    label: "Ready to bring your business *online?*",
    text: "Share a little about your business and the website you need. I'll help you understand the next steps.",
    button: "Ask about this package",
    others: contactLine,
    reply: "I usually reply the same day.",
  },
} satisfies Record<string, Record<string, unknown>>;
