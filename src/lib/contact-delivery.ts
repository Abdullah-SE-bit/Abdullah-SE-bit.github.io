import { createHash } from "node:crypto";
import { contactSchema } from "@/lib/contact-schema";
import { profile } from "@/content/portfolio";

const windowSeconds = 600;
const maxBytes = 20_000;
const limits = new Map<string, { count: number; until: number }>();
const unavailable = "Direct form delivery is unavailable. You can open an email draft to send your message.";

async function readBody(request: Request): Promise<unknown> {
  const declaredLength = Number(request.headers.get("content-length"));
  if (declaredLength > maxBytes || !request.body) throw new Error("Invalid length");

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = "";

  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return JSON.parse(body + decoder.decode());
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        throw new Error("Body too large");
      }
      body += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

async function withinLimit(key: string, maximum: number) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    const response = await fetch(redisUrl, {
      method: "POST",
      headers: { Authorization: "Bearer " + redisToken, "Content-Type": "application/json" },
      body: JSON.stringify([
        "EVAL",
        "local n = redis.call('INCR', KEYS[1]); if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]); end; return n",
        1,
        key,
        windowSeconds,
      ]),
      signal: AbortSignal.timeout(2_000),
    });
    if (!response.ok) throw new Error("Rate limiter unavailable");
    const { result } = await response.json();
    if (typeof result !== "number") throw new Error("Invalid rate limit response");
    return result <= maximum;
  }

  const now = Date.now();
  for (const [name, entry] of limits) {
    if (entry.until <= now) limits.delete(name);
  }
  const entry = limits.get(key);
  if (entry) {
    entry.count += 1;
    return entry.count <= maximum;
  }
  limits.set(key, { count: 1, until: now + windowSeconds * 1000 });
  return true;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  const host = request.headers.get("host");
  const hostOrigin = host ? requestUrl.protocol + "//" + host : undefined;
  const allowedOrigin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;
  if (origin && origin !== requestUrl.origin && origin !== hostOrigin && origin !== allowedOrigin) {
    return Response.json({ message: "Use the contact form on this site." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return Response.json({ message: "Send a valid contact form submission." }, { status: 415 });
  }

  let body: unknown;
  try {
    body = await readBody(request);
  } catch {
    return Response.json({ message: "The message could not be read. Check the form and try again." }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ message: "Check the highlighted fields.", errors: result.error.flatten().fieldErrors }, { status: 422 });
  }

  const { name, email, topic, message, website, requestId } = result.data;
  if (website) return Response.json({ message: "Could not accept this submission." }, { status: 422 });

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM;
  if (!apiKey || !sender) return Response.json({ message: unavailable }, { status: 503 });

  try {
    const replyKey = createHash("sha256").update(email.toLowerCase()).digest("hex");
    const siteKey = createHash("sha256").update(sender).digest("hex").slice(0, 12);
    const prefix = "portfolio-contact:" + siteKey + ":";
    if (!await withinLimit(prefix + "site", 40) || !await withinLimit(prefix + replyKey, 5)) {
      return Response.json({ message: "Too many attempts. Try again in a few minutes, or open an email draft." }, {
        status: 429,
        headers: { "Retry-After": String(windowSeconds) },
      });
    }
  } catch {
    return Response.json({ message: unavailable }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
        "Idempotency-Key": "portfolio-contact/" + requestId,
      },
      body: JSON.stringify({
        from: sender,
        to: [process.env.CONTACT_TO || profile.email],
        reply_to: email,
        subject: "Portfolio enquiry" + (topic ? " · " + topic : ""),
        text: ["Name: " + name, "Email: " + email, ...(topic ? ["Topic: " + topic] : []), "", message].join("\n"),
      }),
      signal: AbortSignal.timeout(9_000),
    });

    if (!response.ok) return Response.json({ message: unavailable }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ message: "Delivery could not be confirmed. You can retry or open an email draft." }, { status: 502 });
  }
}
