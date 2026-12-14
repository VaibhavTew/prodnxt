import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { cache } from "react";
import { defaultContent, vaibhavPortrait } from "./defaults";
import type { Content, Enrollment, Lead, PartnerEnquiry } from "./types";

// Stores editable site content, partnership enquiries and historical records.
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(process.cwd(), "data"));
type Collections = { enrollments: Enrollment; leads: Lead; partners: PartnerEnquiry };
export type CollectionName = keyof Collections;
export const COLLECTIONS: CollectionName[] = ["enrollments", "leads", "partners"];

let writeChain: Promise<unknown> = Promise.resolve();
function serialized<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeChain.then(fn, fn);
  writeChain = next.catch(() => undefined);
  return next;
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(path.join(DATA_DIR, file), "utf8")) as T;
  } catch (err: unknown) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw err;
  }
}

async function writeJson(file: string, data: unknown) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const target = path.join(DATA_DIR, file);
  const tmp = `${target}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmp, target);
}

function buildathonWording(text: string): string {
  return text
    .replace(/\bHackathon(s?)\b/g, "Buildathon$1")
    .replace(/\bhackathon(s?)\b/g, "buildathon$1")
    .replace(/\bHACKATHON(S?)\b/g, "BUILDATHON$1");
}

/** Content reads are deduplicated within each server render. */
export const getContent = cache(async (): Promise<Content> => {
  const saved = await readJson<Partial<Content>>("content.json", {});
  const site = { ...defaultContent.site, ...saved.site };
  if (site.name === "Prodathon") site.name = defaultContent.site.name;
  if (typeof site.email === "string" && site.email.trim().toLowerCase() === "hello@prodathon.com") {
    site.email = defaultContent.site.email;
  }
  if (site.tagline === "Learn AI. Build something real." || site.tagline === "Learn Product. Build with AI.") {
    site.tagline = defaultContent.site.tagline;
  }
  const event = saved.hackathon;
  const hackathon = event ? {
    dateLabel: buildathonWording(event.dateLabel),
    format: event.format.map(({ title, body }) => ({ title: buildathonWording(title), body: buildathonWording(body) })),
    eligibility: event.eligibility.map(buildathonWording),
    prizes: event.prizes.map(({ place, reward, note }) => ({
      place: buildathonWording(place),
      reward: buildathonWording(reward),
      note: note && buildathonWording(note),
    })),
    rules: event.rules.map(buildathonWording),
    faq: event.faq.map(({ q, a }) => ({ q: buildathonWording(q), a: buildathonWording(a) })),
  } : defaultContent.hackathon;
  const team = saved.team?.map((member) => member.image === "/team/founder.png"
    ? { ...member, image: vaibhavPortrait }
    : member) ?? defaultContent.team;
  return { ...defaultContent, ...saved, site, hackathon, team };
});

export async function saveContent(content: Content): Promise<void> {
  await serialized(() => writeJson("content.json", content));
}

export async function listRecords<K extends CollectionName>(name: K): Promise<Collections[K][]> {
  return readJson<Collections[K][]>(`${name}.json`, []);
}

export async function addRecord<K extends CollectionName>(
  name: K,
  data: Omit<Collections[K], "id" | "createdAt">,
): Promise<Collections[K]> {
  const record = { id: randomUUID(), createdAt: new Date().toISOString(), ...data } as Collections[K];
  await serialized(async () => {
    const rows = await listRecords(name);
    rows.push(record);
    await writeJson(`${name}.json`, rows);
  });
  if (name !== "partners") void mirrorToWebhook(name, record);
  return record;
}

export async function getRecord<K extends CollectionName>(name: K, id: string) {
  return (await listRecords(name)).find((record) => record.id === id) ?? null;
}

/** Read/modify/write is serialized within this server process. */
export async function updateRecord<K extends CollectionName>(
  name: K,
  id: string,
  fn: (current: Collections[K]) => Collections[K] | null,
): Promise<Collections[K] | null> {
  return serialized(async () => {
    const rows = await listRecords(name);
    const index = rows.findIndex((record) => record.id === id);
    if (index === -1) return null;
    const updated = fn(rows[index]);
    if (!updated) return rows[index];
    rows[index] = updated;
    await writeJson(`${name}.json`, rows);
    return updated;
  });
}

async function mirrorToWebhook(collection: string, record: unknown) {
  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ collection, record }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    console.error("[store] webhook mirror failed");
  }
}
