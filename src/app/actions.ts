"use server";

export type LeadState = {
  status: "idle" | "success" | "error";
  reason?: "invalid" | "notConfigured" | "failed";
  errors?: { link?: boolean; contact?: boolean };
  /** Echo the values back so a failed submit keeps what the visitor typed. */
  values?: { link: string; contact: string; name: string; message: string };
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;

function field(formData: FormData, name: string, max: number) {
  return String(formData.get(name) ?? "")
    .trim()
    .slice(0, max);
}

/**
 * Receives audit requests. Delivery goes to LEAD_WEBHOOK_URL (Make, Zapier,
 * n8n, Slack, a CRM...) as JSON. Without it, development logs the lead and
 * production tells the visitor to use WhatsApp or email instead.
 */
export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot: real people never fill this field.
  if (field(formData, "company_website", 200)) return { status: "success" };

  const values = {
    link: field(formData, "link", 300),
    contact: field(formData, "contact", 200),
    name: field(formData, "name", 120),
    message: field(formData, "message", 2000),
  };

  const errors: LeadState["errors"] = {};
  if (values.link.length < 3) errors.link = true;
  if (!EMAIL.test(values.contact) && !PHONE.test(values.contact)) errors.contact = true;
  if (errors.link || errors.contact) return { status: "error", reason: "invalid", errors, values };

  const payload = {
    ...values,
    locale: field(formData, "locale", 5),
    source: field(formData, "source", 40),
    context: field(formData, "context", 4000),
    receivedAt: new Date().toISOString(),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[lead] LEAD_WEBHOOK_URL is not set. Lead received:", payload);
      return { status: "success" };
    }
    return { status: "error", reason: "notConfigured", values };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    return { status: "success" };
  } catch (error) {
    console.error("[lead] delivery failed", error);
    return { status: "error", reason: "failed", values };
  }
}
