import { permanentRedirect } from "next/navigation";
import { getContent } from "@/lib/store";

export default async function EnrollPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { workshops } = await getContent();
  const workshop = workshops.find((item) => item.slug === slug && item.published);
  permanentRedirect(workshop ? `/workshops/${workshop.slug}` : "/workshops");
}
