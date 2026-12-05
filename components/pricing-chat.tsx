"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, Sparkles } from "lucide-react";
import { pricingCopy, servicesConfig } from "@/lib/services";
import { cn } from "@/lib/utils";

const copy = pricingCopy.hero.chat;

type Message = { from: "user" | "me" | "notice"; text: string };

/**
 * The left half of the pricing hero preview: real answers to the two
 * questions people ask first. Typing works, but nothing is sent anywhere,
 * so every message gets the same honest reply pointing to Messenger.
 */
export function PricingChat() {
  const [messages, setMessages] = useState<Message[]>(copy.messages as Message[]);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  /* The seeded conversation starts at the top; anything sent after it
     scrolls into view. */
  useEffect(() => {
    const list = listRef.current;
    if (list && messages.length > copy.messages.length) list.scrollTop = list.scrollHeight;
  }, [messages.length]);

  const send = (e?: FormEvent) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "user", text }, { from: "notice", text: copy.reply }]);
    setDraft("");
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) send(e);
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[rgb(8_8_10/0.6)] backdrop-blur-xl">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span className="flex size-7 items-center justify-center rounded-full bg-white/5">
          <Sparkles className="size-3.5 text-signal" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-medium text-white">{copy.title}</p>
          <p className="text-[11px] text-white/40">{copy.subtitle}</p>
        </div>
      </div>

      <div ref={listRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-5 [scrollbar-width:none]" aria-live="polite">
        {messages.map((m, i) => (
          /* Time-based entrance, not scroll-based: the list scrolls on its
             own, so a scroll reveal would leave lower messages hidden. */
          <div
            key={i}
            style={{ "--d": `${i < copy.messages.length ? 600 + i * 120 : 0}ms` } as CSSProperties}
            className={cn("rise-in flex", m.from === "user" ? "justify-end" : "justify-start")}
          >
            <p
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                m.from === "user"
                  ? "bg-white/15 text-white/90"
                  : "border border-white/5 bg-white/5 text-white/70"
              )}
            >
              {m.text}
              {m.from === "notice" && (
                <>
                  {" "}
                  <a
                    href={servicesConfig.contact.messenger}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-medium text-white underline underline-offset-2"
                  >
                    {copy.replyLink}
                  </a>
                </>
              )}
            </p>
          </div>
        ))}
      </div>

      <form onSubmit={send} className="liquid-glass glass-clear m-3 mt-0 flex items-end gap-2 rounded-2xl p-2 focus-within:ring-1 focus-within:ring-white/50">
        <label htmlFor="pricing-chat-input" className="sr-only">
          {copy.placeholder}
        </label>
        <textarea
          id="pricing-chat-input"
          rows={1}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKey}
          placeholder={copy.placeholder}
          className="max-h-24 min-h-9 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none [field-sizing:content]"
        />
        <button
          type="submit"
          aria-label={copy.send}
          className="press-feedback rounded-xl bg-white p-2 text-black transition-colors hover:bg-white/85"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
