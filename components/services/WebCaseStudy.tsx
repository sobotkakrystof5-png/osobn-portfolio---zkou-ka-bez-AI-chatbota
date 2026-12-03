import Image from "next/image";
import Link from "next/link";
import { Vizeon, brandText } from "@/components/brand/BrandName";
import { CTAButton } from "@/components/CTAButton";
import { CompareSlider } from "@/components/services/case/CompareSlider";
import { CountUp } from "@/components/services/case/CountUp";
import { SiteTour } from "@/components/services/case/SiteTour";
import type { TourStep } from "@/components/services/case/SiteTour";
import { SlopSite } from "@/components/services/case/SlopSite";
import { screenMeta } from "@/lib/data/portfolio-screens";
import { testimonials } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils";

// Místo tabulky „sami s AI × my“ skutečný důkaz ve třech krocích:
// 1. posuvné srovnání webu z jedné věty (smyšlený, schválně odfláknutý)
//    a webu statku U Cerhů, který jsme postavili,
// 2. prohlídka webu U Cerhů: proč funguje (strategie, prodejní struktura, design),
// 3. výsledek a slova klienta.

// Celostránkový screenshot má od ~9 700 px opakovanou úvodní obrazovku
// (artefakt focení), kroky proto míří jen do horní části.
const FULL = screenMeta["u-cerhu"].full;

const STEPS: TourStep[] = [
  {
    tag: "Strategie",
    title: "Důvod vybrat si je hned na první obrazovce",
    text: "Nejdřív jsme zjistili, proč si páry vybírají právě tenhle statek. Svatební statek v Českém ráji, jedna svatba týdně, celý areál jen pro snoubence. A telefon na jedno kliknutí.",
    offset: 0,
  },
  {
    tag: "Prodejní struktura",
    title: "Čísla místo frází a pod nimi další krok",
    text: "100 hostů, 1 svatba týdně, 25 lůžek. Žádné „kvalita a profesionalita“. Pod každou nabídkou je tlačítko, které vede dál.",
    offset: 2620,
  },
  {
    tag: "Design",
    title: "Skutečné svatby, žádná fotobanka",
    text: "Barvy, písmo i fotky podle statku z roku 1590. Web vypadá jako místo, kam chcete přijet, ne jako tisící šablona.",
    offset: 6330,
  },
];

// Srovnání bod po bodu. Čísla sedí na obou webech v posuvníku na stejné
// téma: x/y v procentech náhledu (oba mají poměr 3024 × 1964).
type Point = {
  topic: string;
  slop: string;
  ours: string;
  slopPin: { x: number; y: number };
  ourPin: { x: number; y: number };
};

const POINTS: Point[] = [
  {
    topic: "Nadpis",
    slop: "„Vytvořte nezapomenutelné zážitky.“ Kdo, co a kde?",
    ours: "Svatební statek v Českém ráji. Jasné na první pohled.",
    slopPin: { x: 12, y: 28 },
    ourPin: { x: 31.5, y: 33.7 },
  },
  {
    topic: "Text",
    slop: "Lorem ipsum a „řešení na míru pro vaše potřeby“. Nic konkrétního.",
    ours: "Jedna svatba týdně, celý areál jen pro snoubence.",
    slopPin: { x: 17.5, y: 45 },
    ourPin: { x: 28.5, y: 79 },
  },
  {
    topic: "Kontakt",
    slop: "„Get started.“ Anglicky, a začít co? Telefon nikde.",
    ours: "Telefon hned v první obrazovce, na jedno kliknutí.",
    slopPin: { x: 31, y: 54 },
    ourPin: { x: 32, y: 91.5 },
  },
  {
    topic: "Čísla",
    slop: "500+ klientů a podpora 24/7. Vymyšlené, a každý to pozná.",
    ours: "Skutečná čísla: 100 hostů, 25 lůžek, statek z roku 1590.",
    slopPin: { x: 24, y: 63.5 },
    ourPin: { x: 34.5, y: 72.5 },
  },
  {
    topic: "Fotky",
    slop: "Rozbitý obrázek a fialový přechod místo místa, kam máte přijet.",
    ours: "Skutečný statek a skutečné svatby, žádná fotobanka.",
    slopPin: { x: 86, y: 81 },
    ourPin: { x: 8, y: 46 },
  },
];

function Pin({ n, x, y, tone }: { n: number; x: number; y: number; tone: "bad" | "good" }) {
  return (
    <span
      aria-hidden="true"
      style={{ left: `${x}%`, top: `${y}%` }}
      className={cn(
        "pointer-events-none absolute flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[10px] font-medium shadow-[0_4px_14px_rgba(0,0,0,0.45)] md:h-8 md:w-8 md:text-[13px]",
        tone === "bad" ? "bg-[#e0685a] text-white" : "bg-[#c9a84c] text-[#080808]"
      )}
    >
      {n}
    </span>
  );
}

function Mark({ n, tone }: { n: number; tone: "bad" | "good" }) {
  const bad = tone === "bad";
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[12px] font-medium",
        bad ? "bg-[#e0685a]/15 text-[#f0a397] ring-1 ring-[#e0685a]/45" : "bg-[#c9a84c] text-[#080808]"
      )}
    >
      {n}
    </span>
  );
}

const review = testimonials.find((item) => item.url.includes("u-cerhu"));

const label = "inline-flex items-center gap-1.5 rounded-full bg-[#080808]/75 px-2.5 py-1 font-body text-[10px] font-medium backdrop-blur md:gap-2 md:px-3.5 md:py-2 md:text-[13px]";

export function WebCaseStudy() {
  return (
    <div>
      {/* 1. Srovnání */}
      <CompareSlider
        className="aspect-[3024/1964]"
        left={
          <>
            <SlopSite />
            {POINTS.map((point, i) => (
              <Pin key={point.topic} n={i + 1} {...point.slopPin} tone="bad" />
            ))}
          </>
        }
        right={
          <Image
            src="/portfolio/screens/u-cerhu-desktop.jpg"
            alt="Úvodní obrazovka webu statku U Cerhů: svatební statek v Českém ráji, jedna svatba týdně a telefon na první pohled"
            fill
            sizes="(min-width: 1280px) 1180px, 100vw"
            className="pointer-events-none object-cover"
            draggable={false}
          />
        }
        rightOverlay={POINTS.map((point, i) => (
          <Pin key={point.topic} n={i + 1} {...point.ourPin} tone="good" />
        ))}
        leftLabel={<span className={`${label} text-[#f0a397]`}>Sami s AI · 30 vteřin</span>}
        rightLabel={
          <span className={`${label} text-[#f0ece6]`}>
            <Vizeon /> <span className="text-text-secondary">·</span> u-cerhu.cz
          </span>
        }
      />

      {/* Bod po bodu: co je na webu z AI špatně a co je na našem dobře. */}
      <div className="mt-10 md:mt-14">
        <div className="hidden grid-cols-2 gap-12 pb-4 md:grid">
          <p className="font-body text-[14px] font-medium text-[#f0a397]">Web z jedné věty</p>
          <p className="font-body text-[14px] font-medium text-[#e3c878]">Web od nás · u-cerhu.cz</p>
        </div>
        <ol>
          {POINTS.map((point, i) => (
            <li key={point.topic} className="grid gap-4 border-t border-white/[0.08] py-6 md:grid-cols-2 md:gap-12">
              <div className="flex gap-4">
                <Mark n={i + 1} tone="bad" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary">{point.topic}</p>
                  <p className="mt-1.5 font-body text-[16px] leading-[1.55] text-[#b9b1a4] md:text-[17px]">{point.slop}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mark n={i + 1} tone="good" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c9a84c] md:invisible">{point.topic}</p>
                  <p className="mt-1.5 font-body text-[16px] font-medium leading-[1.55] text-[#f6f2ea] md:text-[17px]">{point.ours}</p>
                </div>
              </div>
            </li>
          ))}
          <li className="grid gap-4 border-t border-white/[0.08] pt-7 md:grid-cols-2 md:gap-12">
            <p className="font-display text-[22px] font-light text-[#f0a397] md:pl-11 md:text-[26px]">Zavře to a jde ke konkurenci.</p>
            <p className="font-display text-[22px] font-light text-[#e3c878] md:pl-11 md:text-[26px]">Snoubenci volají.</p>
          </li>
        </ol>
      </div>

      {/* 2. Proč funguje */}
      <div className="mt-28 md:mt-40">
        <p className="mb-12 max-w-3xl font-display text-[30px] font-light leading-[1.12] text-[#f0ece6] md:mb-4 md:text-[46px]">
          Proč ten náš funguje? <em>Nic na něm není náhoda.</em>
        </p>
        <SiteTour
          steps={STEPS}
          url="u-cerhu.cz"
          shot={{
            src: "/portfolio/screens/u-cerhu-desktop-full.webp",
            width: FULL.width,
            height: FULL.height,
            alt: "Web statku U Cerhů od úvodní obrazovky přes nabídku svateb po galerii",
          }}
        />
      </div>

      {/* 3. Výsledek */}
      <div className="mt-24 grid items-start gap-12 border-t border-white/[0.08] pt-14 md:mt-32 md:grid-cols-[auto_1fr] md:gap-20 md:pt-20">
        <div>
          <p className="font-display text-[120px] font-light leading-[0.8] text-[#c9a84c] md:text-[168px]">
            <CountUp to={18} />
          </p>
          <p className="mt-6 font-body text-[19px] font-medium text-[#f6f2ea]">nových poptávek od začátku spolupráce</p>
          <p className="mt-1 font-body text-[16px] text-text-secondary">Bez jediné koruny za reklamu.</p>
        </div>
        <div className="md:pt-3">
          {review && (
            <figure>
              <blockquote className="font-display text-[22px] font-light leading-[1.45] text-[#f0ece6] md:text-[28px]">
                „{brandText((review.excerpt ?? review.quote).replace("u-cerhu.cz", "u‑cerhu.cz"), "display")}“
              </blockquote>
              <figcaption className="mt-5 font-body text-[15px] text-text-secondary">{review.name}, statek U Cerhů</figcaption>
            </figure>
          )}
          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
            <CTAButton className="inline-flex items-center justify-center whitespace-nowrap bg-[#c9a84c] px-8 py-4 font-body text-[14px] font-semibold uppercase tracking-[0.1em] text-[#080808] transition-colors duration-300 hover:bg-[#d4b968]">
              Chci web, který prodává →
            </CTAButton>
            <Link href="/ukazky-webu/u-cerhu" className="font-body text-[15px] text-[#f0ece6] underline decoration-white/25 underline-offset-4 hover:decoration-[#c9a84c]">
              Celý projekt U Cerhů
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
