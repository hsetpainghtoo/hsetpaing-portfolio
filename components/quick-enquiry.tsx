"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowUpRight, Loader2 } from "lucide-react";
import { enquiryNeeds, enquirySizes } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

const questions = ["What do you need?", "How big is the project?", "What's your email?"];

const fieldClass =
  "w-full border border-foreground/20 bg-background px-5 text-base outline-none placeholder:text-muted-foreground focus-visible:border-foreground";

function Choices({
  options,
  value,
  onPick,
}: {
  options: readonly string[];
  value: string;
  onPick: (option: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onPick(option)}
          className={cn(
            "press-feedback h-12 rounded-full border px-5 text-[0.9375rem] font-medium",
            option === value
              ? "border-foreground bg-foreground text-background"
              : "border-foreground/15 bg-background hover:border-foreground/50"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

/**
 * Three questions, one at a time: two taps, then an email address and an
 * optional note. The address comes last, once the visitor has already
 * started. It sits in the footer, so it is on every page except /contact,
 * which has the full form.
 */
export function QuickEnquiry() {
  const onContactPage = usePathname() === "/contact";
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState("");
  const [size, setSize] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const moved = useRef(false);
  const sent = status === "sent";
  const sending = status === "sending";

  /* The tapped button is gone after each step, so focus goes to the new
     question. Not on first load: that would pull focus to the footer. */
  useEffect(() => {
    if (moved.current) headingRef.current?.focus({ preventScroll: true });
  }, [step, sent]);

  if (onContactPage) return null;

  const go = (next: number) => {
    moved.current = true;
    setError("");
    setStep(next);
  };

  const send = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ need, size, email: email.trim(), message: note }),
      });
      if (response.ok) return setStatus("sent");
      setError(
        response.status === 400
          ? "This does not look like a valid email address."
          : "This could not be sent. Please try again."
      );
    } catch {
      setError("Connection failed. Please check your network and retry.");
    }
    setStatus("idle");
    inputRef.current?.focus();
  };

  return (
    <>
      <div className="flex min-h-[21rem] max-w-2xl flex-col rounded-[1.75rem] border border-foreground/10 bg-card p-6 sm:min-h-[20.5rem] sm:p-8 md:rounded-[2.25rem] md:p-10">
        <div className="flex min-h-6 items-center justify-between gap-4">
          <p className="eyebrow">{sent ? "Sent" : `Step ${step + 1} of 3`}</p>
          {step > 0 && !sent && (
            <button
              type="button"
              onClick={() => go(step - 1)}
              disabled={sending}
              className="-my-3 inline-flex h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back
            </button>
          )}
        </div>
        <div aria-hidden="true" className="mt-4 h-1 overflow-hidden rounded-full bg-foreground/10">
          <div
            className="h-full origin-left rounded-full bg-signal transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `scaleX(${(step + 1) / 3})` }}
          />
        </div>

        <div key={sent ? "sent" : step} className="fade-in mt-8">
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="mb-6 text-2xl font-medium tracking-[-0.03em] outline-none md:text-3xl"
          >
            {sent ? "Thanks, I have it." : questions[step]}
          </h3>

          {sent ? (
            <p className="break-words text-muted-foreground">
              I will reply to {email.trim()}, usually within a day or two.
            </p>
          ) : step === 0 ? (
            <Choices options={enquiryNeeds} value={need} onPick={(v) => { setNeed(v); go(1); }} />
          ) : step === 1 ? (
            <Choices options={enquirySizes} value={size} onPick={(v) => { setSize(v); go(2); }} />
          ) : (
            <form onSubmit={send}>
              <label htmlFor="enquiry-email" className="sr-only">
                Email address
              </label>
              <input
                id="enquiry-email"
                ref={inputRef}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error}
                aria-describedby={error ? "enquiry-error" : undefined}
                placeholder="you@company.com"
                className={cn(fieldClass, "h-12 rounded-full")}
              />
              {error && (
                <p id="enquiry-error" role="alert" className="mt-3 text-sm text-destructive">
                  {error}
                </p>
              )}
              <label htmlFor="enquiry-note" className="mb-2 mt-5 block text-sm text-muted-foreground">
                Anything I should know? (optional)
              </label>
              <textarea
                id="enquiry-note"
                rows={2}
                maxLength={1000}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className={cn(fieldClass, "block max-h-40 min-h-[4.75rem] resize-none rounded-3xl py-3 [field-sizing:content]")}
              />
              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <button
                  type="submit"
                  disabled={sending}
                  className="press-feedback group inline-flex h-12 items-center justify-between gap-3 rounded-full bg-foreground pl-6 pr-1.5 text-[0.9375rem] font-medium text-background disabled:opacity-60"
                >
                  {sending ? "Sending" : "Send"}
                  <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-signal text-background">
                    {sending ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <ArrowUpRight className="size-4 transition-transform duration-300 ease-out group-hover:rotate-45" />
                    )}
                  </span>
                </button>
                <p className="text-xs text-muted-foreground">
                  Only used to reply to you. See the{" "}
                  <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">
                    privacy note
                  </Link>
                  .
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
      <p className="mb-3 mt-6 text-muted-foreground">
        Prefer to explain it yourself?{" "}
        <Link href="/contact" className="text-foreground underline underline-offset-4">
          Write a full message
        </Link>
      </p>
    </>
  );
}
