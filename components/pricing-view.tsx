import Image from "next/image";
import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Plus,
  ShoppingBasket,
  Sparkles,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { ChatLink, ClosingPanel, Heading, Rich, gap, shell } from "@/components/offer-ui";
import { PillLink } from "@/components/pill-link";
import { Reveal } from "@/components/reveal";
import { carePlans, packages, pricingCopy as copy, servicesConfig } from "@/lib/services";
import { site } from "@/lib/projects";
import { cn } from "@/lib/utils";

const { contact, sampleSite } = servicesConfig;
const enabledPackages = packages.filter((p) => servicesConfig.packages[p.id]);
const enabledCare = carePlans.filter((p) => servicesConfig.carePlans[p.id]);
/* One package on: a single wide card. Two or more: the comparison grid. */
const featured = enabledPackages.length === 1 ? enabledPackages[0] : null;
const audienceIcons = [UtensilsCrossed, ShoppingBasket, Store, Briefcase];
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const tierName = (id: string) => id[0].toUpperCase() + id.slice(1);
const digits = (price: string) => price.replace(/[^0-9]/g, "");
/* next/image only takes a /public path or a full URL; a placeholder in
   double braces is neither, so the sample renders without a picture. */
const isImage = (src: string) => src.startsWith("/") || src.startsWith("https://");

/* The FAQ and the priced offers, for search engines and AI answers. Prices
   come from the same data as the page, so the two cannot disagree. */
const pricingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: copy.faq.items.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@type": "Service",
      name: "Business website",
      provider: { "@type": "Person", name: site.name, url: site.url },
      areaServed: { "@type": "Country", name: "Thailand" },
      url: `${site.url}/pricing`,
      offers: [
        ...enabledPackages.map((pkg) => ({
          "@type": "Offer",
          name: pkg.id === "starter" ? copy.packages.name : pkg.title,
          price: digits(pkg.price),
          priceCurrency: "THB",
          description: pkg.items.join(", "),
        })),
        ...enabledCare.map((plan) => ({
          "@type": "Offer",
          name: `${plan.name} care plan`,
          description: plan.items,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: digits(plan.price),
            priceCurrency: "THB",
            unitText: "MONTH",
          },
        })),
      ],
    },
  ],
};

export function PricingView() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd).replace(/</g, "\\u003c") }}
      />

      <div className="glass-field">
        {/* ------------------------------------------------------------ Hero */}
        <section className={cn(shell, "grid gap-12 pb-20 pt-36 md:pb-28 md:pt-44 lg:grid-cols-12 lg:items-end lg:gap-10")}>
          <div className="lg:col-span-7">
            <h1 className="display rise-in pb-1 text-[clamp(2.5rem,5.4vw,4.75rem)]" style={d(150)}>
              <Rich text={copy.hero.title} />
            </h1>
            <p className="rise-in mt-6 max-w-[38rem] text-lg leading-relaxed text-muted-foreground" style={d(300)}>
              {copy.hero.sub}
            </p>
            <div className="rise-in mt-8 flex flex-col gap-3 min-[420px]:flex-row" style={d(450)}>
              <PillLink href={contact.messenger} className="justify-between">
                {copy.hero.primary}
              </PillLink>
              <a
                href="#package"
                className="press-feedback liquid-glass glass-lens group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium transition-transform duration-300 hover:-translate-y-0.5"
              >
                {copy.hero.secondary}
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* The two prices, side by side: one is paid once, one is optional. */}
          {featured && (
            <dl className="rise-in liquid-glass grid gap-6 rounded-[2rem] p-7 md:p-8 lg:col-span-5" style={d(520)}>
              <div>
                <dt className="text-sm text-muted-foreground">{copy.packages.name}</dt>
                <dd className="mt-2 flex flex-wrap items-baseline gap-x-3">
                  <span className="text-5xl font-medium tracking-[-0.04em] md:text-6xl">{featured.price}</span>
                  <span className="text-muted-foreground">{copy.packages.oneTime}</span>
                </dd>
              </div>
              {enabledCare.map((plan) => (
                <div key={plan.id} className="border-t border-foreground/10 pt-6">
                  <dt className="text-sm text-muted-foreground">{plan.name} care plan</dt>
                  <dd className="mt-2 flex flex-wrap items-baseline gap-x-3">
                    <span className="text-2xl font-medium tracking-[-0.03em]">
                      {plan.price}
                      <span className="text-base text-muted-foreground">{copy.care.perMonth}</span>
                    </span>
                    <span className="text-sm text-muted-foreground">{copy.care.billing}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </section>

        {/* -------------------------------------------------------- Audience */}
        <section className={cn(shell, gap)}>
          <Heading text={copy.audience.label} />
          <p className="mt-6 mb-12 max-w-[60ch] text-lg text-muted-foreground md:mb-16">{copy.audience.intro}</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.audience.items.map((item, i) => {
              const Icon = audienceIcons[i % audienceIcons.length];
              return (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={i * 90}
                  className="liquid-glass flex flex-col gap-10 rounded-[1.75rem] p-6 md:p-7"
                >
                  <Icon className="size-6 text-signal" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.015em] md:text-xl">{item.title}</h3>
                    <p className="mt-3 text-muted-foreground">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </section>

        {/* --------------------------------------------------------- Package */}
        <section id="package" className={cn(shell, gap, "scroll-mt-28")}>
          <Heading text={copy.packages.label} className="mb-12 md:mb-16" />

          {featured ? (
            <Reveal className="liquid-glass rounded-[2rem] p-7 md:p-10">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col lg:col-span-4">
                  <h3 className="text-2xl font-medium tracking-[-0.025em] md:text-3xl">{copy.packages.name}</h3>
                  <p className="mt-2 text-muted-foreground">{featured.title}</p>
                  <p className="mt-8 text-[clamp(3rem,6vw,4.5rem)] font-medium leading-none tracking-[-0.04em]">
                    {featured.price}
                  </p>
                  <p className="mt-3 text-muted-foreground">{copy.packages.oneTime}</p>
                  <PillLink href={contact.messenger} className="mt-10 w-fit lg:mt-auto">
                    {copy.hero.primary}
                  </PillLink>
                </div>
                <ul className="grid gap-x-10 gap-y-7 border-t border-foreground/10 pt-8 sm:grid-cols-2 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                  {copy.packages.included.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" />
                      <div>
                        <h4 className="font-medium tracking-[-0.01em]">{item.title}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="mt-10 grid gap-6 border-t border-foreground/10 pt-8 md:grid-cols-3">
                {copy.packages.extras.map((extra) => (
                  <div key={extra.label}>
                    <dt className="font-medium">{extra.label}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{extra.text}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ) : (
            <ul className="grid gap-4 lg:grid-cols-3">
              {packages.map((pkg, i) => {
                const enabled = servicesConfig.packages[pkg.id];
                const popular = enabled && pkg.id === "growth";

                if (!enabled) {
                  return (
                    <Reveal as="li" key={pkg.id} delay={i * 90} className="liquid-glass flex flex-col rounded-[2rem] p-7 md:p-9">
                      <div className="flex min-h-7 items-center justify-between gap-3">
                        <h3 className="text-lg font-medium">{tierName(pkg.id)}</h3>
                        <span className="rounded-full bg-foreground/[0.07] px-3 py-1 text-xs text-muted-foreground">
                          {copy.packages.soon}
                        </span>
                      </div>
                      <p className="mt-6 text-xl font-medium tracking-[-0.02em] text-foreground/70">{pkg.title}</p>
                      <p className="mt-3 text-muted-foreground">{pkg.soon}</p>
                      <a
                        href={contact.messenger}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium"
                      >
                        <span className="link-draw">{copy.packages.interested}</span>
                        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                      </a>
                    </Reveal>
                  );
                }

                return (
                  <Reveal
                    as="li"
                    key={pkg.id}
                    delay={i * 90}
                    className={cn("liquid-glass flex flex-col rounded-[2rem] p-7 md:p-9", popular && "ring-1 ring-signal/50")}
                  >
                    <div className="flex min-h-7 items-center justify-between gap-3">
                      <h3 className="text-lg font-medium">{tierName(pkg.id)}</h3>
                      {popular && (
                        <span className="rounded-full bg-signal px-3 py-1 text-xs font-medium text-background">
                          {copy.packages.popular}
                        </span>
                      )}
                    </div>
                    <p className="mt-6 text-xl font-medium tracking-[-0.02em] md:text-2xl">{pkg.title}</p>
                    <p className="mt-6 text-[clamp(2.5rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.04em]">
                      {pkg.price}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{copy.packages.oneTime}</p>
                    <ul className="mt-8 grid gap-3 border-t border-foreground/10 pt-6">
                      {pkg.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <PillLink href={contact.messenger} className="mt-10 w-fit">
                      {copy.hero.primary}
                    </PillLink>
                  </Reveal>
                );
              })}
            </ul>
          )}

          {servicesConfig.showFoundingOffer && (
            <Reveal className="liquid-glass mt-6 flex gap-4 rounded-[1.5rem] p-5 [--glass-fill:color-mix(in_srgb,var(--signal)_10%,transparent)] md:p-6">
              <Sparkles className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden="true" />
              <p className="font-medium">
                <Rich text={copy.packages.founding} />
              </p>
            </Reveal>
          )}
        </section>

        {/* ---------------------------------------------------------- Sample */}
        {servicesConfig.showSampleSite && (
          <section className={cn(shell, gap)}>
            <Heading text={copy.sample.label} className="mb-10 md:mb-14" />
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {isImage(sampleSite.image) && (
                <a
                  href={sampleSite.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="Visit"
                  className="group relative block aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-surface md:rounded-[2rem] lg:col-span-7"
                >
                  <Image
                    src={sampleSite.image}
                    alt="Sample restaurant website"
                    fill
                    sizes="(min-width: 1024px) 56vw, 92vw"
                    quality={70}
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </a>
              )}
              <div className={cn(isImage(sampleSite.image) ? "lg:col-span-5" : "lg:col-span-8")}>
                <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">{copy.sample.text}</p>
                <ChatLink href={sampleSite.url} className="mt-8">
                  {copy.sample.button}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </ChatLink>
              </div>
            </div>
          </section>
        )}

        {/* ----------------------------------------------------- Maintenance */}
        {enabledCare.length > 0 && (
          <section className={cn(shell, gap)}>
            <div className="grid gap-10 border-t border-foreground/10 pt-16 md:pt-20 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Heading text={copy.care.label} />
                <p className="mt-6 max-w-[40ch] text-lg text-muted-foreground">{copy.care.intro}</p>
              </div>
              <ul className="grid gap-4 lg:col-span-7">
                {enabledCare.map((plan) => (
                  <Reveal as="li" key={plan.id} className="liquid-glass rounded-[1.75rem] p-6 md:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <h3 className="text-xl font-medium tracking-[-0.02em]">{plan.name} care plan</h3>
                      <span className="rounded-full bg-foreground/[0.07] px-3 py-1 text-xs text-muted-foreground">
                        {copy.care.billing}
                      </span>
                    </div>
                    <p className="mt-5 text-4xl font-medium tracking-[-0.035em]">
                      {plan.price}
                      <span className="text-lg text-muted-foreground">{copy.care.perMonth}</span>
                    </p>
                    <p className="mt-6 text-sm font-medium">{copy.care.covers}</p>
                    <ul className="mt-3 grid gap-2">
                      {plan.items.split(", ").map((item) => (
                        <li key={item} className="flex gap-3">
                          <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" />
                          <span>{item[0].toUpperCase() + item.slice(1)}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 border-t border-foreground/10 pt-5 text-sm text-muted-foreground">
                      {copy.care.beyond} {copy.care.without}
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>

      {/* ------------------------------------------------------ How it works */}
      <section className={cn(shell, gap)}>
        <Heading text={copy.process.label} className="mb-12 md:mb-16" />
        <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {copy.process.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90} className="border-t border-foreground/15 pt-6">
              <span className="accent-ink font-serif text-5xl italic leading-none" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-medium tracking-[-0.015em] md:text-xl">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-10 max-w-[70ch] rounded-[1.5rem] bg-foreground/[0.04] p-6 text-muted-foreground md:p-7">
          {copy.process.timing}
        </p>
      </section>

      {/* ----------------------------------------- What I need, and terms */}
      <section className={cn(shell, gap)}>
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Heading text={copy.needs.label} className="mb-10" />
            <ul className="grid gap-4">
              {copy.needs.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-[52ch] text-sm text-muted-foreground">{copy.needs.access}</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Heading text={copy.terms.label} className="mb-10" />
            <dl className="grid gap-7">
              {copy.terms.items.map((term) => (
                <div key={term.title}>
                  <dt className="font-medium">{term.title}</dt>
                  <dd className="mt-1.5 text-muted-foreground">{term.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- FAQ */}
      <section className={cn(shell, gap)}>
        <div className="grid gap-10 border-t border-foreground/10 pt-16 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading text={copy.faq.label} />
          </div>
          <div className="border-t border-foreground/10 lg:col-span-8">
            {copy.faq.items.map((item) => (
              <details key={item.q} className="group border-b border-foreground/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-medium leading-snug tracking-[-0.015em] md:text-xl">{item.q}</h3>
                  <Plus
                    className="size-5 shrink-0 text-signal transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[65ch] pb-6 text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingPanel copy={copy.final} />
    </>
  );
}
