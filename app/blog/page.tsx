import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHeader } from "@/components/layout/PageHeader";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { getSortedPosts } from "@/lib/blog";
import { FOUNDER_REF, ORG_REF } from "@/lib/schema";
import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { Vizeon, brandText } from "@/components/brand/BrandName";

// Obnova každých 5 minut: naplánovaný článek se ukáže nejpozději pár minut po
// svém publishAt, i když GitHub cron (blog-publish.yml) nasazení zpozdí.
export const revalidate = 300;

export function generateMetadata(): Metadata {
  return {
    title: "Blog — tvorba webů, SEO a online prezentace",
    description:
      "Články o tvorbě webů na míru, cenách, SEO a lokálním SEO pro živnostníky a malé firmy v ČR. Konkrétní čísla, postupy a zkušenosti z projektů.",
    alternates: {
      canonical: "https://vizeon.cz/blog",
      types: { "application/rss+xml": "https://vizeon.cz/blog/rss.xml" },
    },
    openGraph: {
      title: "Blog — tvorba webů, SEO a online prezentace | VIZEON",
      description:
        "Články o tvorbě webů na míru, SEO optimalizaci a online prezentaci pro živnostníky a malé firmy.",
      url: "https://vizeon.cz/blog",
      type: "website",
    },
  };
}

// Skládá se při každém renderu (ne na úrovni modulu), ať seznam článků v
// `blogPost` sedí i po obnově stránky (revalidate), když vyjde nový článek.
function buildJsonLd(slugs: string[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": "https://vizeon.cz/blog#blog",
        url: "https://vizeon.cz/blog",
        name: "Blog VIZEON: tvorba webů, SEO a online prezentace",
        inLanguage: "cs-CZ",
        publisher: ORG_REF,
        author: FOUNDER_REF,
        blogPost: slugs.map((slug) => ({ "@id": `https://vizeon.cz/blog/${slug}#article` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Domů", item: "https://vizeon.cz" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://vizeon.cz/blog" },
        ],
      },
    ],
  };
}

export default function BlogPage() {
  const posts = getSortedPosts();
  const jsonLd = buildJsonLd(posts.map((p) => p.slug));

  return (
    <PageShell jsonLd={jsonLd}>
      <AnalyticsTracker page="/blog" />

      <div className={cn(t.container.page, "pt-16 md:pt-24 pb-16 md:pb-24")}>
        <PageHeader
          h1="Blog o tvorbě webů, SEO a online prezentaci"
          lead="Ceny, postupy a zkušenosti z projektů pro živnostníky a malé firmy."
        />

        {posts.length === 0 ? (
          <p className={t.body}>Tato sekce se připravuje.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group glass-panel glass-panel-hover flex flex-col p-6 md:p-8"
              >
                {/* ne-eyebrow: kategorie na kartě článku */}
                <p className="font-body font-medium text-[11px] uppercase tracking-[0.15em] text-[#c9a84c] mb-4">
                  {post.category}
                </p>
                <h2 className={cn(t.h2Page, "mb-3 text-[22px] md:text-[26px] leading-snug")}>
                  {brandText(post.title, "display")}
                </h2>
                <p className={cn(t.body, "mb-6 flex-1")}>{brandText(post.excerpt)}</p>

                <div className="flex items-center justify-between gap-4 pt-5 border-t border-white/[0.06]">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#c9a84c]/40 font-display font-light text-[12px] text-[#c9a84c]">
                      V
                    </span>
                    <span className="font-body font-medium text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                      <Vizeon /> <span className="mx-1 text-white/20">·</span>
                      {new Date(post.date).toLocaleDateString("cs-CZ")}
                      <span className="mx-1 text-white/20">·</span>
                      {post.readingMinutes} min
                    </span>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-body font-medium text-[12px] tracking-[0.08em] uppercase text-text-secondary group-hover:text-[#c9a84c] transition-colors duration-300">
                    Číst <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-14">
          <Link href="/" className={t.backLink}>
            ← Zpět na hlavní stránku
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
