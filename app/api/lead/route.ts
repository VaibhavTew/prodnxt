import { NextResponse } from "next/server";
import { addRecord } from "@/lib/store";
import { isBot, pick } from "@/lib/validate";
import { leadNotice, sendEmail } from "@/lib/email";
import { partnerPayload, PartnerValidationError, savePartnerEnquiry } from "@/lib/partner-submissions";
import type { Lead } from "@/lib/types";

// Handles "Partner with us" (colleges), sponsor enquiries and the general contact form.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (isBot(body)) return NextResponse.json({ ok: true });

  const raw = (body as { type?: string } | null)?.type;
  const type = raw === "partner" || raw === "sponsor" ? raw : "contact";
  const parsed = pick(body, {
    name: { required: true, max: 100 },
    email: { required: true, email: true, max: 160 },
    phone: { phone: true },
    organization: { required: type !== "contact", max: 160 },
    role: { max: 100 },
    message: { required: type === "contact", max: 3000 },
    partnerType: { max: 20 },
    offering: { max: 100 },
  });
  if (!parsed.ok) return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
  const d = parsed.data;

  let lead: Lead;
  try {
    if (type === "partner") {
      const saved = await savePartnerEnquiry(partnerPayload(d));
      lead = {
        id: saved.id, createdAt: saved.createdAt, type,
        name: saved.name, email: saved.email, phone: saved.phone || undefined,
        organization: saved.college, role: saved.role || undefined,
        message: `${saved.description}\nInterested in: ${saved.interested}`,
      };
    } else {
      lead = await addRecord("leads", {
        type, name: d.name, email: d.email, phone: d.phone || undefined,
        organization: d.organization || undefined, role: d.role || undefined, message: d.message,
      });
    }
  } catch (error) {
    if (error instanceof PartnerValidationError) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
    }
    console.error("[lead] submission could not be saved");
    return NextResponse.json({ ok: false, error: "We couldn't save your enquiry. Please try again shortly." }, { status: 503 });
  }
  try {
    const notice = leadNotice(lead);
    if (notice) await sendEmail(notice);
  } catch {
    console.error("[lead] notification could not be sent");
  }
  return NextResponse.json({ ok: true });
}
