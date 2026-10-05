import { NextResponse } from "next/server";
import { quoteRequestSchema } from "@/lib/configurator/schema";
import { makeReference } from "@/lib/configurator/helpers";

// Demo-grade abuse protection: sliding-window cap per IP. Resets on
// redeploy/cold start — wire Redis or Vercel Firewall in Phase 2.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 10;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_REQUESTS;
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again shortly." },
        { status: 429 }
      );
    }
    const body = await req.json();
    const parsed = quoteRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }
    // Honeypot: bots fill the hidden "website" field. Accept silently so
    // they learn nothing, but never log or action it.
    if (parsed.data.customer.website) {
      return NextResponse.json({ ok: true, reference: makeReference() });
    }
    const reference = makeReference();
    // Demo endpoint: log the qualified enquiry; wire to CRM/email/storage in Phase 2.
    console.log(`[quote-request ${reference}]`, {
      customer: `${parsed.data.customer.firstName} ${parsed.data.customer.lastName}`,
      surface: parsed.data.configuration.surfaceId,
      layout: parsed.data.configuration.layout,
      files: parsed.data.files.length,
    });
    return NextResponse.json({ ok: true, reference });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
