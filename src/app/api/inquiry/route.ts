import { NextResponse } from "next/server";
import { deliverInquiry, inquiryConfigStatus, type InquiryPayload } from "@/lib/inquiry";

export const runtime = "nodejs";

export async function GET() {
  const status = inquiryConfigStatus();
  return NextResponse.json({
    configured: status.configured,
    providers: status.providers,
    missing: status.missing,
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const payload = body as Partial<InquiryPayload>;
  if (
    !payload?.type ||
    !["corporate", "contact", "newsletter"].includes(payload.type) ||
    !payload.fields ||
    typeof payload.fields !== "object"
  ) {
    return NextResponse.json(
      { ok: false, error: "Expected { type, fields }." },
      { status: 400 }
    );
  }

  const fields: Record<string, string> = {};
  for (const [key, value] of Object.entries(payload.fields)) {
    if (typeof value === "string") fields[key] = value.slice(0, 5000);
  }

  const result = await deliverInquiry({
    type: payload.type,
    fields,
  });

  if (!result.ok) {
    const status = result.code === "not_configured" ? 503 : 502;
    return NextResponse.json(
      { ok: false, error: result.error, code: result.code },
      { status }
    );
  }

  return NextResponse.json({ ok: true, provider: result.provider });
}
