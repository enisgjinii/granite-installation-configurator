import { NextResponse } from "next/server";
import { quoteRequestSchema } from "@/lib/configurator/schema";
import { makeReference } from "@/lib/configurator/helpers";

export async function POST(req: Request) {
  try {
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
