import { NextResponse } from "next/server";
import { company } from "@/lib/site-config";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_BODY_BYTES = 20_000;

// Simple per-server rate limit. On several servers (or serverless) use a shared store such as Redis instead.
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 2000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

function reply(status: number, code: string, message: string) {
  return NextResponse.json({ ok: false, code, message }, { status });
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return reply(413, "too_large", "That message is too long.");
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    return reply(429, "rate_limited", "Too many messages from this connection. Please wait a few minutes and try again.");
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return reply(400, "invalid_json", "The form data could not be read.");
  }

  // The hidden "website" field is a trap for bots.
  if (clean(body.website, 200) !== "") return reply(400, "rejected", "Your message could not be accepted.");

  const name = oneLine(clean(body.name, 100));
  const email = clean(body.email, 200);
  const organization = oneLine(clean(body.company, 150));
  const message = clean(body.message, 4000);

  if (!name) return reply(422, "invalid_name", "Please enter your name.");
  if (!EMAIL.test(email)) return reply(422, "invalid_email", "Please enter a valid email address.");
  if (message.length < 10) return reply(422, "invalid_message", "Please write a message of at least 10 characters.");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    // Never pretend a message was delivered when email is not connected.
    return reply(
      503,
      "not_configured",
      `Messages cannot be delivered from this website yet. Please email ${company.email} directly.`,
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `FORME website enquiry from ${name}`,
        text: [`Name: ${name}`, `Email: ${email}`, organization ? `Company: ${organization}` : null, "", message]
          .filter((line) => line !== null)
          .join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact email was rejected by the email provider. Status:", res.status);
      return reply(502, "delivery_failed", "Your message could not be delivered right now. Please try again later.");
    }
  } catch (error) {
    console.error("Contact email request failed.", error instanceof Error ? error.name : "unknown error");
    return reply(502, "delivery_failed", "Your message could not be delivered right now. Please try again later.");
  }

  return NextResponse.json({ ok: true });
}
