import { buildOgImage, ogImageSize } from "@/lib/ogImage";
import { SOLUTION_PAGES, getSolutionPage } from "@/lib/data/solution-pages";

export const alt = "Řešení na míru | VIZEON";
export const size = ogImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return SOLUTION_PAGES.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const page = getSolutionPage((await params).slug);
  return buildOgImage(page?.name ?? "Řešení na míru", page?.ogSubtitle ?? "CRM · Aplikace · Dashboardy · Automatizace");
}
