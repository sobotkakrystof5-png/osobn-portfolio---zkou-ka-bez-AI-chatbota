import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // next-mdx-remote (články blogu) se musí sestavit spolu s aplikací, jinak si
  // vezme React 18 z node_modules místo Reactu, se kterým běží app router.
  transpilePackages: ["next-mdx-remote"],

  // ── Dev server (Turbopack) ───────────────────────────────────────────────
  turbopack: {
    root: __dirname,
  },

  // ── Produkční základy ────────────────────────────────────────────────────
  poweredByHeader: false,      // neposílat "X-Powered-By: Next.js"
  reactStrictMode: true,       // odhaluje potenciální problémy za vývoje
  compress: true,              // gzip/brotli pro non-Vercel prostředí

  // ── Optimalizace obrázků ─────────────────────────────────────────────────
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,          // 30 dní na Vercel CDN
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // ── Přesměrování ─────────────────────────────────────────────────────────
  async redirects() {
    return [
      {
        source: "/sluzby/tvorba-webu",
        destination: "/sluzby/tvorba-webovych-stranek",
        permanent: true,
      },
      {
        source: "/cenik",
        destination: "/cena-tvorby-webu",
        permanent: true,
      },
      {
        source: "/reference",
        destination: "/ukazky-webu",
        permanent: true,
      },
      {
        source: "/sluzby/systemy",
        destination: "/reseni-na-miru/rezervacni-system-na-miru",
        permanent: true,
      },
      // 12/2026: služby Řešení na míru mají vlastní podstránky
      // (/reseni-na-miru/<slug>). Starší stránky se stejným tématem na ně vedou,
      // ať si dvě URL nekonkurují ve vyhledávání.
      {
        source: "/sluzby/systemy-na-miru",
        destination: "/reseni-na-miru/rezervacni-system-na-miru",
        permanent: true,
      },
      {
        source: "/automatizace/automatizace-procesu",
        destination: "/reseni-na-miru/automatizace-procesu",
        permanent: true,
      },
      // 12/2026: hub Automatizace nahradila stránka Řešení na míru.
      // Podstránky /automatizace/<slug> zůstávají (jen mimo menu).
      {
        source: "/automatizace",
        destination: "/reseni-na-miru",
        permanent: true,
      },
      // 12/2026: sesterská značka ALTENO z webu zmizela i s referencí.
      {
        source: "/ukazky-webu/alteno",
        destination: "/ukazky-webu",
        permanent: true,
      },
    ];
  },

  // ── Přepisy ──────────────────────────────────────────────────────────────
  // Markdown verze článku pro AI agenty: /blog/<slug>.md → app/md/blog/[slug].
  async rewrites() {
    return [{ source: "/blog/:slug.md", destination: "/md/blog/:slug" }];
  },

  // ── HTTP hlavičky ────────────────────────────────────────────────────────
  async headers() {
    const isDev = process.env.NODE_ENV !== "production";

    return [
      // Bezpečnostní hlavičky na všech routách
      {
        source: "/(.*)",
        headers: [
          // Zabraňuje vložení stránky do <iframe> (clickjacking)
          { key: "X-Frame-Options", value: "DENY" },
          // Zabraňuje MIME sniffingu
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Referrer pouze na stejný origin a HTTPS
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Zakázat nevyužité browser features
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          // HSTS — vynutit HTTPS na 2 roky (doporučeno pro preload list)
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // CSP — defense-in-depth. 'unsafe-inline' na script-src je potřeba kvůli
          // Next.js inline hydration scriptům a JSON-LD blokům; 'unsafe-inline' na
          // style-src kvůli Tailwind/Framer Motion. 'unsafe-eval' potřebuje jen dev
          // server (React Refresh, source mapy), produkční build eval nepoužívá.
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Microsoft Clarity: tag z www.clarity.ms, skript ze scripts.clarity.ms, data na
              // *.clarity.ms + c.bing.com (learn.microsoft.com/clarity/setup-and-installation/clarity-csp).
              // Cloudflare Turnstile (ochrana formuláře poptávky): skript a jeho okénko
              // z challenges.cloudflare.com (developers.cloudflare.com/turnstile/reference/content-security-policy).
              `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"} https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com https://challenges.cloudflare.com`,
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: https:",
              // GA4 posílá measurement hity na regionální endpointy (region1.google-analytics.com,
              // region1.analytics.google.com), ne jen na www.google-analytics.com — bez wildcardů
              // CSP hity zablokuje a analytika tiše přijde o data. Sada dle
              // developers.google.com/tag-platform/security/guides/csp.
              "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.supabase.co wss://*.supabase.co https://*.clarity.ms https://c.bing.com",
              "frame-src 'self' https://challenges.cloudflare.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
          // Pomáhá s výkonem: prefetch DNS pro Google Fonts
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },

      // Statické assety Next.js — cache 1 rok (obsah má hash v názvu).
      // Jen v produkci: ve vývoji Turbopack servíruje JS chunky ze stejné
      // cesty a "immutable" cache donutí prohlížeč ignorovat i restarty
      // dev serveru (viz Next.js varování "can break development behavior").
      ...(isDev
        ? []
        : [
            {
              source: "/_next/static/(.*)",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
              ],
            },
          ]),

      // Portfolio obrázky — cache 1 rok
      {
        source: "/portfolio/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },

      // Ostatní statické soubory (favicon, profilová foto)
      {
        source: "/(favicon\\.ico|profil\\.jpg)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
};

export default nextConfig;
