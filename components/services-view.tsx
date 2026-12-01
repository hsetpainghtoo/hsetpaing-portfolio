import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  AppWindow,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Globe,
  MessagesSquare,
  Plus,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  Wrench,
} from "lucide-react";
import { BackgroundVideo } from "@/components/background-video";
import { PillLink } from "@/components/pill-link";
import { Reveal } from "@/components/reveal";
import { carePlans, copy, packages, servicesConfig } from "@/lib/services";
import { projectId, projects, site } from "@/lib/projects";
import { cn } from "@/lib/utils";

const { contact, sampleSite } = servicesConfig;
const enabledPackages = packages.filter((p) => servicesConfig.packages[p.id]);
const enabledCare = carePlans.filter((p) => servicesConfig.carePlans[p.id]);
/* One package on: a single wide card. Two or more: the comparison grid. */
const featured = enabledPackages.length === 1 ? enabledPackages[0] : null;

const serviceIcons = [Globe, AppWindow, BarChart3, Workflow];
/* Bento spans: the packaged service and the widest-reaching one get the
   wide cells, so the four do not read as one row of identical cards. */
const serviceSpans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
const whyIcons = [MessagesSquare, Wrench, ShieldCheck, Target];

const shell = "mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12";
const gap = "pb-24 md:pb-36";
const headingSize = "display text-[clamp(2.5rem,6vw,5rem)]";
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const tierName = (id: string) => id[0].toUpperCase() + id.slice(1);
/* next/image only takes a /public path or a full URL; a placeholder in
   double braces is neither, so the sample renders without a picture. */
const isImage = (src: string) => src.startsWith("/") || src.startsWith("https://");

/* The FAQ and the priced package, for search engines and AI answers. Prices
   come from the same package data as the page, so the two cannot disagree. */
const servicesJsonLd = {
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
      name: "Web development and digital solutions",
      serviceType: copy.services.items.map((s) => s.title),
      provider: { "@type": "Person", name: site.name, url: site.url },
      areaServed: { "@type": "Country", name: "Thailand" },
      url: `${site.url}/services`,
      offers: enabledPackages.map((pkg) => ({
        "@type": "Offer",
        name: pkg.id === "starter" ? copy.packages.name : pkg.title,
        price: pkg.price.replace(/[^0-9]/g, ""),
        priceCurrency: "THB",
        description: pkg.items.join(", "),
      })),
    },
  ],
};

/** Text with *accent* (ember serif italic) and **bold** spans. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) => {
        if (part.startsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*")) {
          return (
            <span key={i} className="serif-accent accent-ink">
              {part.slice(1, -1)}
            </span>
          );
        }
        return part;
      })}
    </>
  );
}

/** A chat link. App links (viber://) open the app; web links get a new tab. */
function ChatLink({
  href,
  children,
  variant = "glass",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "glass";
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className={cn(
        "press-feedback inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium transition-colors",
        variant === "solid"
          ? "bg-foreground text-background hover:bg-foreground/90"
          : "liquid-glass glass-clear glass-lens transition-transform duration-300 hover:-translate-y-0.5",
        className
      )}
    >
      {children}
    </a>
  );
}

function Heading({ text, className }: { text: string; className?: string }) {
  return (
    <h2 className={cn(headingSize, className)}>
      <Rich text={text} />
    </h2>
  );
}

export function ServicesView() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ------------------------------------------------------------ Hero */}
      <section className="theme-dark relative flex min-h-[100svh] flex-col justify-end overflow-hidden rounded-b-[2rem] bg-background text-foreground md:min-h-[640px] md:rounded-b-[3rem] lg:h-svh">
        <BackgroundVideo
          video="/services-orb.mp4"
          videoHd="/services-orb-hd.mp4"
          poster="/services-orb-poster.webp"
          priority
          seamFade
          mediaClassName="object-[50%_35%]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 bottom-0 h-[66%] bg-gradient-to-t from-background via-background/65 to-transparent" />
          <div className="absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-background/75 to-transparent md:block" />
        </div>

        <div className={cn(shell, "relative z-10 w-full pb-10 pt-32 sm:pb-16")}>
          <div className="max-w-5xl">
            {/* Sized so the headline holds to two lines on desktop. */}
            <h1 className="display rise-in pb-1 text-[clamp(2.5rem,5vw,4.5rem)]" style={d(150)}>
              <Rich text={copy.hero.title} />
            </h1>
            <p
              className="rise-in mt-6 max-w-[34rem] text-base leading-relaxed text-foreground/70 sm:text-lg"
              style={d(300)}
            >
              {copy.hero.sub}
            </p>
            <div
              className="rise-in mt-8 flex flex-col gap-3 min-[420px]:flex-row"
              style={d(450)}
            >
              <PillLink href={contact.messenger} className="justify-between">
                {copy.hero.primary}
              </PillLink>
              <PillLink href="/projects" variant="ghost" className="justify-center">
                {copy.hero.secondary}
              </PillLink>
            </div>
          </div>
        </div>
      </section>

      {/* Services and the package sit on one field of colour for the glass. */}
      <div className="glass-field">
        {/* ------------------------------------------------------ Services */}
        <section className={cn(shell, "py-24 md:py-36")}>
          <Heading text={copy.services.label} className="mb-12 md:mb-16" />
          <ul className="grid gap-4 lg:grid-cols-12">
            {copy.services.items.map((item, i) => {
              const Icon = serviceIcons[i];
              const link = item.link;
              const packaged = Boolean(link);
              return (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={(i % 2) * 90}
                  className={cn(
                    "liquid-glass flex flex-col rounded-[1.75rem] p-6 md:rounded-[2rem] md:p-9",
                    serviceSpans[i],
                    packaged &&
                      "[--glass-fill:color-mix(in_srgb,var(--signal)_9%,transparent)]"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <Icon className="size-7 text-signal" aria-hidden="true" />
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-xs",
                        packaged
                          ? "bg-signal font-medium text-background"
                          : "bg-foreground/[0.07] text-muted-foreground"
                      )}
                    >
                      {item.price}
                    </span>
                  </div>
                  <h3 className="mt-8 max-w-md text-2xl font-medium leading-tight tracking-[-0.025em] md:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-muted-foreground">{item.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.examples.map((example) => (
                      <li
                        key={example}
                        className="rounded-full bg-foreground/[0.06] px-3 py-1.5 text-[0.8125rem] text-foreground/80"
                      >
                        {example}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8 text-sm">
                    {link ? (
                      <a
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 font-medium"
                      >
                        <span className="link-draw">{link.label}</span>
                        <ArrowDown
                          className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{item.note}</p>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </section>

        {/* -------------------------------------------------- Selected work */}
        <section className={cn(shell, gap)}>
          <div className="mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Heading text={copy.work.label} />
              <p className="mt-6 max-w-[60ch] text-lg text-muted-foreground">{copy.work.intro}</p>
            </div>
            <PillLink href="/projects" variant="ghost" className="w-fit shrink-0">
              {copy.work.all}
            </PillLink>
          </div>
          <ul className="grid gap-x-6 gap-y-12 lg:grid-cols-12">
            {copy.work.items.map((item, i) => {
              const project = projects.find((p) => p.title === item.project);
              if (!project) return null;
              const lead = i === 0;
              return (
                <Reveal
                  as="li"
                  key={item.project}
                  delay={i * 90}
                  className={cn(lead ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5")}
                >
                  <Link href={`/projects#${projectId(project.title)}`} className="group block">
                    <div
                      className={cn(
                        "relative overflow-hidden rounded-[1.5rem] bg-surface md:rounded-[2rem]",
                        lead ? "aspect-[16/11]" : "aspect-[16/9]"
                      )}
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} interface`}
                        fill
                        sizes={lead ? "(min-width: 1024px) 56vw, 92vw" : "(min-width: 1024px) 40vw, 92vw"}
                        quality={70}
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                    <h3
                      className={cn(
                        "mt-6 font-medium tracking-[-0.025em]",
                        lead ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
                      )}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-muted-foreground">{item.summary}</p>
                    <p className="mt-4 text-sm">
                      <span className="text-muted-foreground">{copy.work.role}: </span>
                      {item.role}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
                      <span className="link-draw">{copy.work.view}</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </section>

        {/* -------------------------------------------- The website package */}
        <section id="website-package" className={cn(shell, gap, "scroll-mt-28")}>
          <Heading text={copy.packages.label} />
          <p className="mt-6 mb-12 max-w-[60ch] text-lg text-muted-foreground md:mb-16">
            {copy.packages.intro}
          </p>

          {featured ? (
            <Reveal className="liquid-glass rounded-[2rem] p-7 md:p-10">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col lg:col-span-4">
                  <h3 className="text-2xl font-medium tracking-[-0.025em] md:text-3xl">
                    {copy.packages.name}
                  </h3>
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
              <p className="mt-10 border-t border-foreground/10 pt-6 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{copy.packages.notIncluded.label}</span>{" "}
                {copy.packages.notIncluded.text}
              </p>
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
          <p className="mt-6 max-w-[70ch] text-muted-foreground">
            {copy.packages.terms} {copy.packages.ownership}
          </p>
        </section>
      </div>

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

      {/* ------------------------------------------------- Custom projects */}
      <section className={cn(shell, gap)}>
        <Reveal className="border-t border-foreground/10 pt-16 md:pt-24">
          <Heading text={copy.custom.label} className="max-w-[16ch]" />
          <p className="mt-8 max-w-[60ch] text-lg leading-relaxed md:text-xl">{copy.custom.text}</p>
          <p className="mt-4 max-w-[60ch] text-muted-foreground">{copy.custom.note}</p>
          <PillLink href={contact.messenger} className="mt-10">
            {copy.hero.primary}
          </PillLink>
        </Reveal>
      </section>

      {/* --------------------------------------------------------- Process */}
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
        <dl className="mt-14 grid gap-6 rounded-[1.75rem] bg-foreground/[0.04] p-6 md:grid-cols-2 md:gap-10 md:p-8">
          {copy.process.timing.map((t) => (
            <div key={t.label}>
              <dt className="font-medium">{t.label}</dt>
              <dd className="mt-1.5 text-muted-foreground">{t.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ------------------------------------------- What I need from you */}
      <section className={cn(shell, gap)}>
        <Heading text={copy.needs.label} className="mb-12 md:mb-16" />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h3 className="text-xl font-medium tracking-[-0.015em]">{copy.needs.website.title}</h3>
            <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {copy.needs.website.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="text-xl font-medium tracking-[-0.015em]">{copy.needs.custom.title}</h3>
            <p className="mt-6 text-muted-foreground">{copy.needs.custom.text}</p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------- Costs after launch */}
      <section className={cn(shell, gap)}>
        <Heading text={copy.support.label} className="mb-12 md:mb-16" />
        <dl className="border-t border-foreground/10">
          {[
            copy.support.domain,
            copy.support.hosting,
            ...enabledCare.map((plan) => ({
              name: `${plan.name} care plan`,
              value: `${plan.price}${copy.support.carePerMonth}`,
              text: `${plan.items}. ${copy.support.careText}`,
            })),
          ].map((row) => (
            <div
              key={row.name}
              className="grid gap-2 border-b border-foreground/10 py-7 md:grid-cols-12 md:gap-6 md:py-9"
            >
              <dt className="text-lg font-medium md:col-span-3">{row.name}</dt>
              <dd className="text-2xl font-medium tracking-[-0.025em] md:col-span-4 md:text-3xl">{row.value}</dd>
              <dd className="text-muted-foreground md:col-span-5">{row.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------------------------------------------- Why work with me */}
      <section className={cn(shell, gap)}>
        <Heading text={copy.why.label} className="mb-12 md:mb-16" />
        <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
          {copy.why.items.map((item, i) => {
            const Icon = whyIcons[i];
            return (
              <Reveal as="li" key={item.title} delay={(i % 2) * 90} className="flex gap-5">
                <Icon className="mt-1 size-6 shrink-0 text-signal" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] md:text-2xl">{item.title}</h3>
                  <p className="mt-2 max-w-md text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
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

      {/* -------------------------------------------------------- Final CTA */}
      <section className={cn(shell, gap)}>
        <div className="theme-dark relative overflow-hidden rounded-[2rem] bg-background px-6 py-16 text-foreground md:rounded-[3rem] md:px-14 md:py-24">
          <Image
            src="/services-orb-poster.webp"
            alt=""
            fill
            sizes="100vw"
            quality={70}
            className="object-cover object-[50%_35%] opacity-60"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-transparent" />
          <div className="relative max-w-2xl">
            <Heading text={copy.final.label} />
            <p className="mt-6 max-w-[48ch] text-lg text-foreground/75">{copy.final.text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ChatLink href={contact.messenger} variant="solid">
                {copy.final.messenger}
              </ChatLink>
              <ChatLink href={contact.viber}>{copy.final.viber}</ChatLink>
              <ChatLink href={contact.line}>{copy.final.line}</ChatLink>
              <ChatLink href={`mailto:${site.email}`}>{copy.final.email}</ChatLink>
            </div>
            <p className="mt-6 text-sm text-foreground/60">{copy.final.reply}</p>
          </div>
        </div>
      </section>
    </>
  );
}
