// Řešení na míru (/reseni-na-miru): FAQ stránky, zároveň zdroj pro JSON-LD
// FAQPage a skupinu otázek na homepage (lib/data/home-faq.ts).
//
// Od 12/2026 VIZEON neprodává technologie („AI agenti“, „voice agenti“), ale
// postup: přijdeme do firmy, najdeme, kde ztrácí čas, a postavíme řešení na
// míru (CRM, aplikace, dashboard, rezervace, automatizace v n8n nebo Pythonu).
// Cenu klient dostane až v nabídce po analýze, proto tu žádná „od“ není.

export const CUSTOM_SOLUTIONS_FAQ: { question: string; answer: string }[] = [
  {
    question: "Nevím, co přesně potřebuji. Vadí to?",
    answer:
      "Vůbec ne, od toho je analýza. Projdeme s vámi, jak firma funguje, kde se ztrácí čas a kde chyby, a teprve potom navrhneme řešení. Někdy stačí propojit to, co už máte.",
  },
  {
    question: "Kolik to stojí?",
    answer:
      "Úvodní analýza je zdarma. Cenu řešení dostanete v nabídce hned po ní, pevně a předem. Záleží na tom, co se staví a kolik systémů se propojuje.",
  },
  {
    question: "Musíme přestat používat programy, na které jsme zvyklí?",
    answer:
      "Většinou ne. Fakturaci, e-mail i tabulky umíme napojit, aby si data předávaly samy. Nový systém navrhneme jen tam, kde ten stávající firmu brzdí.",
  },
  {
    question: "Jak probíhá analýza?",
    answer:
      "Přijedeme za vámi, nebo se spojíme online. Projdeme, jak u vás putuje zakázka od poptávky po fakturu, a řekneme vám, co se vyplatí řešit jako první.",
  },
  {
    question: "Co když se to po spuštění rozbije?",
    answer:
      "Po spuštění řešení ladíme podle provozu a lidi zaškolíme. Potom si můžete vzít průběžnou podporu jako měsíční paušál, nebo řešit každý zásah zvlášť.",
  },
  {
    question: "Co se děje s našimi daty?",
    answer:
      "Volíme řešení, kde data zbytečně neopouštějí vaše systémy, v souladu s GDPR. U každého projektu předem víte, kudy data tečou a kde jsou uložená.",
  },
];
