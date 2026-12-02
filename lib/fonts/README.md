# Fonty pro OG obrázky

Statické TTF řezy jen pro generování náhledových obrázků pro sdílení
(`lib/ogImage.tsx`). Web sám je nepoužívá — ten si Archivo, Chivo Mono a Cormorant (jen logo) tahá přes
`next/font/google` v `app/layout.tsx`.

Proč tu leží jako soubory: `next/og` (satori) neumí woff2 ani `next/font`,
potřebuje syrová data TTF. Stahovat je při buildu ze sítě by znamenalo, že
build spadne, až bude Google Fonts nedostupné.

| Soubor | Řez | Zdroj |
|---|---|---|
| `CormorantGaramond-Light.ttf` | Cormorant Garamond 300 | Google Fonts (v21) |
| `Archivo-Regular.ttf` | Archivo 400, šířka 100 | statická instance z proměnného Archivo[wdth,wght] (fonttools instancer) |
| `Archivo-ExpandedLight.ttf` | Archivo 300, šířka 112 | totéž, rozšířený řez pro nadpisy v OG |

Všechny rodiny jsou pod **SIL Open Font License 1.1**
(<https://openfontlicense.org>), která vložení do webového projektu a jeho
distribuci dovoluje. Cormorant je nezměněný originál z `fonts.gstatic.com`, Archivo jsou odvozené statické instance (OFL to dovoluje, název rodiny zůstává).

Při aktualizaci stáhni znovu z Google Fonts CSS API s `format('truetype')` —
ne woff2 — a nech názvy souborů stejné.
