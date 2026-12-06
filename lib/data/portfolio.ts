import { screenMeta } from "./portfolio-screens";

export type ProjectGroup = "remesla" | "sluzby" | "produkty";

export const projectGroups: { id: ProjectGroup; label: string }[] = [
  { id: "remesla", label: "Řemesla a výroba" },
  { id: "sluzby", label: "Služby a osobní brand" },
  { id: "produkty", label: "Vlastní produkty" },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Jedna krátká věta do karty v přehledu projektů. */
  tagline: string;
  /** Typ webu, např. „Firemní web“ nebo „Landing page“. */
  kind: string;
  group: ProjectGroup;
  /** Barva podsvícení mockupu, převzatá z palety webu klienta. */
  accent: string;
  /** Tři krátké štítky pod názvem projektu. */
  tags: string[];
  stack: string[];
  description: string;
  /** Meta description pro vyhledávače (120–155 znaků), když je `description` delší. */
  metaDescription?: string;
  /** Poslední obsahová změna projektu (YYYY-MM-DD) pro lastmod v sitemapě. Bez něj platí datum šablony. */
  updated?: string;
  highlights: string[];
  url: string;
  image: string;
  alt: string;
  internalLink?: { text: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "atelier-krivanek",
    title: "Ateliér Křivánek",
    category: "Architektura & Projekce",
    tagline: "Architekt z Mladoboleslavska, od první konzultace po kolaudaci.",
    kind: "Prezentační web",
    group: "sluzby",
    accent: "#5087dd",
    tags: ["Osobní brand", "Galerie realizací", "Proces v 7 krocích"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    description: "Prezentační web pro architektonický ateliér Ing. Tomáše Křivánka z Bradlce u Mladé Boleslavi, který v oboru působí od roku 1991. Navrhuje rodinné domy, rekonstrukce, průmyslové a komerční stavby i interiéry. Cílem bylo ukázat třicet let realizací a srozumitelně vysvětlit, jak spolupráce probíhá od prvního návrhu po kolaudaci.",
    metaDescription: "Ukázka webu pro Ateliér Křivánek z Bradlce u Mladé Boleslavi: návrhy staveb od konzultace po kolaudaci a galerie realizací.",
    updated: "2026-12-06",
    highlights: [
      "Přehled pěti oblastí: rodinné domy, rekonstrukce, průmyslové, komerční stavby a interiéry",
      "Galerie realizací rozdělená do pěti kategorií",
      "Spolupráce vysvětlená v sedmi krocích, od konzultace po kolaudaci",
      "Přímý kontakt na architekta telefonem a e-mailem, bez formuláře",
    ],
    url: "https://www.atelierkrivanek.cz",
    image: "/portfolio/atelier-krivanek.jpg",
    alt: "Prezentační web pro Ateliér Křivánek: návrhy staveb, Mladá Boleslav a okolí",
  },
  {
    slug: "schovinox",
    title: "Schovinox",
    category: "Zámečnictví & Kovovýroba",
    tagline: "Zakázková kovovýroba se 40letou rodinnou tradicí a vlastními produkty na grilování.",
    kind: "Firemní web",
    group: "remesla",
    accent: "#d23a2e",
    tags: ["Web na míru", "Produkty na grilování", "Next.js"],
    stack: ["Next.js", "React", "Tailwind CSS"],
    description: "Firemní web pro zakázkovou kovovýrobu pod vedením pana Schovánka: zámečnictví, svařování a broušení, to vše s 40letou rodinnou zkušeností. Cílem bylo lépe prezentovat firmu a prodávat vlastní produkty na grilování.",
    metaDescription: "Ukázka webu pro Schovinox: zakázková kovovýroba se 40letou rodinnou tradicí a prodej vlastních produktů na grilování.",
    highlights: [
      "Přehledná prezentace služeb: zámečnictví, svařování, broušení",
      "Samostatná sekce s vlastními produkty pro grilování",
      "Důraz na 40letou rodinnou tradici a řemeslnou kvalitu",
      "Responzivní design pro mobil, tablet i desktop",
    ],
    url: "https://www.schovinox.cz",
    image: "/portfolio/schovinox.jpg",
    alt: "Firemní web pro kovovýrobu Schovinox: zámečnictví a svařování",
    internalLink: { text: "Chcete podobný web pro řemeslníky?", href: "/web-pro-remeslniky" },
  },
  {
    slug: "zamecnictvi-mb",
    title: "Zámečnictví MB",
    category: "Zámečnictví & Kovovýroba",
    tagline: "Kovovýroba na míru od roku 1999, od zaměření po montáž.",
    kind: "Firemní web",
    group: "remesla",
    accent: "#5a7fa3",
    tags: ["Web na míru", "Galerie realizací", "Poptávkový formulář"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    description: "Firemní web pro zámečnickou firmu z Března u Mladé Boleslavi, která od roku 1999 vyrábí ocelové konstrukce, brány, ploty, schodiště a zábradlí na míru. Cílem bylo ukázat přesnou kovovýrobu a kompletní servis od návrhu po montáž a přivést nové poptávky.",
    metaDescription: "Ukázka webu pro Zámečnictví MB z Března u Mladé Boleslavi: kovovýroba na míru od roku 1999, brány, ploty, schodiště i zábradlí.",
    highlights: [
      "Přehled služeb: ocelové konstrukce, brány a ploty, schodiště, zábradlí i atypická výroba",
      "Galerie realizací rozdělená podle kategorií",
      "Důraz na 25 let zkušeností a servis od zaměření po montáž",
      "Poptávkový formulář pro nezávazné poptávky",
    ],
    url: "https://www.zamecnictvimb.cz",
    image: "/portfolio/zamecnictvimb.jpg",
    alt: "Firemní web pro Zámečnictví MB: kovovýroba na míru, Březno u Mladé Boleslavi",
    internalLink: { text: "Chcete podobný web pro řemeslníky?", href: "/web-pro-remeslniky" },
  },
  {
    slug: "u-cerhu",
    title: "U Cerhů",
    category: "Svatby & Ubytování",
    tagline: "Svatby a ubytování na statku v Českém ráji.",
    kind: "Landing page",
    group: "sluzby",
    accent: "#7d8c3c",
    tags: ["Landing page", "Fotogalerie", "Poptávky svateb"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    description: "Landing page pro statek v Kněžmostě. Cílem bylo získat více zakázek na svatby a ubytování v Českém ráji.",
    metaDescription: "Ukázka landing page pro statek U Cerhů v Kněžmostě: svatby a ubytování v Českém ráji, postavená tak, aby přiváděla poptávky.",
    highlights: [
      "Prezentace prostor pro svatby i krátkodobé ubytování",
      "Fotogalerie areálu statku",
      "Kontaktní formulář pro rychlé poptávky",
      "Rychlé načítání i na mobilu",
    ],
    url: "https://www.u-cerhu.cz",
    image: "/portfolio/ucerhu.jpg",
    alt: "Web na míru pro statek U Cerhů: svatby a ubytování v Českém ráji",
  },
  {
    slug: "masaze-kestner",
    title: "Masáže Tomáš Kestner",
    category: "Wellness & Osobní brand",
    tagline: "Masér s 20 lety praxe, z toho 7 u profesionálního fotbalu.",
    kind: "Prezentační web",
    group: "sluzby",
    accent: "#c47a4f",
    tags: ["Osobní brand", "Ceník služeb", "Objednávky"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    description: "Prezentační web pro maséra s 20 lety praxe, 7 z toho u profesionálního fotbalu FK Mladá Boleslav. Cílem bylo vybudovat důvěru a přivést nové klienty na objednávku.",
    metaDescription: "Ukázka webu pro maséra Tomáše Kestnera: 20 let praxe, z toho 7 u FK Mladá Boleslav. Web buduje důvěru a přivádí klienty.",
    highlights: [
      "Prezentace zkušeností a specializace na sportovní masáže",
      "Přehledný výpis nabízených služeb a ceníku",
      "Kontaktní formulář pro objednání termínu",
      "Důraz na důvěryhodnost a osobní přístup",
    ],
    url: "https://www.masazekestner.cz",
    image: "/portfolio/kestner.jpg",
    alt: "Prezentační web pro maséra Tomáše Kestnera: masáže Mladá Boleslav",
    internalLink: { text: "Podobný web pro maséry a wellness studia", href: "/web-pro-masery-a-wellness" },
  },
  {
    slug: "malirske-prace-litomerice",
    title: "Michal Varchol: Malířské práce",
    category: "Malířství & Natěračství",
    tagline: "Malíř a lakýrník z Litoměřic, galerie zakázek v pěti kategoriích.",
    kind: "Firemní web",
    group: "remesla",
    accent: "#c39a5f",
    tags: ["Web na míru", "Galerie realizací", "Pronájem lešení"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    description: "Firemní web pro malíře a lakýrníka s 20 lety praxe v Litoměřicích a okolí. Prezentuje malby interiérů, fasádní nátěry, renovace dřevěných fasád i pronájem lešení, s galerií rozdělenou podle typu zakázky.",
    metaDescription: "Ukázka webu pro malíře a lakýrníka z Litoměřic: malby interiérů, fasády, renovace dřevěných fasád a galerie zakázek.",
    highlights: [
      "Přehledný výpis služeb: malby, lakýrnické práce, fasádní nátěry i renovace dřeva",
      "Galerie realizací rozdělená do 5 kategorií podle typu práce",
      "Samostatná sekce pro pronájem rámového lešení",
      "Kontaktní formulář a reference pro rychlé poptávky",
    ],
    url: "https://www.malirske-nateracske-prace-litomerice.cz",
    image: "/portfolio/varchol.jpg",
    alt: "Firemní web pro malíře pokojů a natěrače Michala Varchola: Litoměřice",
    internalLink: { text: "Chcete podobný web pro malíře pokojů?", href: "/web-pro-malire" },
  },
  {
    slug: "likvidace-eternitu-litomerice",
    title: "Michal Varchol: Likvidace eternitu",
    category: "Likvidace azbestu & Sanace",
    tagline: "Demontáž eternitových střech ve třech krajích, vysvětlená krok za krokem.",
    kind: "Firemní web",
    group: "remesla",
    accent: "#4ec72e",
    tags: ["Web na míru", "Postup v 8 krocích", "Galerie realizací"],
    stack: ["Next.js", "React", "Tailwind CSS"],
    description: "Druhý web pro Michala Varchola z Litoměřic, tentokrát na demontáž eternitových střech a likvidaci azbestového odpadu v Ústeckém, Libereckém a Středočeském kraji. Cílem bylo srozumitelně vysvětlit službu, kterou hlídá hygienická stanice a zákon, a přivést poptávky i na pronájem lešení.",
    metaDescription: "Ukázka webu na demontáž eternitových střech a likvidaci azbestu ve třech krajích, se službou vysvětlenou krok za krokem.",
    updated: "2026-11-07",
    highlights: [
      "Postup likvidace v osmi krocích: od zaměření střechy po předání odpadu oprávněnému zařízení",
      "Mapa krajů, kam firma za zakázkami vyjíždí",
      "Galerie realizací po obcích s datem a počtem fotek",
      "Doplňková služba pronájmu lešení a prolinknutí na malířský web klienta",
    ],
    url: "https://likvidace-eternitu-azbestu-litomerice.cz",
    image: "/portfolio/varchol-azbest.jpg",
    alt: "Firemní web pro likvidaci eternitu a azbestu Michala Varchola: Litoměřice",
    internalLink: { text: "Chcete podobný web pro sanační firmy?", href: "/web-pro-sanace" },
  },
  {
    slug: "prvotka",
    title: "Prvotka",
    category: "FinTech & Účetnictví",
    tagline: "Faktury z PDF, skenů i fotek rovnou do účetního programu.",
    kind: "Produktový web",
    group: "produkty",
    accent: "#3f8a64",
    tags: ["Vlastní startup", "Kalkulačka úspor", "Next.js"],
    stack: ["Next.js", "React", "Tailwind CSS"],
    description: "Vlastní startup pro účetní kanceláře: aplikace na míru, která převádí faktury z PDF, skenů i fotek do formátu ISDOC pro účetní program. Web má srozumitelně vysvětlit úsporu času a přivést kanceláře na úvodní hovor.",
    metaDescription: "Ukázka webu pro Prvotku: aplikace, která převádí faktury z PDF, skenů i fotek do ISDOC pro účetní programy kanceláří.",
    highlights: [
      "Kalkulačka úspor pro rychlý odhad ušetřeného času",
      "Ukázky zpracování faktury krok po kroku",
      "Podpora exportu pro POHODA, Money S3, ABRA, HELIOS a PREMIER",
      "Časté dotazy a kontaktní formulář pro domluvení hovoru",
    ],
    url: "https://prvotka.cz",
    image: "/portfolio/prvotka.jpg",
    alt: "Prvotka: vlastní produkt pro převod faktur do ISDOC pro účetní kanceláře",
  },
  {
    slug: "estatiq",
    title: "EstatIQ",
    category: "PropTech & Správa nemovitostí",
    tagline: "Správa nájmů, plateb a dokumentů na jednom místě.",
    kind: "Produktový web",
    group: "produkty",
    accent: "#34d399",
    tags: ["SaaS", "Waitlist", "Prelaunch"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    description: "Vlastní SaaS produkt pro správu nemovitostí: platební automatizace, evidence dokumentů a daňový export. Aktuálně v prelaunch fázi s early access waitlistem.",
    highlights: [
      "Prezentace klíčových funkcí: platby, dokumenty, daňový export",
      "Early access waitlist pro první zájemce",
      "Jasná komunikace prelaunch fáze produktu",
      "Architektura připravená na budoucí rozšiřování",
    ],
    url: "https://www.estatiq.cz",
    image: "/portfolio/estatiq.jpg",
    alt: "EstatIQ: vlastní produkt pro správu nemovitostí ve fázi prelaunch",
  },
  {
    slug: "studnarstvi-petran",
    title: "Studnářství Petráň",
    category: "Studnařství & Vodní zdroje",
    tagline: "Kopané studny po celé ČR, přehledně a s přímým kontaktem na majitele.",
    kind: "Firemní web",
    group: "remesla",
    accent: "#b0703a",
    tags: ["Web na míru", "Galerie realizací", "Reference"],
    stack: ["HTML5", "CSS3", "JavaScript"],
    description: "Prezentační web pro studnařskou firmu, která po celé ČR realizuje kopané studny, pečuje o vrtané i kopané studny a vyhledává prameny vody. Cílem bylo přehledně ukázat služby a skutečné realizace a usnadnit zákazníkům přímý kontakt s majitelem firmy.",
    metaDescription: "Ukázka webu pro Studnářství Petráň: kopané studny po celé ČR, přehled služeb, skutečné realizace a přímý kontakt na majitele.",
    highlights: [
      "Přehled služeb: kopané studny, servis vrtaných studní a vyhledávání pramene",
      "Galerie skutečných realizací a reference zákazníků",
      "Postup spolupráce ve čtyřech srozumitelných krocích",
      "Přímý kontakt na majitele firmy a přehled častých dotazů",
    ],
    url: "https://www.studnarstvi-petran.cz",
    image: "/portfolio/studnarstvi-petran.jpg",
    alt: "Web Studnářství Petráň: kopané studny a servis studní po celé ČR",
    internalLink: { text: "Chcete podobný web pro studnaře?", href: "/web-pro-studnare" },
  },
  {
    slug: "auf-gehts",
    title: "Auf Gehts",
    category: "Vzdělávání & Osobní brand",
    tagline: "Osobní brand lektora němčiny, postavený na důvěře a prvním kontaktu.",
    kind: "Osobní web",
    group: "sluzby",
    accent: "#d4a63a",
    tags: ["Osobní brand", "Next.js", "Animace"],
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    description: "Osobní brand web pro lektora němčiny. Zaměřeno na důvěru a první kontakt.",
    metaDescription: "Ukázka osobního webu pro lektora němčiny Auf Gehts. Web stojí na důvěře, představení lektora a snadném prvním kontaktu.",
    highlights: [
      "Osobní prezentace lektora a jeho přístupu k výuce",
      "Přehled nabízených kurzů a lekcí",
      "Kontaktní formulář pro první konzultaci",
      "Moderní animace a plynulé přechody",
    ],
    url: "https://auf-gehts-cz-56ly.vercel.app",
    image: "/portfolio/aufgehts.jpg",
    alt: "Osobní web na míru pro lektora němčiny Auf Gehts: příklad webu pro živnostníka",
  },
];

export type ProjectScreens = {
  /** První obrazovka na MacBooku. */
  desktop: string;
  /** Celá stránka pro posouvání v detailu, `null` u projektu bez screenshotů. */
  full: { src: string; width: number; height: number } | null;
  /** Obrazovky na iPhonu, shora dolů. */
  mobile: string[];
};

// Screenshoty z scripts/capture-portfolio.mjs. Nový projekt, který se ještě
// nefotil, dostane do MacBooku obrázek z `image` a telefon se u něj nezobrazí.
export function projectScreens(project: Project): ProjectScreens {
  const meta = screenMeta[project.slug];
  if (!meta) return { desktop: project.image, full: null, mobile: [] };
  const base = `/portfolio/screens/${project.slug}`;
  return {
    desktop: `${base}-desktop.jpg`,
    full: { src: `${base}-desktop-full.webp`, ...meta.full },
    mobile: Array.from({ length: meta.mobile }, (_, i) => `${base}-mobile-${i + 1}.jpg`),
  };
}
