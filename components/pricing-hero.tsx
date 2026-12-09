import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { BackgroundVideo } from "@/components/background-video";
import { Rich, shell } from "@/components/offer-ui";
import { PillLink } from "@/components/pill-link";
import { PricingChat } from "@/components/pricing-chat";
import { pricingCopy, servicesConfig } from "@/lib/services";
import { cn } from "@/lib/utils";

const copy = pricingCopy.hero;
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** The right half of the preview: an example of a Starter site's first screen. */
function SitePreview() {
  const p = copy.preview;
  return (
    <figure
      aria-label={p.label}
      className="relative h-full min-h-[22rem] overflow-hidden rounded-2xl bg-[hsl(201_100%_13%)] text-white sm:min-h-0"
    >
      <BackgroundVideo
        video="/pricing-preview.mp4"
        videoHd="/pricing-preview-hd.mp4"
        poster="/pricing-preview-poster.webp"
        priority
        mediaClassName="object-[50%_85%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/25" />

      <div className="relative z-10 flex items-center justify-between px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4">
        <span className="whitespace-nowrap font-serif text-sm tracking-tight sm:text-base md:text-lg">
          {p.brand}
          <sup className="text-[0.5em]">®</sup>
        </span>
        <span className="hidden gap-4 text-[10px] text-white/60 xl:flex">
          {p.nav.map((item, i) => (
            <span key={item} className={i === 0 ? "text-white" : undefined}>
              {item}
            </span>
          ))}
        </span>
        <span className="liquid-glass glass-clear whitespace-nowrap rounded-full px-2.5 py-1 text-[9px] sm:px-3 sm:text-[10px]">{p.cta}</span>
      </div>

      <div className="relative z-10 flex flex-col items-center px-3 pb-6 pt-3 text-center sm:px-4 sm:pt-5 md:pt-7">
        <p className="rise-in max-w-[90%] font-serif text-lg font-normal leading-[0.95] tracking-[-0.03em] sm:text-2xl md:text-3xl lg:text-4xl" style={d(400)}>
          {p.title.split(/(\*[^*]+\*)/).map((part, i) =>
            part.startsWith("*") ? (
              <span key={i} className="text-white/55">
                {part.slice(1, -1)}
              </span>
            ) : (
              part
            )
          )}
        </p>
        <p
          className="rise-in mt-2 max-w-[80%] text-[9px] leading-relaxed text-white/60 sm:mt-3 sm:max-w-sm sm:text-[11px] md:mt-4 md:max-w-md md:text-xs"
          style={d(650)}
        >
          {p.text}
        </p>
        <span
          className="rise-in liquid-glass glass-clear mt-3 rounded-full px-4 py-1.5 text-[9px] sm:mt-4 sm:px-5 sm:py-2 sm:text-[10px] md:mt-5 md:px-6 md:py-2.5"
          style={d(900)}
        >
          {p.cta}
        </span>
      </div>
      <figcaption className="sr-only">{p.label}</figcaption>
    </figure>
  );
}

/**
 * `overflow-clip`, not `hidden`: a hidden-overflow box can still be scrolled,
 * and focusing the chat box (which runs off the right edge) slid the hero.
 *
 * Pricing hero: the offer on the left, a framed preview (common questions
 * plus an example site) drifting up behind a foreground of flowers.
 * The drift is a CSS scroll-driven animation (see globals.css), so there is
 * no scroll listener; browsers without it get the still composition.
 */
export function PricingHero() {
  return (
    <section
      className="pricing-hero theme-dark relative overflow-clip rounded-b-[2rem] text-foreground md:rounded-b-[3rem]"
      style={{ background: "linear-gradient(to bottom, var(--background) 0%, #14191E 100%)" }}
    >
      <div className={cn(shell, "relative pb-[72px] pt-36 sm:pb-[140px] md:pt-44 xl:flex xl:min-h-[min(100svh,68rem)] xl:flex-col xl:justify-center xl:pb-[180px]")}>
        {/* Above the flowers, so they never cover the copy or the buttons. */}
        <div className="relative z-40 max-w-[30rem]">
          <h1 className="display rise-in pb-1 text-[clamp(2.5rem,4.6vw,4rem)]" style={d(150)}>
            <Rich text={copy.title} />
          </h1>
          <p className="rise-in mt-6 text-lg leading-relaxed text-foreground/75" style={d(300)}>
            {copy.sub}
          </p>
          <div className="rise-in mt-10 flex flex-col gap-3 min-[420px]:flex-row" style={d(450)}>
            <PillLink href={servicesConfig.contact.messenger} className="justify-between">
              {copy.primary}
            </PillLink>
            <a
              href="#package"
              className="press-feedback liquid-glass glass-lens group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium transition-transform duration-300 hover:-translate-y-0.5"
            >
              {copy.secondary}
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Below xl the preview sits under the copy; from xl it pins to the
            right edge and runs off it, behind the flowers. Centred with auto
            margins, because the drift animation owns `translate`. */}
        <div className="pricing-hero-preview relative z-10 mt-16 xl:absolute xl:-right-[12%] xl:bottom-16 xl:top-32 xl:my-auto xl:h-fit xl:w-[68%]">
          <div className="liquid-glass mx-auto aspect-[3/4] w-full max-w-[1100px] overflow-hidden rounded-2xl p-2 sm:aspect-[16/10] sm:p-3 xl:aspect-[16/9]">
            <div className="grid h-full grid-cols-1 gap-2 sm:grid-cols-[minmax(220px,320px)_1fr] sm:gap-3">
              <div className="hidden min-h-0 sm:block">
                <PricingChat />
              </div>
              <div className="min-h-0">
                <SitePreview />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Foreground flowers, cut from the contact page's footage, in front of
          the preview. */}
      <Image
        src="/pricing-flowers.webp"
        alt=""
        aria-hidden="true"
        width={1920}
        height={400}
        sizes="100vw"
        quality={75}
        className="pricing-hero-flowers pointer-events-none absolute inset-x-0 bottom-0 z-30 w-full translate-y-[40%] select-none"
      />
    </section>
  );
}
