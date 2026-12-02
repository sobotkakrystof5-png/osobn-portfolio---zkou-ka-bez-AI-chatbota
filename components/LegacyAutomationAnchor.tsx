"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Hub /automatizace byl nahrazen stránkou Řešení na míru a přesměrování na
// serveru kotvu (#hash) nevidí. Staré odkazy typu /automatizace#ai-agenti
// proto po načtení pošleme rovnou na podstránku /automatizace/<slug>.
const LEGACY_SLUGS = new Set([
  "ai-agenti",
  "automatizace-procesu",
  "chatboti-rag",
  "voice-agenti",
]);

export default function LegacyAutomationAnchor() {
  const router = useRouter();

  useEffect(() => {
    const slug = window.location.hash.replace(/^#/, "");
    if (LEGACY_SLUGS.has(slug)) router.replace(`/automatizace/${slug}`);
  }, [router]);

  return null;
}
