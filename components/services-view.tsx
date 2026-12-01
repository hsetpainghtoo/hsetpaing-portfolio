import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { AppWindow, ArrowRight, ArrowUpRight, BarChart3, Globe, Workflow } from "lucide-react";
import { BackgroundVideo } from "@/components/background-video";
import { ClosingPanel, Heading, Rich, gap, shell } from "@/components/offer-ui";
import { PillLink } from "@/components/pill-link";
import { Reveal } from "@/components/reveal";
import { servicesConfig, servicesCopy as copy } from "@/lib/services";
import { projectId, projects, site } from "@/lib/projects";
import { cn } from "@/lib/utils";

const serviceIcons = [Globe, AppWindow, BarChart3, Workflow];
/* Bento spans: the packaged service and the widest-reaching one get the
   wide cells, so the four do not read as one row of identical cards. */
const serviceSpans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* What is offered, for search engines and AI answers. Prices live on
   /pricing, so they are described there and not repeated here. */
const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web development and digital solutions",
  serviceType: copy.services.items.map((s) => s.title),
  provider: { "@type": "Person", name: site.name, url: site.url },
  areaServed: { "@type": "Country", name: "Thailand" },
  url: `${site.url}/services`,
};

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
            <div className="rise-in mt-8 flex flex-col gap-3 min-[420px]:flex-row" style={d(450)}>
              <PillLink href={servicesConfig.contact.messenger} className="justify-between">
                {copy.hero.primary}
              </PillLink>
              <PillLink href="/projects" variant="ghost" className="justify-center">
                {copy.hero.secondary}
              </PillLink>
            </div>
          </div>
        </div>
      </section>

      <div className="glass-field">
        {/* -------------------------------------------------- What I build */}
        <section className={cn(shell, "py-24 md:py-36")}>
          <Heading text={copy.services.label} className="mb-12 md:mb-16" />
          <ul className="grid gap-4 lg:grid-cols-12">
            {copy.services.items.map((item, i) => {
              const Icon = serviceIcons[i];
              const link = item.link;
              return (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={(i % 2) * 90}
                  className={cn(
                    "liquid-glass flex flex-col rounded-[1.75rem] p-6 md:rounded-[2rem] md:p-9",
                    serviceSpans[i],
                    link && "[--glass-fill:color-mix(in_srgb,var(--signal)_9%,transparent)]"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <Icon className="size-7 text-signal" aria-hidden="true" />
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-xs",
                        link ? "bg-signal font-medium text-background" : "bg-foreground/[0.07] text-muted-foreground"
                      )}
                    >
                      {item.tag}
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
                      <Link href={link.href} className="group inline-flex items-center gap-1.5 font-medium">
                        <span className="link-draw">{link.label}</span>
                        <ArrowRight
                          className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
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
                    <h3 className={cn("mt-6 font-medium tracking-[-0.025em]", lead ? "text-2xl md:text-3xl" : "text-xl md:text-2xl")}>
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
      </div>

      {/* ------------------------------------------------------ How I work */}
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
        <p className="mt-10 text-muted-foreground">{copy.process.note}</p>
      </section>

      {/* ----------------------------------------------- Tools I work with */}
      <section className={cn(shell, gap)}>
        <div className="grid gap-10 border-t border-foreground/10 pt-16 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading text={copy.tech.label} />
          </div>
          <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {copy.tech.groups.map((group) => (
              <div key={group.title}>
                <dt className="font-medium">{group.title}</dt>
                <dd className="mt-3 text-muted-foreground">
                  <ul className="space-y-1.5">
                    {group.items.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* -------------------------------------------------- Pricing bridge */}
      <section className={cn(shell, gap)}>
        <Reveal className="liquid-glass flex flex-col gap-8 rounded-[2rem] p-7 [--glass-fill:color-mix(in_srgb,var(--signal)_9%,transparent)] md:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Heading text={copy.bridge.label} className="text-[clamp(2rem,4.5vw,3.75rem)]" />
            <p className="mt-5 max-w-[50ch] text-lg text-muted-foreground">{copy.bridge.text}</p>
          </div>
          <PillLink href="/pricing" className="w-fit shrink-0">
            {copy.bridge.button}
          </PillLink>
        </Reveal>
      </section>

      <ClosingPanel copy={copy.final} />
    </>
  );
}
