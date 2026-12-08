"use client";

import { useState, type FormEvent } from "react";
import { company } from "@/lib/site-config";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-[16px] text-white placeholder:text-white/35 focus:border-white/60 focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (res.ok && json?.ok) {
        setStatus({ kind: "sent" });
        form.reset();
      } else {
        setStatus({
          kind: "error",
          message: json?.message ?? "Your message could not be sent. Please email us directly.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "Could not reach the server. Check your connection, or email us directly.",
      });
    }
  }

  const sending = status.kind === "sending";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-white/70">
          Name
          <input className={fieldClass} name="name" type="text" required maxLength={100} autoComplete="name" />
        </label>
        <label className="flex flex-col gap-2 text-sm text-white/70">
          Email
          <input className={fieldClass} name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm text-white/70">
        Company (optional)
        <input className={fieldClass} name="company" type="text" maxLength={150} autoComplete="organization" />
      </label>
      <label className="flex flex-col gap-2 text-sm text-white/70">
        Message
        <textarea className={`${fieldClass} min-h-40 resize-y`} name="message" required minLength={10} maxLength={4000} />
      </label>
      {/* Hidden trap for automated spam. People never see or fill this in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-[15px] font-medium text-black transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {sending ? "Sending…" : "Send message"}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status.kind === "sent" ? (
            <span className="text-white">Thank you. Your message has been delivered to the FORME team.</span>
          ) : null}
          {status.kind === "error" ? (
            <span className="text-white/80">
              {status.message}
              {status.message.includes(company.email) ? null : (
                <>
                  {" "}
                  <a className="underline underline-offset-4" href={`mailto:${company.email}`}>
                    {company.email}
                  </a>
                </>
              )}
            </span>
          ) : null}
        </p>
      </div>
    </form>
  );
}
