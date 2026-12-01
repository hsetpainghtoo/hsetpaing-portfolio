import Image from "next/image";
import type { ReactNode } from "react";
import { PillLink } from "@/components/pill-link";
import { servicesConfig } from "@/lib/services";
import { site } from "@/lib/projects";
import { cn } from "@/lib/utils";

/* Shared building blocks for /services and /pricing. */

export const shell = "mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12";
export const gap = "pb-24 md:pb-36";
const headingSize = "display text-[clamp(2.5rem,6vw,5rem)]";

/** Text with *accent* (ember serif italic) and **bold** spans. */
export function Rich({ text }: { text: string }) {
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

export function Heading({ text, className }: { text: string; className?: string }) {
  return (
    <h2 className={cn(headingSize, className)}>
      <Rich text={text} />
    </h2>
  );
}

/** A chat link. App links (viber://) open the app; web links get a new tab. */
export function ChatLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className={cn(
        "press-feedback liquid-glass glass-clear glass-lens inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium transition-transform duration-300 hover:-translate-y-0.5",
        className
      )}
    >
      {children}
    </a>
  );
}

/** The other ways to get in touch, after a Messenger call to action. */
export function OtherChannels() {
  const { contact } = servicesConfig;
  return (
    <div className="flex flex-wrap gap-3">
      <ChatLink href={contact.viber}>Viber</ChatLink>
      <ChatLink href={contact.line}>LINE</ChatLink>
      <ChatLink href={`mailto:${site.email}`}>Email</ChatLink>
    </div>
  );
}

/** The dark closing panel both pages end on, over the orb's still frame. */
export function ClosingPanel({
  copy,
}: {
  copy: { label: string; text: string; button: string; others: string; reply: string };
}) {
  return (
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
          <Heading text={copy.label} />
          <p className="mt-6 max-w-[48ch] text-lg text-foreground/75">{copy.text}</p>
          <PillLink href={servicesConfig.contact.messenger} className="mt-10">
            {copy.button}
          </PillLink>
          <p className="mt-10 text-sm text-foreground/60">{copy.others}</p>
          <div className="mt-4">
            <OtherChannels />
          </div>
          <p className="mt-6 text-sm text-foreground/60">{copy.reply}</p>
        </div>
      </div>
    </section>
  );
}
