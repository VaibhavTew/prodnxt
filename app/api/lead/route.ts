import { NextResponse } from "next/server";
import { addRecord } from "@/lib/store";
import { isBot, pick } from "@/lib/validate";
import { leadNotice, sendEmail } from "@/lib/email";
import { partnerPayload, PartnerValidationError } from "@/lib/partner-submissions";
import { defaultContent } from "@/lib/defaults";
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

  let lead: Omit<Lead, "id" | "createdAt">;
  let emailRequired = false;
  try {
    if (type === "partner") {
      const partner = partnerPayload(d);
      emailRequired = process.env.VERCEL === "1";
      if (!emailRequired) {
        try {
          await addRecord("partners", partner);
        } catch (error) {
          const code = (error as NodeJS.ErrnoException)?.code;
          if (code !== "EROFS" && code !== "EACCES" && code !== "EPERM") throw error;
          console.warn("[lead] partnership storage unavailable, using email", code);
          emailRequired = true;
        }
      }
      lead = {
        type,
        name: partner.name, email: partner.email, phone: partner.phone || undefined,
        organization: partner.college, role: partner.role || undefined,
        message: `${partner.description}\nInterested in: ${partner.interested}`,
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
    console.error("[lead] submission could not be saved", (error as NodeJS.ErrnoException)?.code ?? "unknown");
    return NextResponse.json({ ok: false, error: "We couldn't save your enquiry. Please try again shortly." }, { status: 503 });
  }
  const notice = leadNotice(lead);
  const sent = notice ? await sendEmail(notice) : false;
  if (emailRequired && !sent) {
    return NextResponse.json({
      ok: false,
      error: `We couldn't send your enquiry. Please try again or email ${defaultContent.site.email}.`,
    }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
