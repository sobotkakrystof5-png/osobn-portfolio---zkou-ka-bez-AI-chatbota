// Podstránky Řešení na míru (/reseni-na-miru/<slug>), 12/2026. Jedna šablona
// (app/reseni-na-miru/[slug]/page.tsx), obsah tady. Každá stránka cílí na
// jedno hledané spojení (CRM na míru, aplikace na míru, dashboard, rezervační
// systém, automatizace procesů, propojení systémů) a prodává výsledek pro
// firmu, technologie je jen štítek. Žádná cena „od“: cenu klient dostane
// v nabídce po analýze zdarma. Žádná vymyšlená čísla ani reference.
//
// Texty jsou krátké věty (majitel nechce textem přeplněné stránky), VIZEON
// se v nich nepíše (logo by šlo jen přes brandText).

export type SolutionVisualKind = "crm" | "app" | "dashboard" | "booking" | "automation" | "integration";

export type SolutionPage = {
  slug: string;
  /** Krátký název do karet, drobečků a odkazů. */
  name: string;
  /** Technologie jako štítek pod názvem (ne prodejní argument). */
  tech: string;
  /** Jedna věta do karty na rozcestníku. */
  card: string;
  title: string;
  description: string;
  ogSubtitle: string;
  serviceType: string;
  h1: string;
  /** Druhá část H1 v kurzívě. */
  h1Em: string;
  lead: string;
  visual: SolutionVisualKind;
  visualLabel: string;
  pains: { title: string; text: string }[];
  flowTitle: string;
  flow: { title: string; text: string }[];
  features: { title: string; text: string }[];
  compare: { moment: string; manual: string; auto: string }[];
  /** Pro koho: krátké štítky oborů a typů firem. */
  fits: string[];
  faq: { question: string; answer: string }[];
  related: string[];
};

export const SOLUTION_PAGES: SolutionPage[] = [
  {
    slug: "crm-na-miru",
    name: "CRM na míru",
    tech: "Webová aplikace",
    card: "Všechny zakázky, zákazníci a úkoly na jednom místě.",
    title: "CRM na míru pro malé a střední firmy",
    description:
      "CRM systém na míru podle toho, jak u vás běží zakázky. Poptávky, zákazníci, nabídky a úkoly na jednom místě, napojené na fakturaci a e-mail. Analýza zdarma.",
    ogSubtitle: "Zakázky, zákazníci a úkoly na jednom místě",
    serviceType: "CRM systém na míru",
    h1: "CRM na míru pro vaši firmu.",
    h1Em: "Zakázky a zákazníci na jednom místě.",
    lead: "Žádné ohýbání firmy podle krabicového programu. Postavíme CRM přesně podle toho, jak u vás putuje zakázka od poptávky po fakturu.",
    visual: "crm",
    visualLabel: "Ukázka CRM: zakázka se sama posouvá z poptávky přes nabídku a realizaci až do stavu hotovo",
    pains: [
      { title: "Zakázky v tabulkách a v hlavě", text: "Kdo má co na starosti, ví jen ten, kdo zrovna nemá dovolenou." },
      { title: "Poptávky propadají", text: "Zpráva zapadne v e-mailu a zákazník mezitím objedná jinde." },
      { title: "Krabicové CRM nesedí", text: "Platíte za stovky funkcí a stejně si vedete vedle tabulku." },
    ],
    flowTitle: "Jedna zakázka, od poptávky po fakturu",
    flow: [
      { title: "Poptávka", text: "Z webu, e-mailu nebo telefonu se sama založí jako nová zakázka." },
      { title: "Nabídka", text: "Připravíte ji ze šablony a systém hlídá, kdy se ozvat." },
      { title: "Realizace", text: "Úkoly, termíny a lidé. Každý vidí, co je na něm." },
      { title: "Faktura", text: "Vznikne z údajů, které už v CRM jsou. Nic se nepřepisuje." },
    ],
    features: [
      { title: "Přehled zakázek", text: "Tabule se stavy, které odpovídají vaší práci." },
      { title: "Karta zákazníka", text: "Historie zakázek, kontakty, poznámky i dokumenty." },
      { title: "Úkoly a připomínky", text: "Nic nezapadne, systém připomene sám." },
      { title: "Napojení na fakturaci", text: "Faktura z hotové zakázky jedním kliknutím." },
      { title: "Práva podle rolí", text: "Technik vidí své zakázky, vedení všechno." },
      { title: "V mobilu i v terénu", text: "Funguje v prohlížeči, bez instalace." },
    ],
    compare: [
      { moment: "Přijde poptávka", manual: "Leží v e-mailu, dokud si jí někdo nevšimne.", auto: "Sama se založí a někdo ji dostane na starost." },
      { moment: "Stav zakázky", manual: "Zjišťujete telefonem a na poradě.", auto: "Vidíte ho v CRM, kdykoli i z mobilu." },
      { moment: "Zákazník se ozve znovu", manual: "Hledáte, co jste mu minule dělali.", auto: "Celá historie je na jeho kartě." },
      { moment: "Hotová zakázka", manual: "Data přepisujete do fakturace.", auto: "Faktura vznikne z údajů v systému." },
    ],
    fits: ["Řemeslníci a montážní firmy", "Servisy", "Stavební firmy", "Agentury", "Velkoobchod", "Služby s více lidmi"],
    faq: [
      {
        question: "Proč CRM na míru, a ne hotový program?",
        answer:
          "Hotové CRM vás nutí pracovat podle sebe. CRM na míru má jen to, co opravdu používáte, a stavy zakázek pojmenované tak, jak jim u vás říkáte. Lidé ho proto skutečně používají.",
      },
      {
        question: "Kolik stojí CRM na míru?",
        answer:
          "Záleží na tom, co má umět a co se propojuje. Úvodní analýza je zdarma a hned po ní dostanete pevnou cenu v nabídce.",
      },
      {
        question: "Přenesete data z našich tabulek?",
        answer: "Ano. Zákazníky, zakázky i historii převedeme z tabulek nebo ze starého programu, abyste nezačínali od nuly.",
      },
      {
        question: "Půjde CRM napojit na fakturaci a web?",
        answer:
          "Ano, to je jeden z hlavních důvodů, proč CRM na míru stavět. Poptávky z webu se zakládají samy a faktury vznikají z hotových zakázek.",
      },
      {
        question: "Komu patří data?",
        answer: "Vám. Kudy data tečou a kde jsou uložená, víte předem. Vše v souladu s GDPR.",
      },
    ],
    related: ["propojeni-systemu", "dashboardy-a-reporty", "automatizace-procesu"],
  },
  {
    slug: "aplikace-na-miru",
    name: "Interní aplikace a portály",
    tech: "Webová aplikace · Klientský portál",
    card: "Nástroj přesně podle toho, jak u vás práce probíhá.",
    title: "Webová aplikace na míru: interní systém a klientský portál",
    description:
      "Interní aplikace a klientské portály na míru. Nástroj přesně podle toho, jak u vás práce probíhá, v prohlížeči i v mobilu. Analýza zdarma, pevná cena předem.",
    ogSubtitle: "Interní systémy a klientské portály",
    serviceType: "Webová aplikace na míru",
    h1: "Webová aplikace na míru.",
    h1Em: "Nástroj přesně podle vaší práce.",
    lead: "Interní systém pro vaše lidi nebo portál pro zákazníky. Postavíme ho podle toho, jak u vás práce opravdu probíhá, ne podle šablony.",
    visual: "app",
    visualLabel: "Ukázka klientského portálu: zákazník sám vidí, v jakém stavu je jeho zakázka, a stáhne si dokumenty",
    pains: [
      { title: "Excel, který umí jen jeden člověk", text: "Celá firma stojí na souboru, kterému nikdo jiný nerozumí." },
      { title: "Zákazníci pořád volají", text: "„V jakém stavu je moje objednávka?“ Desetkrát denně." },
      { title: "Papíry a formuláře", text: "Výkazy, předávací protokoly a žádosti se přepisují ručně." },
    ],
    flowTitle: "Jak vzniká aplikace na míru",
    flow: [
      { title: "Mapujeme práci", text: "Kdo co dělá, s jakými daty a kde se to zasekává." },
      { title: "Klikací návrh", text: "Obrazovky si proklikáte dřív, než se začne programovat." },
      { title: "Stavba po částech", text: "První část používáte brzy, další přibývají." },
      { title: "Ladění v provozu", text: "Podle toho, jak s ní lidé pracují, ji dotáhneme." },
    ],
    features: [
      { title: "Klientský portál", text: "Zákazník vidí stav zakázky, dokumenty i faktury." },
      { title: "Formuláře a výkazy", text: "Vyplní se v mobilu a data jdou rovnou do systému." },
      { title: "Schvalování", text: "Žádosti, nabídky a objednávky projdou po krocích." },
      { title: "Kalkulačky", text: "Cena nebo nabídka se spočítá sama podle zadání." },
      { title: "Přístupy a role", text: "Každý vidí jen to, co potřebuje." },
      { title: "Bez instalace", text: "Běží v prohlížeči na počítači i v mobilu." },
    ],
    compare: [
      { moment: "Zákazník chce znát stav", manual: "Zavolá a vy hledáte odpověď.", auto: "Podívá se do portálu sám." },
      { moment: "Výkaz z terénu", manual: "Papír, fotka, přepis do tabulky.", auto: "Vyplní ho v mobilu, data jsou hned v systému." },
      { moment: "Schválení nákupu", manual: "E-mail, urgence, zapomenutá odpověď.", auto: "Žádost přijde, schválíte jedním kliknutím." },
      { moment: "Nový kolega", manual: "Týden se učí, kde co je.", auto: "Aplikace ho provede krok za krokem." },
    ],
    fits: ["Výrobní firmy", "Servisní firmy", "Účetní kanceláře", "Realitní kanceláře", "Firmy s lidmi v terénu", "B2B dodavatelé"],
    faq: [
      {
        question: "Jaký je rozdíl mezi webem a webovou aplikací?",
        answer:
          "Web informuje a přivádí zákazníky. Webová aplikace je nástroj, ve kterém se pracuje: zakládají se záznamy, schvaluje, počítá a sdílí. Běží v prohlížeči, takže ji nemusíte instalovat.",
      },
      {
        question: "Kolik stojí aplikace na míru?",
        answer: "Analýza je zdarma. Podle ní navrhneme rozsah a pevnou cenu dostanete v nabídce, ještě než začneme.",
      },
      {
        question: "Jak dlouho vývoj trvá?",
        answer:
          "Termín dostanete v nabídce spolu s cenou. Kde to jde, spouštíme po částech, takže první část používáte dřív, než je hotové všechno.",
      },
      {
        question: "Bude fungovat i v mobilu?",
        answer: "Ano. Aplikace běží v prohlížeči a přizpůsobí se telefonu, takže ji lidé v terénu mají vždy po ruce.",
      },
      {
        question: "Co když budeme chtít později něco přidat?",
        answer: "Aplikaci stavíme tak, aby šla rozšiřovat. Nové funkce přidáme, až je budete potřebovat.",
      },
    ],
    related: ["crm-na-miru", "propojeni-systemu", "rezervacni-system-na-miru"],
  },
  {
    slug: "dashboardy-a-reporty",
    name: "Dashboardy a reporty",
    tech: "Dashboard · Napojení dat",
    card: "Čísla pro rozhodnutí se plní sama, každé pondělí ve schránce.",
    title: "Firemní dashboard a automatické reporty na míru",
    description:
      "Dashboard na míru, který se plní sám z fakturace, e-shopu i tabulek. Tržby, zakázky a nezaplacené faktury na jedné obrazovce a report každé pondělí v e-mailu.",
    ogSubtitle: "Čísla pro rozhodnutí se plní sama",
    serviceType: "Firemní dashboard a reporting na míru",
    h1: "Dashboard na míru.",
    h1Em: "Čísla firmy na jedné obrazovce.",
    lead: "Tržby, zakázky, nezaplacené faktury i výkon reklam. Dashboard se plní sám z programů, které už používáte, a každé pondělí vám přijde shrnutí e-mailem.",
    visual: "dashboard",
    visualLabel: "Ukázka dashboardu: ukazatele firmy a graf tržeb se plní samy a v pondělí odejde report e-mailem",
    pains: [
      { title: "Report trvá den", text: "Čísla skládáte z pěti tabulek a stejně nesedí." },
      { title: "Rozhodujete podle pocitu", text: "Data máte, jen se k nim nedá rychle dostat." },
      { title: "Peníze víte pozdě", text: "Kdo nezaplatil, zjistíte až na konci měsíce." },
    ],
    flowTitle: "Odkud se čísla berou",
    flow: [
      { title: "Napojíme zdroje", text: "Fakturace, e-shop, CRM, tabulky, reklamy." },
      { title: "Data se spojí", text: "Jednou definujeme, co je tržba a co zakázka. Pak to platí všude." },
      { title: "Dashboard", text: "Přehled na jedné obrazovce, v počítači i v mobilu." },
      { title: "Report v e-mailu", text: "Každé pondělí shrnutí, bez otevírání čehokoli." },
    ],
    features: [
      { title: "Plní se sám", text: "Žádné ruční kopírování čísel." },
      { title: "Ukazatele podle vás", text: "Jen čísla, podle kterých se opravdu rozhodujete." },
      { title: "Upozornění", text: "Když něco ujede, dozvíte se to hned." },
      { title: "Pondělní report", text: "Shrnutí týdne v e-mailu, každé pondělí ráno." },
      { title: "Více zdrojů v jednom", text: "Fakturace, e-shop, CRM i reklamy dohromady." },
      { title: "Přístup pro tým", text: "Každý vidí čísla, která potřebuje." },
    ],
    compare: [
      { moment: "Pondělní porada", manual: "Ráno skládáte čísla do prezentace.", auto: "Report už máte v e-mailu." },
      { moment: "Kolik jsme vydělali", manual: "Otevíráte fakturaci, banku a tabulky.", auto: "Jedno číslo na dashboardu." },
      { moment: "Neplatič", manual: "Zjistíte na konci měsíce.", auto: "Upozornění přijde hned po splatnosti." },
      { moment: "Vyplácí se reklama", manual: "Nikdo neví jistě.", auto: "Útrata a zakázky vedle sebe." },
    ],
    fits: ["Majitelé a vedení", "E-shopy", "Firmy s pobočkami", "Obchodní týmy", "Výroba", "Služby"],
    faq: [
      {
        question: "Z jakých programů umíte čísla brát?",
        answer:
          "Z většiny programů, které mají napojení přes API nebo export dat: fakturace, e-shopové platformy, CRM, Google tabulky, reklamní systémy. Co přesně jde napojit u vás, zjistíme při analýze.",
      },
      {
        question: "Proč ne Excel nebo hotový nástroj?",
        answer:
          "Excel se neplní sám a hotové nástroje často neumí spojit data z vašich konkrétních programů. Dashboard na míru ukazuje přesně vaše čísla a aktualizuje se bez práce.",
      },
      {
        question: "Kolik dashboard stojí?",
        answer: "Záleží hlavně na počtu napojených zdrojů. Analýza je zdarma a pevnou cenu dostanete v nabídce hned po ní.",
      },
      {
        question: "Jak často se čísla obnovují?",
        answer: "Podle potřeby a podle možností zdroje. Některá data se obnovují průběžně, jiná jednou denně. Domluvíme se předem.",
      },
      {
        question: "Jsou naše data v bezpečí?",
        answer: "Přístup mají jen lidé, které určíte. Kudy data tečou a kde jsou uložená, víte předem. Vše v souladu s GDPR.",
      },
    ],
    related: ["propojeni-systemu", "crm-na-miru", "automatizace-procesu"],
  },
  {
    slug: "rezervacni-system-na-miru",
    name: "Rezervační systémy",
    tech: "Online rezervace",
    card: "Zákazníci si termín vyberou sami, vy jen potvrdíte.",
    title: "Rezervační systém na míru: online rezervace bez telefonování",
    description:
      "Online rezervační systém na míru napojený na váš web a kalendář. Zákazník si vybere volný termín sám, připomínka odejde automaticky. Analýza zdarma.",
    ogSubtitle: "Online rezervace bez telefonování",
    serviceType: "Online rezervační systém na míru",
    h1: "Rezervační systém na míru.",
    h1Em: "Termíny bez telefonování.",
    lead: "Zákazník si na vašem webu vybere volný termín sám, kdykoli i v noci. Vy jen potvrdíte a připomínka mu odejde sama.",
    visual: "booking",
    visualLabel: "Ukázka rezervačního systému: zákazník vybere volný termín v kalendáři a připomínka odejde sama",
    pains: [
      { title: "Telefon zvoní při práci", text: "Domlouvání termínů zabere víc času než samotná práce." },
      { title: "Zákazníci nepřijdou", text: "Zapomenou a vám zůstane prázdné okno v rozvrhu." },
      { title: "Univerzální systém nesedí", text: "Neumí vaše služby, délky ani pravidla." },
    ],
    flowTitle: "Jak rezervace probíhá",
    flow: [
      { title: "Výběr služby", text: "Zákazník zvolí službu a vidí jen to, co dává smysl." },
      { title: "Volný termín", text: "Kalendář ukazuje skutečně volná místa, bez dvojích rezervací." },
      { title: "Potvrzení", text: "Potvrdíte jedním kliknutím, nebo se potvrdí samo." },
      { title: "Připomínka", text: "Den předem odejde zákazníkovi e-mail nebo SMS." },
    ],
    features: [
      { title: "Na vašem webu", text: "Rezervace přímo na webu, ve vašem vzhledu." },
      { title: "Vaše pravidla", text: "Délky služeb, pauzy, více lidí i místností." },
      { title: "Připomínky", text: "E-mail nebo SMS den předem, méně zapomenutých termínů." },
      { title: "Napojení na kalendář", text: "Termíny se propíšou do kalendáře, který používáte." },
      { title: "Platba předem", text: "Záloha nebo celá platba online, když ji chcete." },
      { title: "Přehled v mobilu", text: "Den máte v telefonu, změny vidíte hned." },
    ],
    compare: [
      { moment: "Zákazník chce termín", manual: "Volá, když zrovna pracujete.", auto: "Vybere si sám na webu, i v noci." },
      { moment: "Domluva", manual: "Tři telefonáty a SMS sem a tam.", auto: "Jedna rezervace, hotovo." },
      { moment: "Den předem", manual: "Připomínáte ručně, nebo vůbec.", auto: "Připomínka odejde sama." },
      { moment: "Zrušení", manual: "Okno zůstane prázdné.", auto: "Termín se uvolní a může ho vzít další." },
    ],
    fits: ["Kadeřnictví a kosmetika", "Masáže a wellness", "Fitness trenéři", "Autoservisy", "Poradci a lektoři", "Půjčovny"],
    faq: [
      {
        question: "Proč rezervační systém na míru, a ne hotový?",
        answer:
          "Hotový systém je rychlý start, ale často neumí vaše pravidla, platí se měsíčně za každého uživatele a vypadá jinak než váš web. Na míru stavíme tam, kde máte specifické služby, napojení nebo pravidla.",
      },
      {
        question: "Potřebuji jednoduché rezervace hned. Co doporučíte?",
        answer:
          "Pro řemeslníky a služby máme hotový rezervační modul v našem systému ZakazIQ. Systém na míru dává smysl, když vám hotové řešení nestačí.",
      },
      {
        question: "Napojíte rezervace na můj kalendář?",
        answer: "Ano, termíny se propíšou do kalendáře, který používáte, a obsazené časy se v rezervacích nenabídnou.",
      },
      {
        question: "Jde platit předem?",
        answer: "Ano, rezervaci jde spojit se zálohou nebo celou platbou online. Pomáhá to proti zákazníkům, kteří nepřijdou.",
      },
      {
        question: "Kolik rezervační systém stojí?",
        answer: "Záleží na pravidlech a napojeních. Analýza je zdarma a pevnou cenu dostanete v nabídce hned po ní.",
      },
    ],
    related: ["aplikace-na-miru", "automatizace-procesu", "crm-na-miru"],
  },
  {
    slug: "automatizace-procesu",
    name: "Automatizace procesů",
    tech: "n8n · Python",
    card: "Opakovaná práce, která se udělá sama na pozadí.",
    title: "Automatizace firemních procesů na míru",
    description:
      "Automatizace procesů pro malé a střední firmy. Faktury, e-maily, tabulky a připomínky se udělají samy na pozadí. Najdeme, co se vyplatí automatizovat. Analýza zdarma.",
    ogSubtitle: "Opakovaná práce, která se udělá sama",
    serviceType: "Automatizace firemních procesů",
    h1: "Automatizace procesů.",
    h1Em: "Opakovaná práce se udělá sama.",
    lead: "Přepisování, kopírování, připomínání. Najdeme úkoly, které se u vás každý den opakují, a necháme je běžet samy na pozadí.",
    visual: "automation",
    visualLabel: "Ukázka automatizace: z nové objednávky vznikne faktura, odejde e-mail a vše se zapíše do tabulky bez klikání",
    pains: [
      { title: "Stejná data dokola", text: "Z e-mailu do tabulky, z tabulky do fakturace." },
      { title: "Lidé dělají práci robota", text: "Šikovní kolegové tráví hodiny kopírováním." },
      { title: "Chyby z přepisu", text: "Překlep v čísle účtu nebo v adrese stojí peníze." },
    ],
    flowTitle: "Co se stane, když přijde objednávka",
    flow: [
      { title: "Spouštěč", text: "Nová objednávka, e-mail, formulář nebo čas v kalendáři." },
      { title: "Zpracování", text: "Data se zkontrolují, doplní a roztřídí." },
      { title: "Akce", text: "Faktura, e-mail, zápis do tabulky, úkol pro kolegu." },
      { title: "Kontrola", text: "Když něco nesedí, dostanete upozornění. Nic se neztratí." },
    ],
    features: [
      { title: "Faktury samy", text: "Z objednávky nebo hotové zakázky bez přepisování." },
      { title: "E-maily a připomínky", text: "Potvrzení, upomínky a follow-upy odejdou samy." },
      { title: "Třídění pošty a poptávek", text: "Zpráva dorazí ke správnému člověku." },
      { title: "Práce s dokumenty", text: "Údaje z PDF a příloh se vytáhnou samy." },
      { title: "Hlídání chyb", text: "Když automatizace narazí, víte o tom hned." },
      { title: "Běží na pozadí", text: "Nikdo na nic neklikne, nikdo na nic nezapomene." },
    ],
    compare: [
      { moment: "Nová objednávka", manual: "Přepíšete ji do tří programů.", auto: "Propíše se všude sama." },
      { moment: "Faktura po splatnosti", manual: "Všimnete si, až chybí peníze.", auto: "Upomínka odejde sama." },
      { moment: "Příloha s daty", manual: "Opisujete čísla z PDF.", auto: "Údaje se vytáhnou a zapíšou." },
      { moment: "Konec dne", manual: "Doděláváte papíry.", auto: "Je hotovo, jdete domů." },
    ],
    fits: ["E-shopy", "Účetní kanceláře", "Řemeslné firmy", "Agentury", "Velkoobchod", "Administrativa"],
    faq: [
      {
        question: "Co se vyplatí automatizovat jako první?",
        answer:
          "Úkoly, které se opakují každý den nebo týden a dělají se pořád stejně: přepisování objednávek, faktury, upomínky, třídění e-mailů. Při analýze je seřadíme podle toho, kolik času ušetří.",
      },
      {
        question: "V čem automatizace stavíte?",
        answer:
          "Nejčastěji v n8n a v Pythonu. Pro vás je důležitější výsledek: úkol se udělá sám a vy víte, kdyby něco selhalo.",
      },
      {
        question: "Musíme měnit programy, které používáme?",
        answer: "Většinou ne. Automatizace propojí to, co už máte. Nový program navrhneme jen tam, kde ten stávající firmu brzdí.",
      },
      {
        question: "Co když automatizace selže?",
        answer: "Každá automatizace hlídá sama sebe. Když narazí na chybu, dostanete upozornění a data se neztratí.",
      },
      {
        question: "Kolik automatizace stojí?",
        answer: "Analýza je zdarma. Cenu dostanete pevně v nabídce a obvykle se vyplatí tím, kolik hodin ruční práce ušetří.",
      },
    ],
    related: ["propojeni-systemu", "crm-na-miru", "dashboardy-a-reporty"],
  },
  {
    slug: "propojeni-systemu",
    name: "Propojení systémů",
    tech: "API · Integrace",
    card: "Fakturace, e-mail, sklad i tabulky si předávají data samy.",
    title: "Propojení systémů a integrace přes API na míru",
    description:
      "Propojíme e-shop, fakturaci, sklad, CRM, e-mail i tabulky, aby si data předávaly samy. Integrace přes API na míru, bez přepisování a bez výměny programů. Analýza zdarma.",
    ogSubtitle: "Programy, které si předávají data samy",
    serviceType: "Integrace a propojení firemních systémů",
    h1: "Propojení systémů.",
    h1Em: "Programy si předávají data samy.",
    lead: "E-shop, fakturace, sklad, CRM i tabulky. Propojíme programy, které už používáte, aby se nic nepřepisovalo ručně a všude platila stejná čísla.",
    visual: "integration",
    visualLabel: "Ukázka propojení systémů: objednávka z e-shopu sama doputuje do fakturace, skladu, e-mailu a tabulek",
    pains: [
      { title: "Každý program žije zvlášť", text: "E-shop neví o skladu, fakturace neví o CRM." },
      { title: "Čísla nesedí", text: "V každém programu jiný stav a nikdo neví, který platí." },
      { title: "Výměna všeho je drahá", text: "A přitom programy, které máte, vám jinak vyhovují." },
    ],
    flowTitle: "Jedna objednávka, všude najednou",
    flow: [
      { title: "E-shop", text: "Zákazník objedná a zaplatí." },
      { title: "Fakturace", text: "Faktura vznikne sama a odejde zákazníkovi." },
      { title: "Sklad", text: "Zboží se odepíše a hlídá se minimální zásoba." },
      { title: "Přehled", text: "Tržba se propíše do tabulky a dashboardu." },
    ],
    features: [
      { title: "Napojení přes API", text: "Spolehlivé spojení programů, které to umí." },
      { title: "I bez API", text: "Exporty, e-maily nebo soubory umíme zpracovat taky." },
      { title: "Jeden zdroj pravdy", text: "Kontakt nebo cena se změní jednou a platí všude." },
      { title: "Obousměrně", text: "Data tečou tam, kam mají, a zpátky." },
      { title: "Hlídání spojení", text: "Když se něco zasekne, víte o tom hned." },
      { title: "Bez výměny programů", text: "Zůstanete u toho, na co jste zvyklí." },
    ],
    compare: [
      { moment: "Objednávka z e-shopu", manual: "Přepisujete ji do fakturace.", auto: "Faktura vznikne sama." },
      { moment: "Stav skladu", manual: "Každý program ukazuje jiné číslo.", auto: "Všude stejné, aktuální." },
      { moment: "Nový zákazník", manual: "Zakládáte ho ve třech programech.", auto: "Jednou, a propíše se všude." },
      { moment: "Měsíční uzávěrka", manual: "Hledáte rozdíly mezi tabulkami.", auto: "Čísla sedí, protože jsou jedna." },
    ],
    fits: ["E-shopy", "Velkoobchod", "Výrobní firmy", "Účetní kanceláře", "Servisní firmy", "Firmy s více programy"],
    faq: [
      {
        question: "Jaké programy umíte propojit?",
        answer:
          "Většinu programů, které mají API, napojení přes webhook nebo aspoň export dat: e-shopové platformy, fakturační a účetní programy, CRM, e-mail, Google tabulky, kalendáře. Co přesně jde u vás, ověříme při analýze.",
      },
      {
        question: "Co když náš program API nemá?",
        answer: "Často jde pracovat s exporty, e-maily nebo soubory, které program vytváří. Když to opravdu nejde, řekneme vám to rovnou.",
      },
      {
        question: "Musíme kvůli propojení měnit programy?",
        answer: "Ne, právě o to jde. Propojíme to, co už máte a na co jsou lidé zvyklí.",
      },
      {
        question: "Co když se jeden z programů aktualizuje a spojení přestane fungovat?",
        answer:
          "Spojení hlídáme. Když se něco zasekne, přijde upozornění a data se nepřepíšou nesmyslem. S průběžnou podporou opravu řešíme za vás.",
      },
      {
        question: "Kolik propojení stojí?",
        answer: "Hlavně podle počtu a typu programů. Analýza je zdarma a pevnou cenu dostanete v nabídce hned po ní.",
      },
    ],
    related: ["automatizace-procesu", "dashboardy-a-reporty", "crm-na-miru"],
  },
];

export function getSolutionPage(slug: string) {
  return SOLUTION_PAGES.find((p) => p.slug === slug);
}

export const solutionHref = (slug: string) => `/reseni-na-miru/${slug}`;
