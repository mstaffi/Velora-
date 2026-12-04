export type InquiryPayload = {
  type: "corporate" | "contact" | "newsletter";
  fields: Record<string, string>;
};

export type InquiryResult =
  | { ok: true; provider: "resend" | "formspree" }
  | { ok: false; error: string; code: "not_configured" | "provider_error" | "invalid" };

function requiredEnv(...keys: string[]): string | null {
  for (const key of keys) {
    const value = process.env[key]?.trim();
    if (value) return value;
  }
  return null;
}

export function inquiryConfigStatus(): {
  configured: boolean;
  providers: string[];
  missing: string[];
} {
  const providers: string[] = [];
  const missing: string[] = [];

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = requiredEnv("INQUIRY_TO_EMAIL", "CONTACT_TO_EMAIL");
  const formspree = requiredEnv("FORMSPREE_ENDPOINT", "FORMSPREE_FORM_ID");

  if (resendKey && toEmail) providers.push("resend");
  if (formspree) providers.push("formspree");

  if (!resendKey) missing.push("RESEND_API_KEY");
  if (!toEmail) missing.push("INQUIRY_TO_EMAIL");
  if (!formspree && !(resendKey && toEmail)) {
    missing.push("FORMSPREE_ENDPOINT (optional alternative)");
  }

  return {
    configured: providers.length > 0,
    providers,
    missing: providers.length > 0 ? [] : missing,
  };
}

async function sendViaResend(payload: InquiryPayload): Promise<InquiryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = requiredEnv("INQUIRY_TO_EMAIL", "CONTACT_TO_EMAIL");
  const from =
    requiredEnv("RESEND_FROM_EMAIL") ?? "VELORA Inquiries <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return {
      ok: false,
      code: "not_configured",
      error:
        "Email delivery is not configured. Set RESEND_API_KEY and INQUIRY_TO_EMAIL in your environment.",
    };
  }

  const subjectPrefix =
    payload.type === "corporate"
      ? "Corporate inquiry"
      : payload.type === "newsletter"
        ? "Newsletter signup"
        : "Contact message";

  const lines = Object.entries(payload.fields)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.fields.email || undefined,
      subject: `VELORA — ${subjectPrefix}`,
      text: `New VELORA ${payload.type} submission\n\n${lines}`,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    return {
      ok: false,
      code: "provider_error",
      error: `Resend could not send this inquiry (${res.status}). ${detail.slice(0, 200)}`,
    };
  }

  return { ok: true, provider: "resend" };
}

async function sendViaFormspree(payload: InquiryPayload): Promise<InquiryResult> {
  const raw = requiredEnv("FORMSPREE_ENDPOINT", "FORMSPREE_FORM_ID");
  if (!raw) {
    return {
      ok: false,
      code: "not_configured",
      error:
        "Form delivery is not configured. Set FORMSPREE_ENDPOINT or RESEND_API_KEY + INQUIRY_TO_EMAIL.",
    };
  }

  const endpoint = raw.startsWith("http")
    ? raw
    : `https://formspree.io/f/${raw.replace(/^\/+/, "")}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      _subject: `VELORA — ${payload.type}`,
      formType: payload.type,
      ...payload.fields,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    return {
      ok: false,
      code: "provider_error",
      error: `Formspree could not accept this inquiry (${res.status}). ${detail.slice(0, 200)}`,
    };
  }

  return { ok: true, provider: "formspree" };
}

export async function deliverInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  if (!payload.fields || Object.keys(payload.fields).length === 0) {
    return { ok: false, code: "invalid", error: "Inquiry payload is empty." };
  }

  const status = inquiryConfigStatus();
  if (!status.configured) {
    return {
      ok: false,
      code: "not_configured",
      error:
        "Inquiry delivery is not connected. Set RESEND_API_KEY and INQUIRY_TO_EMAIL (preferred), or FORMSPREE_ENDPOINT, then redeploy. Your message was not sent.",
    };
  }

  if (status.providers.includes("resend")) {
    return sendViaResend(payload);
  }

  return sendViaFormspree(payload);
}
