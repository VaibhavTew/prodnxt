import { permanentRedirect } from "next/navigation";

export default async function LegacyHackathonPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    for (const entry of [value].flat()) {
      if (entry !== undefined) query.append(key, entry);
    }
  }

  permanentRedirect(query.size ? `/buildathon?${query}` : "/buildathon");
}
