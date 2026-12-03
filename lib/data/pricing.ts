import { Globe, Palette, Bot, CalendarClock, Wrench, Search, Workflow, ShoppingBag } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type PricingItem = {
  id: string;
  name: string;
  subtitle?: string;
  price: string;
  bonus?: string;
  featured?: boolean;
  badge?: string;
  variants?: string[];
  /** FirstClientModal (rychlá poptávka) má záměrně užší výběr než plný ceník. */
  includeInQuickInquiry?: boolean;
};

export type PricingCategory = {
  category: string;
  icon: LucideIcon;
  items: PricingItem[];
};

/** Kdy se naposledy změnily ceny. Ukazuje se u srovnávací tabulky a v článku o cenách. */
export const PRICING_UPDATED = "2026-12-03";

/** Název jediného balíčku e-shopu (stránka /sluzby/tvorba-e-shopu bere cenu podle něj). */
export const ESHOP_PACKAGE = "E-shop na míru";

export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    category: "Weby",
    icon: Globe,
    items: [
      {
        id: "micro",
        name: "Micro Page",
        subtitle:
          "Jedna stránka na jeden účel: coming soon, link-in-bio nebo redirect. Vyberete si jednu ze tří variant, ne balíček všech tří.",
        price: "od 6 990 Kč",
        badge: "Nejlevnější",
        variants: ["Coming soon", "Link-in-bio", "Redirect"],
        includeInQuickInquiry: true,
      },
      {
        id: "promo",
        name: "Promo Page",
        subtitle: "Landing page: jedna stránka, maximální dojem",
        price: "od 12 499 Kč",
        includeInQuickInquiry: true,
      },
      {
        id: "proweb",
        name: "Pro Web",
        subtitle: "Více stránek, pokročilé animace a systémy na míru",
        price: "od 17 999 Kč",
        featured: true,
        badge: "Nejoblíbenější",
        includeInQuickInquiry: true,
      },
    ],
  },
  // E-shop je jeden balíček s cenou „od“. Kolik nakonec stojí, záleží na
  // počtu produktů, logistice, skladu a náročnosti (stránka /sluzby/tvorba-e-shopu).
  {
    category: "E-shopy",
    icon: ShoppingBag,
    items: [
      {
        id: "eshop",
        name: ESHOP_PACKAGE,
        subtitle: "Shopify nebo vlastní kód, platby, doprava, sklad a spuštění",
        price: "od 29 990 Kč",
        includeInQuickInquiry: true,
      },
    ],
  },
  {
    category: "Design",
    icon: Palette,
    items: [
      {
        id: "logo",
        name: "Brand Logo",
        subtitle: "Originální logo: SVG, PNG, PDF v každé velikosti",
        price: "699 Kč",
        includeInQuickInquiry: true,
      },
      {
        id: "bcard",
        name: "Business Card",
        subtitle: "Vizitka na míru, digitální i tisková verze",
        price: "299 Kč",
        badge: "Nejlevnější",
        includeInQuickInquiry: true,
      },
      {
        id: "social-visual",
        name: "Social Visual",
        subtitle: "Grafický post nebo story pro sociální sítě",
        price: "299 Kč/ks",
        bonus: "balíček 5ks: 1 299 Kč",
      },
      {
        id: "print",
        name: "Print Design",
        subtitle: "Leták, plakát nebo banner, připraveno k tisku",
        price: "699 Kč",
        includeInQuickInquiry: true,
      },
    ],
  },
  {
    category: "AI Chatbot",
    icon: Bot,
    items: [
      {
        id: "chatbot-faq",
        name: "AI Chatbot Starter",
        subtitle: "Odpovídá na časté dotazy přímo na webu, 24/7. Cena dle rozsahu projektu.",
        price: "Individuální",
        includeInQuickInquiry: true,
      },
      {
        id: "chatbot-pro",
        name: "AI Chatbot Pro",
        subtitle: "Napojení na rezervace, poptávky nebo vaše data. Cena dle rozsahu projektu.",
        price: "Individuální",
        includeInQuickInquiry: true,
      },
    ],
  },
  {
    category: "Systémy na míru",
    icon: CalendarClock,
    items: [
      {
        id: "rezervace",
        name: "Rezervační systém",
        subtitle: "Online rezervace termínů pro klienty, bez telefonování. Cena dle rozsahu projektu.",
        price: "Individuální",
        includeInQuickInquiry: true,
      },
    ],
  },
  {
    category: "Technické služby",
    icon: Wrench,
    items: [
      {
        id: "redirect",
        name: "Přesměrování domény",
        subtitle: "Nastavení DNS a přesměrování na novou adresu",
        price: "1 499 Kč",
        includeInQuickInquiry: true,
      },
      {
        id: "relink",
        name: "Přelinkování domény",
        subtitle: "Migrace webu na jinou doménu bez ztráty provozu",
        price: "1 499 Kč",
        includeInQuickInquiry: true,
      },
      {
        id: "tech-zasah",
        name: "Technický zásah",
        subtitle: "Jednorázová oprava, aktualizace nebo úprava webu",
        price: "Na dotaz",
        includeInQuickInquiry: true,
      },
    ],
  },
  {
    category: "SEO optimalizace",
    icon: Search,
    items: [
      {
        id: "seo-audit",
        name: "SEO audit webu",
        subtitle: "Technická kontrola, klíčová slova, konkurence a konkrétní doporučení. Cena dle rozsahu webu.",
        price: "Individuální",
        includeInQuickInquiry: true,
      },
      {
        id: "seo-lokalni",
        name: "Lokální SEO",
        subtitle: "Google Business Profile a Firmy.cz nastavené tak, ať vás najdou lidi z vašeho okolí.",
        price: "Individuální",
        includeInQuickInquiry: true,
      },
      {
        id: "seo-obsahove",
        name: "Obsahové SEO",
        subtitle: "Klíčová slova a obsahová strategie pro dlouhodobý růst v přirozeném vyhledávání.",
        price: "Individuální",
      },
      {
        id: "seo-technicke",
        name: "Technické SEO",
        subtitle: "Rychlost, strukturovaná data a indexovatelnost webu.",
        price: "Individuální",
      },
    ],
  },
  {
    // Řešení na míru (12/2026): cenu klient dostane v nabídce po analýze firmy,
    // proto tu žádná „od“ není. Analýza sama je zdarma.
    category: "Řešení na míru",
    icon: Workflow,
    items: [
      {
        id: "analyza-firmy",
        name: "Analýza firmy",
        subtitle: "Projdeme, kde firma ztrácí čas, a navrhneme řešení. Osobně nebo online.",
        price: "Zdarma",
        includeInQuickInquiry: true,
      },
      {
        id: "crm-aplikace",
        name: "CRM a interní aplikace",
        subtitle: "Zakázky, zákazníci a úkoly v jednom systému přesně podle vašeho provozu.",
        price: "Individuální",
        includeInQuickInquiry: true,
      },
      {
        id: "dashboardy",
        name: "Dashboardy a reporty",
        subtitle: "Čísla pro rozhodování, která se plní sama.",
        price: "Individuální",
      },
      {
        id: "automatizace",
        name: "Automatizace a propojení systémů",
        subtitle: "Opakovaná práce na pozadí v n8n nebo Pythonu, napojení fakturace, e-mailu a skladu.",
        price: "Individuální",
        includeInQuickInquiry: true,
      },
    ],
  },
];

export function formatKc(amount: number) {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} Kč`;
}

/** Položky vybraných kategorií ceníku, každá skupina zvlášť (pořadí podle `names`). */
export function pricingGroups(names: string[]): PricingCategory[] {
  return names.flatMap((name) => PRICING_CATEGORIES.filter((c) => c.category === name));
}

/** Částka jednorázové ceny v Kč. Měsíční paušály a ceny bez čísla vrací null. */
function oneOffAmount(price: string): number | null {
  if (price.includes("/měs")) return null;
  const match = price.match(/(\d[\d\s]*)\s*Kč/);
  return match ? Number(match[1].replace(/\s/g, "")) : null;
}

/** Nejnižší jednorázová cena napříč kategoriemi („od 6 990 Kč“), nebo null. */
export function startingPrice(names: string[]): string | null {
  const amounts = pricingGroups(names)
    .flatMap((group) => group.items.map((item) => oneOffAmount(item.price)))
    .filter((amount): amount is number => amount !== null);
  return amounts.length ? `od ${formatKc(Math.min(...amounts))}` : null;
}

/** Jeden zdroj pravdy pro cenu podle názvu služby — nahrazuje ručně sync. kopie. */
export const PRICE_BY_NAME: Record<string, string> = Object.fromEntries(
  PRICING_CATEGORIES.flatMap((c) => c.items.map((item) => [item.name, item.price] as const)),
);
