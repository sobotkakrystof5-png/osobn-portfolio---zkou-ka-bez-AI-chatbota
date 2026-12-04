import { buildOgImage, ogImageSize } from "@/lib/ogImage";

export const alt = "Cena tvorby webu na míru | VIZEON";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return buildOgImage(
    "Cena tvorby webu na míru",
    "Transparentní ceník · Od 6 990 Kč · Bez skrytých poplatků"
  );
}
