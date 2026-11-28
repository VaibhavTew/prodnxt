import "server-only";
import { createAdminClient } from "@supabase/server/core";
import { AUDIENCES } from "./partners";

type PartnerRow = {
  id: number | string;
  created_at: string;
  name: string | null;
  work_email: string | null;
  college: string | null;
  role: string | null;
  phone: number | string | null;
  description: string | null;
  interested: string | null;
};
type PartnerInsert = Omit<PartnerRow, "id" | "created_at" | "phone"> & { phone: string | null };
type Database = {
  public: {
    Tables: { partner: { Row: PartnerRow; Insert: PartnerInsert; Update: Partial<PartnerInsert>; Relationships: [] } };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};
const COLUMNS = "id,created_at,name,work_email,college,role,phone,description,interested";

export class PartnerValidationError extends Error {}

export function partnerPayload(fields: Record<string, string>): PartnerInsert {
  const audience = fields.partnerType || "college";
  if (audience !== "college" && audience !== "company") throw new PartnerValidationError("Please select college or company.");
  const offering = AUDIENCES[audience].offerings.find((item) => item.id === fields.offering);
  if (fields.offering && !offering) throw new PartnerValidationError("Please select a valid area of interest.");
  let phone: string | null = null;
  if (fields.phone) {
    const trimmed = fields.phone.trim();
    const digits = trimmed.replace(/\D/g, "");
    if (!/^\+?[\d\s()-]+$/.test(trimmed) || digits.length < 7 || digits.length > 15) {
      throw new PartnerValidationError("Please enter a phone number with 7 to 15 digits.");
    }
    // The supplied phone column is bigint. Send digits as a string, not a JS number.
    phone = digits;
  }
  return {
    name: fields.name.trim(),
    work_email: fields.email.trim().toLowerCase(),
    college: fields.organization.trim(),
    role: fields.role?.trim() || null,
    phone,
    description: `[${audience === "college" ? "College" : "Company"}]${fields.message ? `\n${fields.message.trim()}` : ""}`,
    interested: offering?.title || "General enquiry",
  };
}

function record(row: PartnerRow) {
  return {
    id: String(row.id), createdAt: row.created_at,
    name: row.name ?? "", email: row.work_email ?? "", college: row.college ?? "",
    role: row.role ?? "", phone: row.phone == null ? "" : String(row.phone),
    description: row.description ?? "", interested: row.interested ?? "",
  };
}

export async function savePartnerEnquiry(payload: PartnerInsert) {
  const { data, error } = await createAdminClient<Database>().from("partner").insert(payload).select(COLUMNS).single();
  if (error) {
    console.error(`[partner] save failed (${error.code || "database"})`);
    throw new Error("Unable to save partnership enquiry.");
  }
  return record(data);
}

export async function listPartnerEnquiries() {
  const db = createAdminClient<Database>();
  const records: ReturnType<typeof record>[] = [];
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await db.from("partner").select(COLUMNS).order("id", { ascending: true }).range(offset, offset + 499);
    if (error) {
      console.error(`[partner] list failed (${error.code || "database"})`);
      throw new Error("Unable to load partnership enquiries.");
    }
    records.push(...data.map(record));
    if (data.length < 500) return records;
  }
}
