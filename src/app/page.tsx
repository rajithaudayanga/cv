import { CVPageClient } from "@/components/CV/CVPageClient";
import { getPublishedCvDocument } from "@/lib/cv-store";

export default async function CVPage() {
  const data = await getPublishedCvDocument();
  return <CVPageClient data={data} />;
}
