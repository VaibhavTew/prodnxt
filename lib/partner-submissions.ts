import "server-only";
import { AUDIENCES } from "./partners";
import type { PartnerEnquiry } from "./types";

export class PartnerValidationError extends Error {}

export function partnerPayload(fields: Record<string, string>): Omit<PartnerEnquiry, "id" | "createdAt"> {
  const audience = fields.partnerType || "college";
  if (audience !== "college" && audience !== "company") throw new PartnerValidationError("Please select college or company.");
  const offering = AUDIENCES[audience].offerings.find((item) => item.id === fields.offering);
  if (fields.offering && !offering) throw new PartnerValidationError("Please select a valid area of interest.");

  const phone = fields.phone?.trim() || "";
  if (!phone) throw new PartnerValidationError("Please enter your phone number.");
  const digits = phone.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    throw new PartnerValidationError("Please enter a phone number with 7 to 15 digits.");
  }

  return {
    name: fields.name.trim(),
    email: fields.email.trim().toLowerCase(),
    college: fields.organization.trim(),
    role: fields.role?.trim() || "",
    phone: digits,
    description: `[${audience === "college" ? "College" : "Company"}]${fields.message ? `\n${fields.message.trim()}` : ""}`,
    interested: offering?.title || "General enquiry",
  };
}
