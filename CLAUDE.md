# Pravidlo značky: VIZEON vždy ve stylu loga

**Platí vždy a všude na webu.** Kdekoli se ve viditelném textu objeví slovo VIZEON (věta, nadpis,
eyebrow, štítek, badge, patička, data ve `lib/data/*`), sází se ve stylu loga, nikdy jako obyčejné
slovo v písmu okolního textu.

- **V JSX** použij `<Vizeon />` z `components/brand/BrandName.tsx`. Velikost se dědí z okolního
  `font-size`. V nadpisech v Cormorantu přidej `font="cormorant"` (default je Inter), jinak verzálky
  značky nesedí na verzálky okolního textu.
- **Ve stringu z dat nebo props** obal render místo do `brandText(text)` (stejný soubor). Data
  zůstávají stringy, aby šla dál do metadat a JSON-LD.
- **VIZEON** = `VizeonLogo` (Cormorant light, verzálky, prostrk 0,2 em, krémová `#f0ece6`).
- **Neskloňuj.** Místo „pod VIZEONEM“ nebo „od VIZEONU“ piš „pod značkou VIZEON“ a podobně.
  Logo nemá koncovky.
- **ALTENO na webu není.** Sesterská značka z webu zmizela 12/2026 (logo, lockup, odkazy na
  alteno.cz, reference). Řešení na míru i automatizaci dělá a prodává VIZEON. Nepřidávat zpět.
- **Výjimky** (tam, kde styl technicky nejde, zůstává prostý text): `<title>` a metadata, OG `alt`,
  JSON-LD, `aria-label`, `alt` obrázků, e-maily (`lib/email.ts`, `app/api/*`),
  zprávy chat widgetu (n8n), komentáře v kódu a **URL adresy**: jakákoli viditelná adresa webu
  nebo e-mailu (`vizeon.cz`, `https://…`, `vizeon.cz/gdpr`, `info@vizeon.cz`) zůstává obyčejný
  text, nikdy logo. `brandText()` je přeskakuje sám (výskyt následovaný `.tld`). Admin (světlé
  pozadí) používá jen písmo loga, ne barvu.

# Nabídka: Řešení na míru

Lišta: Weby · E-shopy · **Řešení na míru** (`/reseni-na-miru`, bez rozbalovacího menu) · ZakazIQ ·
Projekty · O nás · Kontakt (`lib/nav.ts`). Řešení na míru prodává postup, ne technologie: přijdeme
do firmy, zdarma analyzujeme, kde ztrácí čas, a postavíme CRM, interní aplikaci, dashboard,
rezervační systém nebo automatizaci (n8n, Python). Cena až v nabídce po analýze, žádné „od“.
Každá ze 6 služeb má podstránku `/reseni-na-miru/<slug>` (CRM, aplikace, dashboardy, rezervace,
automatizace, propojení): jedna šablona `app/reseni-na-miru/[slug]/page.tsx`, texty a FAQ v
`lib/data/solution-pages.ts`, živé ukázky v hero v `components/services/custom/visuals/`. Dlaždice na
rozcestníku (`SolutionGrid`) berou název a text z těchže dat.
`/automatizace` přesměrovává na `/reseni-na-miru`, `/sluzby/systemy-na-miru` na rezervační systém
a `/automatizace/automatizace-procesu` na `/reseni-na-miru/automatizace-procesu` (301, ať si dvě URL
nekonkurují). Ostatní podstránky `/automatizace/<slug>` a `/sluzby/ai-chatbot` zůstávají jen pro
vyhledávače (mimo lištu, patičku i `/sluzby`). Zájem ve
formuláři má dál id `automatizace` (kompatibilita se ZakazIQ a `?zajem=automatizace`), popisek
„Řešení na míru“.

# Poptávky → ZakazIQ

Kontaktní formulář (`components/Contact.tsx`) posílá přes `/api/contact` poptávku do **adminu** ZakazIQ
(`lib/zakaziq.ts` → `POST https://www.zakaziq.cz/api/public/vizeon-leads`, repo ZakazIQ R-136), ne do
Workspace. Admin ji uloží jako nepotvrzenou zakázku do Poptávek z webů a pošle upozornění do zvonku;
e-mail zákazníkovi ani majiteli neposílá. Když ZakazIQ poptávku nepřevezme, jde záložní e-mail přes
Resend (s kódem chyby, ať jde zapsat ručně). Odesílatel je `RESEND_CONTACT_FROM` (v produkci
`VIZEON Kontakt <info@vizeon.cz>`, doména ověřená v Resendu); bez ní `onboarding@resend.dev`, který
doručí jen na e-mail majitele účtu Resend. Příjemce je `CONTACT_EMAIL`.

- **Env:** `ZAKAZIQ_LEAD_SECRET` = stejná hodnota jako `VIZEON_LEAD_WEBHOOK_SECRET` v ZakazIQ, posílá se
  v hlavičce `x-vizeon-lead-signature`, jen na serveru. Adresa musí být s **www**: apex přesměrovává
  a `fetch` hlavičku s klíčem zahodí. Mimo produkci (`VERCEL_ENV` ≠ `production`) se nic neposílá.
- **Zájem a zdroj:** pilulky v `lib/lead.ts` (`INTERESTS`), předvýběr podle stránky, kde návštěvník klikl
  na `CTAButton` (`interestFromPath`), nebo z `?zajem=eshop` v adrese (odkazy z reklam). UTM, gclid, fbclid
  a vstupní stránku drží `LeadSourceCapture` v sessionStorage. Zájem, stránka a zdroj jdou na začátek zprávy.
- **Tři kroky** (`components/LeadForm.tsx`): co (dlaždice) → kdy (`TIMELINES`), u prověrky adresa webu
  (jde do ZakazIQ jako `companyUrl`) → kontakt. Známý zájem krok 1 přeskočí. Rozpracovaný formulář drží
  sessionStorage `vizeon_lead_draft`, po odeslání se maže.
- **Konverze:** GA4 `form_start` a `form_step` (kde lidé odpadají), po odeslání `generate_lead`
  (`lead_interest`, `lead_page`).
- **Test:** lokálně s klíčem v `.env.local` odešli formulář, v ZakazIQ › Napojený web se objeví zkušební poptávka.
- **Ochrana proti robotům:** (1) `middleware.ts` v produkci pustí jen POST s `Origin: https://vizeon.cz`
  (skript bez Origin dostane 403), limit 10 za 10 min na IP; (2) skrytá past `website`; (3) `lib/spam.ts`:
  odkaz ve jméně, HTML odkaz nebo odeslání do 0,8 s od načtení = robot, falešný úspěch; podezřelé (víc odkazů,
  angličtina, cizí písmo, fráze z nabídek, rychlé nebo bez času vyplnění) jde **jen e-mailem „Možná spam"**,
  ne do adminu, ať skutečná poptávka nepropadne; (4) Cloudflare Turnstile (`components/Turnstile.tsx`,
  `lib/turnstile.ts`), zapne se s `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`. Token, který
  Cloudflare odmítne, = 422; **chybějící token** (skript se nenačetl kvůli blokátoru nebo síti, nestihl se
  vydat) jde jen e-mailem „Možná spam", ne do adminu, a formulář na skript nečeká. CSP povoluje
  `challenges.cloudflare.com` ve `script-src` a `frame-src`. `components/FirstClientModal.tsx` se nikde
  nevykresluje (Testimonials nikdo neimportuje) a ochranu nemá.

# taste-skill (`design-taste-frontend`)

Projektově nainstalovaný v `.claude/skills/design-taste-frontend/` ([Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill),
MIT, viz `.claude/LICENSE-taste-skill`). Na webu VIZEON ho používej na kompozici, rytmus sekcí,
anti-slop pravidla a kontrolu screenshotů, **ne** na výběr identity: `draw.mjs` nelosuj nové palety
ani písma. Identita VIZEON (Archivo + Chivo Mono, logo v Cormorantu, krémová `#f0ece6`, tmavé pozadí, pravidlo značek výše)
je pevně daná. Fotky ze skillu (picsum, archivy) na produkční web jen se souhlasem.

# Bez eyebrow

Nad nadpisy sekcí a stránek nejsou drobné verzálkové popisky („ŘEŠENÍ NA MÍRU“, „POSTUP“
zlatě v monu nad H1/H2). Majitel je 12/2026 z webu odstranil jako typický znak webů od AI a
nepřidávají se zpět. Pravidla, výjimky (štítky v kartách) a postup: skill `bez-eyebrow`
(`.claude/skills/bez-eyebrow/`). Kontrola: `node .claude/skills/bez-eyebrow/scripts/najdi.mjs`.

# n8n-MCP — instrukce pro tento projekt

Tento projekt má nakonfigurovaný [n8n-mcp](https://github.com/czlonkowski/n8n-mcp) server (viz `.mcp.json`) —
dává Claude Code přístup k dokumentaci n8n nodů, validaci workflow a (volitelně) přímé správě
n8n instance přes API.

## Kontext projektu

- Lokální n8n instance běží na `http://localhost:5678` (viz `.env.local` → `NEXT_PUBLIC_N8N_WEBHOOK_URL`).
- Produkční chat widget (`components/N8nChatWidget.tsx`) volá n8n Chat Trigger webhook — to je
  oddělené od n8n-mcp a nepotřebuje API klíč.
- n8n-mcp bez `N8N_API_KEY` funguje jen v režimu dokumentace/validace (bezpečné, žádné credentials).
  Pro plnou správu workflow (create/update/execute) je potřeba nastavit `N8N_API_KEY` — vygeneruj ho
  v n8n UI (Settings → API), pak v terminálu `export N8N_API_KEY=...` před spuštěním `claude`
  (klíč se necommituje, `.mcp.json` ho čte přes `${N8N_API_KEY}`).

## Bezpečnost

**Nikdy needituj produkční workflow napřímo přes AI.** Vždy nejdřív workflow zkopíruj, testuj ve vývoji,
a před nasazením do produkce validuj.

## n8n-skills (expertní skill pack)

Projekt má k `n8n-mcp` doinstalovaný [n8n-skills](https://github.com/czlonkowski/n8n-skills) —
14 specializovaných skillů + router skill (`using-n8n-mcp-skills`), nainstalované projektově v
`.claude/skills/` (ne globálně v `~/.claude/skills/`, takže jedou i pro ostatní přispěvatele bez
dalšího setupu). Nahrazují dřívější ruční poznámky o krocích/validaci níže v tomto souboru — ty
byly vázané na starší verzi n8n-mcp API (např. samostatné `validate_workflow_connections` /
`validate_workflow_expressions` tooly už neexistují, nahradil je unifikovaný `validate_workflow`).

**Vždy nejdřív zavolej `using-n8n-mcp-skills`** (Skill tool) před jakoukoli prací na n8n workflow —
i drobnou. Ten routuje na konkrétní skill podle úkolu:

| Skill | Kdy |
|---|---|
| `n8n-mcp-tools-expert` | Volání MCP toolů (search/get_node, validate, workflow management, credentials, audit) |
| `n8n-workflow-patterns` | Návrh architektury (webhook, HTTP API, DB, AI, scheduled) |
| `n8n-expression-syntax` | `{{ }}` výrazy, `$json`/`$node`, časté chyby |
| `n8n-node-configuration` | Konfigurace konkrétního nodu, `displayOptions`, `patchNodeField` |
| `n8n-validation-expert` | Interpretace chyb/warningů z validace, false positives, `n8n_autofix_workflow` |
| `n8n-code-javascript` / `n8n-code-python` | Code node (JS je default, Python jen na explicitní žádost) |
| `n8n-code-tool` | Kód pro AI-agent-callable Custom Code Tool — jiný runtime než Code node |
| `n8n-error-handling` | Error output větve, retry, Error Trigger, 4xx/5xx response shapes |
| `n8n-binary-and-data` | `$binary` vs `$json`, soubory/obrázky, CDN pro chat |
| `n8n-subworkflows` | Extrakce sdílené logiky do sub-workflow |
| `n8n-agents` | AI Agent nody (model/memory/tools/outputParser, `$fromAI`) |
| `n8n-multi-instance` | Práce s víc n8n instancemi na jednom účtu |
| `n8n-self-hosting` | Nasazení self-hosted n8n na VM (Docker Compose + Caddy) — mimo tento projekt, jen když se řeší hosting samotného n8n |

Tři nepodmíněná pravidla z routeru (`using-n8n-mcp-skills`), platí vždy:
1. Skill se volá **před** samotnou akcí (psaní výrazu, konfigurace nodu, návrh workflow), ne jen před MCP toolem.
2. **Validuj i verifikuj** — `validate_workflow` před aktivací, a `n8n_get_workflow` po každém create/update
   ke kontrole `connections` (validace projde i u tiše odpojených wires).
3. **Credentials nikdy v textových polích** — vždy přes n8n credential systém, i u HTTP Request nodu.

Enforcement hooks (SessionStart router injection, PreToolUse per-node reminders, PostToolUse routing
po `validate_workflow`) jsou zkopírované do `.claude/hooks/` a zapojené v `.claude/settings.json`
(cesty přes `$CLAUDE_PROJECT_DIR`, funguje nezávisle na tom, kam je repo naklonovaný). Skripty čtou
JSON ze stdin a při jakékoli chybě tiše selžou (exit 0) — nikdy neblokují tool call, jen injectují
`additionalContext`.

Atribuce: `.claude/NOTICES-n8n-skills`, `.claude/NOTICES-APACHE-2.0.txt`, `.claude/LICENSE-n8n-skills`
(MIT, autor Romuald Członkowski; část hooks adaptována z `n8n-io/skills`, Apache-2.0).

# Blog: články, plán a automat

Články jsou v `content/blog/<slug>.mdx` (frontmatter + Markdown), načítá je `lib/blog.ts`. Sitemapa,
RSS (`/blog/rss.xml`), `/llms.txt`, `/llms-full.txt` a Markdown verze pro AI (`/blog/<slug>.md`) se
skládají samy. VIZEON se v článcích píše prostě verzálkami, logo z něj udělá `lib/remark-brand.ts`.
ALTENO články nezmiňují (hlídá `npm run blog:check`).

- **Autopilot:** `blog-research.yml` (každou neděli 15:00 Praha, pojistka v pondělí ráno) pustí agenty z `.claude/agents/`: `seo-trend-scout`
  (co se hledá a roste: DataForSEO MCP, bez něj našeptávač Googlu), `seo-competitor-analyst` (první
  desítka a konkurence od A do Z, briefy) a `blog-strategist` (témata na 14 dní do fronty
  `content/blog/_fronta.json` jako `schvaleno`). Analýzy ukládají do **soukromého** repa
  `sobotkakrystof5-png/vizeon-seo-workspace` (repo webu je veřejné), v Actions je naklonované do `./workspace`.
- **Psaní:** `blog-write.yml` (každé ráno, téma s termínem do 4 dnů): skill `blog-clanek` podle briefu, pak
  agent `blog-editor` (fakta, styl, verdikt do `workspace/reviews/`). `VRÁCENO` = autor jednou přepracuje
  a redaktor čte znovu. `SCHVÁLENO` + proměnná `BLOG_AUTOMERGE=true` = PR se sloučí sám, jinak PR zůstane
  otevřený a článek nevyjde. Majitel do blogu nezasahuje, vše běží samo. Ruční plán: skill `blog-plan`. Fakta jen z `_fakta.md` a dat webu.
- **Vydání:** ne/st/pá 14:00 Praha. Článek s budoucím `publishAt` je v produkci skrytý (náhled PR ho
  ukazuje). Blog, sitemapa, RSS, llms a `.md` mají `revalidate = 300`, takže se článek ukáže sám do pár
  minut po termínu, bez nasazení (GitHub cron umí zpozdit o hodiny). `blog-publish.yml` je pojistka: po
  termínu spustí Vercel deploy hook (obnoví oborové stránky) a nasazení spustí `indexnow.yml`.
- **Kontrola:** `npm run blog:check` (hook po každé úpravě článku v Claude Code + CI na PR).
- **Secrets v GitHubu:** `CLAUDE_CODE_OAUTH_TOKEN` (nebo `ANTHROPIC_API_KEY`), `VERCEL_DEPLOY_HOOK_URL`,
  `WORKSPACE_SSH_KEY` (deploy klíč k zápisu do workspace), volitelně `DATAFORSEO_LOGIN` + `DATAFORSEO_PASSWORD`.
  Proměnná `BLOG_AUTOMERGE=true`. Actions smí vytvářet PR (Settings → Actions → General).
- **AI roboti:** `app/robots.ts` vyjmenovává vyhledávací, uživatelské i tréninkové roboty jednotlivých
  firem (Google, Microsoft, Seznam, OpenAI, Anthropic, Perplexity, Apple, Meta, Amazon, Mistral,
  DuckDuckGo, Common Crawl). Robot s vlastní skupinou ignoruje `*`, zákazy drž v obou skupinách stejné.
