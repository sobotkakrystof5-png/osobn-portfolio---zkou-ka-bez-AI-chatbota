---
name: bez-eyebrow
description: Hlídá a odstraňuje eyebrow na webu vizeon.cz, tedy drobný verzálkový popisek s prostrkem nad nadpisem sekce nebo stránky („ŘEŠENÍ NA MÍRU“, „POSTUP“, „OTÁZKY“ zlatě v Chivo Mono nad H1/H2). Majitel je zakázal, protože jsou typickým znakem webů od AI. Použij vždy, když stavíš nebo upravuješ sekci, hero, hlavičku stránky, kartu nebo patičku, když majitel píše o „drobných nadpisech nad sekcemi“, „popiscích nad nadpisy“, „eyebrow“ nebo že něco „vypadá jako od Claude/AI“, a před commitem změn v app/ nebo components/.
---

# Bez eyebrow

Rozhodnutí majitele z 12/2026: web nemá žádné drobné popisky nad nadpisy. Zlatá
verzálková řádka v monu nad každou sekcí je šablona, podle které se pozná web od AI.
Totéž hlídá i `design-taste-frontend` („No eyebrows“), tady jsou pravidla pro tenhle repozitář.

## Pravidlo

- Nadpis sekce i stránky stojí sám. Nad H1, H2, H3, citací ani blokem čísel
  nesmí být popisek, ať je zlatý, modrý (ZakazIQ), mono, nebo jako odznak.
- `SectionHead` (`components/services/SectionHead.tsx`) a `PageHeader`
  (`components/layout/PageHeader.tsx`) prop `eyebrow` nemají. Nepřidávat ho zpět.
- Co popisek říkal, patří do nadpisu nebo do první věty pod ním. Často nepatří nikam.
- Token `t.label` v `lib/ui.ts` je jen pro štítek uvnitř boxu (rámeček „Stručná
  odpověď“ v článku), nikdy nad nadpis.

## Co eyebrow není (zůstává)

Štítek, který nese informaci uvnitř karty nebo seznamu, ne nad sekcí:

- číslo kroku („Krok 1 · …“, „01 / 05 · Sklad“),
- typ balíčku nebo tarifu na kartě ceníku,
- kategorie na kartě článku v přehledu blogu,
- popisky sloupců srovnání („Jako náš klient“ / „Vaši zákazníci u vás“).

Takový štítek označ o řádek výš komentářem, aby ho kontrola přeskočila:

```tsx
{/* ne-eyebrow: typ balíčku na kartě ceníku */}
<p className="… uppercase tracking-[0.16em] text-[#c9a84c]">{pkg.kind}</p>
```

Nadpisy sloupců v patičce nejsou eyebrow, ale nesmí tak vypadat: obyčejné písmo,
bez verzálek a zlaté, `font-body font-medium text-[14px] text-[#f0ece6]`.

## Postup

1. **Najdi kandidáty** (z kořene repa):

   ```bash
   node .claude/skills/bez-eyebrow/scripts/najdi.mjs
   ```

   Hlásí každý verzálkový popisek s prostrkem ≥ 0,12 em v barvě značky
   (`#c9a84c`, `#e3c878`, `#8aaee3`, `text-accent`), pod kterým do 6 řádků začíná
   nadpis, a každý výskyt slova `eyebrow` v kódu. Exit 1 = něco našel.

2. **Rozhodni u každého nálezu:**

   | Situace | Co udělat |
   |---|---|
   | Popisek nad H1/H2 | Smazat. U nadpisu pod ním zrušit `mt-*`, který dorovnával mezeru. |
   | Popisek je jediný nadpis bloku (pod ním seznam, ne H2) | Udělat z něj skutečný nadpis ve stylu sousedních H2 (vzor: „Co jsme vytvořili“ v `app/ukazky-webu/[slug]/page.tsx`). |
   | Popisek je zároveň H1 se SEO frází | Viditelně smazat, frázi nechat v `<h1 className="sr-only">`, viditelné motto zůstává (vzor: `app/sluzby/tvorba-webovych-stranek/page.tsx`). |
   | Popisek sdílí obal s odznakem („Připravujeme“) | Smazat popisek i zbytečný obal, odznak nechat. |
   | Strukturní nadpis (patička, sloupce) | Přestylovat podle odstavce výše, ne mazat. |
   | Funkční štítek v kartě nebo seznamu | Nechat a označit `ne-eyebrow`. |

   Po smazání ukliď nepoužité konstanty (`sectionLabel`, `eyebrowNavy`) a importy
   (`cn`, `t`). V hero s CSS animací (`.hero-in`, `heroIn()`) zpoždění dalších
   prvků měnit netřeba.

3. **Ověř:**

   ```bash
   node .claude/skills/bez-eyebrow/scripts/najdi.mjs   # Čisto
   npx tsc --noEmit -p .
   ```

   Pak spusť dev server a projdi aspoň homepage, `/reseni-na-miru`, jednu
   podstránku služby a `/zakaziq`. V konzoli prohlížeče na stránce:

   ```js
   [...document.querySelectorAll("p,span")].filter(el => {
     const s = getComputedStyle(el), n = el.nextElementSibling;
     return s.textTransform === "uppercase" && parseFloat(s.letterSpacing) > 1 &&
       n && /^H[1-3]$/.test(n.tagName);
   }).map(el => el.textContent.trim())
   ```

   Výsledek smí obsahovat jen štítky z části „Co eyebrow není“.

## Poznámky

- Úpravy dělej na všech místech najednou, ať web nezůstane napůl s popisky.
- Když Edit padá na cestě s diakritikou, uprav soubor přes `python3` s relativní cestou.
- Pravidlo značky platí dál: VIZEON v textu přes `<Vizeon />` nebo `brandText()`.
