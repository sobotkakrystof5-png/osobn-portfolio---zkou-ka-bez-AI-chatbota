import { buildOgImage, ogImageSize } from "@/lib/ogImage";

export const alt = "Řešení na míru: CRM, aplikace a automatizace pro firmy | VIZEON";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return buildOgImage("Řešení na míru pro vaši firmu", "CRM · Aplikace · Dashboardy · Automatizace");
}
