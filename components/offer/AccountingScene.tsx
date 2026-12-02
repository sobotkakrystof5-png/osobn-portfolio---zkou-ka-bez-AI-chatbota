"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  FileCheck2,
  Inbox,
  LayoutGrid,
  Percent,
  Search,
  Sun,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BackPlate, EASE, Layer } from "@/components/offer/OfferScenes";
import { cn } from "@/lib/utils";

// Řešení na míru na homepage (sekce Nabídka): ukázka interní aplikace
// pro účetní kancelář ve stejném vzhledu jako náš produkt ZakazIQ
// (světlá plocha, tmavě modrá karta „Nejdřív tohle“, zlaté tlačítko).
// Sekce v menu se dají proklikat, tlačítka něco udělají. Klienti i čísla
// jsou vymyšlené, termíny odpovídají českým lhůtám k prosinci 2026
// (25. 12. je svátek, DPH se proto podává do 28. 12.).

type ViewId = "dnes" | "klienti" | "doklady" | "dph" | "priznani" | "zaverky" | "mzdy" | "terminy";

const NAV: { id: ViewId; label: string; icon: LucideIcon; badge?: number }[] = [
  { id: "dnes", label: "Dnes", icon: Sun },
  { id: "klienti", label: "Klienti", icon: Users },
  { id: "doklady", label: "Doklady", icon: Inbox, badge: 7 },
  { id: "dph", label: "DPH a hlášení", icon: Percent },
  { id: "priznani", label: "Daňová přiznání", icon: FileCheck2 },
  { id: "zaverky", label: "Závěrky", icon: BookOpen },
  { id: "mzdy", label: "Mzdy", icon: Wallet },
  { id: "terminy", label: "Termíny", icon: CalendarDays },
];

const TITLES: Record<ViewId, string> = {
  dnes: "Dnes",
  klienti: "Klienti",
  doklady: "Doklady za listopad",
  dph: "DPH za listopad",
  priznani: "Daňová přiznání 2026",
  zaverky: "Závěrky a výroční zprávy",
  mzdy: "Mzdy za listopad",
  terminy: "Termíny v prosinci",
};

type Tone = "ok" | "warn" | "info" | "late";
const TONES: Record<Tone, string> = {
  ok: "bg-[#e6f5ec] text-[#1e7247]",
  warn: "bg-[#fdf0d9] text-[#93560a]",
  info: "bg-[#e8edfb] text-[#2b55c4]",
  late: "bg-[#fde7e7] text-[#b42318]",
};

function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={cn("inline-flex shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-medium sm:text-[10px]", TONES[tone])}>{children}</span>;
}

function Card({ title, icon: Icon, className, children }: { title: string; icon?: LucideIcon; className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-[10px] border border-[#e3e7f0] bg-white p-3 sm:p-3.5", className)}>
      <p className="mb-2 flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#55618a] sm:text-[9px]">
        {Icon && <Icon size={11} strokeWidth={1.75} className="text-[#2b55c4]" aria-hidden="true" />}
        {title}
      </p>
      {children}
    </div>
  );
}

function Row({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex items-center justify-between gap-3 border-t border-[#eef0f5] py-[7px] first:border-t-0", className)}>{children}</div>;
}

function Bar({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("block h-1.5 overflow-hidden rounded-full bg-[#e9ecf4]", className)}>
      <span className="block h-full rounded-full bg-[#22345e]" style={{ width: `${value}%` }} />
    </span>
  );
}

function SmallButton({ done, onClick, label, doneLabel }: { done: boolean; onClick: () => void; label: string; doneLabel: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={done}
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[9.5px] font-medium transition-colors duration-300 sm:text-[10px]",
        done ? "bg-[#e6f5ec] text-[#1e7247]" : "bg-[#22345e] text-white hover:bg-[#2c4175]"
      )}
    >
      {done && <Check size={10} strokeWidth={2.5} aria-hidden="true" />}
      {done ? doneLabel : label}
    </button>
  );
}

/* ---------------------------------------------------------------- Pohledy */

function TodayView({ go }: { go: (id: ViewId) => void }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="space-y-2.5 sm:space-y-3">
      <div className="rounded-[12px] bg-[#22345e] p-3.5 text-white sm:p-4">
        <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/70 sm:text-[9px]">Nejdřív tohle</p>
        <p className="mt-1.5 font-display text-[14px] font-semibold leading-snug sm:text-[16px]">Pekárna U Mlýna nedodala doklady za listopad</p>
        <p className="mt-1 text-[10.5px] leading-snug text-white/75 sm:text-[11.5px]">DPH a kontrolní hlášení se podávají do 28. 12. Bez dokladů je nezpracujete.</p>
        <button
          type="button"
          onClick={() => setSent(true)}
          disabled={sent}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10.5px] font-semibold transition-colors duration-300 sm:text-[11px]",
            sent ? "bg-white/10 text-white" : "bg-[#f0b75c] text-[#22345e] hover:bg-[#f4c477]"
          )}
        >
          {sent ? (
            <>
              <Check size={12} strokeWidth={2.5} aria-hidden="true" /> Připomínka odeslaná
            </>
          ) : (
            <>
              Poslat připomínku <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-[1.35fr_1fr] sm:gap-3">
        <Card title="Nejbližší termíny" icon={CalendarDays}>
          {[
            ["Zálohy na daň z příjmů", "6 klientů", "15. 12."],
            ["DPH a kontrolní hlášení", "14 klientů", "28. 12."],
            ["Sbírka listin za 2025", "2 firmy", "31. 12."],
          ].map(([what, who, when]) => (
            <Row key={what}>
              <span className="min-w-0">
                <span className="block truncate text-[11px] font-medium sm:text-[11.5px]">{what}</span>
                <span className="block text-[9.5px] text-[#5d6889] sm:text-[10px]">{who}</span>
              </span>
              <span className="shrink-0 font-mono text-[10px] text-[#55618a]">{when}</span>
            </Row>
          ))}
        </Card>
        <Card title="Listopad" icon={Inbox} className="hidden sm:block">
          <p className="font-mono text-[20px] leading-none text-[#1b2748]">31 / 38</p>
          <p className="mt-1 text-[10px] text-[#5d6889]">klientů poslalo doklady</p>
          <div className="mt-3 space-y-2">
            {[
              ["Doklady", 82],
              ["Mzdy", 100],
              ["DPH", 64],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center gap-2">
                <span className="w-[46px] text-[10px] text-[#5d6889]">{label}</span>
                <Bar value={value as number} className="flex-1" />
              </div>
            ))}
          </div>
          <button type="button" onClick={() => go("doklady")} className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-medium text-[#2b55c4]">
            Otevřít doklady <ArrowRight size={11} strokeWidth={2} aria-hidden="true" />
          </button>
        </Card>
      </div>
    </div>
  );
}

const CLIENTS: { name: string; type: string; services: string; status: string; tone: Tone }[] = [
  { name: "Pekárna U Mlýna s.r.o.", type: "s.r.o.", services: "Účetnictví · Mzdy · DPH", status: "Chybí doklady", tone: "warn" },
  { name: "Stavby Horák s.r.o.", type: "s.r.o.", services: "Účetnictví · Mzdy · DPH", status: "V pořádku", tone: "ok" },
  { name: "Ing. Petra Malá", type: "OSVČ", services: "Daňová evidence · DPH", status: "V pořádku", tone: "ok" },
  { name: "Autoservis Dvořák", type: "OSVČ", services: "Daňová evidence · Mzdy", status: "Čeká na podpis", tone: "info" },
  { name: "Zahradnictví Kvítek s.r.o.", type: "s.r.o.", services: "Účetnictví · DPH", status: "Neuhrazená faktura", tone: "late" },
  { name: "MUDr. Tomáš Beneš", type: "OSVČ", services: "Daňová evidence", status: "V pořádku", tone: "ok" },
];

function ClientsView() {
  return (
    <Card title="38 klientů · 3 potřebují pozornost" icon={Users}>
      {CLIENTS.map((client) => (
        <Row key={client.name}>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[11px] font-medium sm:text-[11.5px]">{client.name}</span>
            <span className="block text-[9.5px] text-[#5d6889] sm:text-[10px]">{client.type}</span>
          </span>
          <span className="hidden flex-1 truncate text-[10px] text-[#5d6889] md:block">{client.services}</span>
          <Pill tone={client.tone}>{client.status}</Pill>
        </Row>
      ))}
    </Card>
  );
}

const MISSING = [
  { name: "Pekárna U Mlýna s.r.o.", note: "Za listopad nic" },
  { name: "Zahradnictví Kvítek s.r.o.", note: "Chybí výpis z banky" },
  { name: "Elektro Svoboda", note: "Chybí 4 přijaté faktury" },
];

function DocumentsView() {
  const [reminded, setReminded] = useState<string[]>([]);
  return (
    <div className="space-y-2.5 sm:space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {[
          ["46", "přišlo dnes"],
          ["41", "přečteno samo"],
          ["5", "ke kontrole"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-[10px] border border-[#e3e7f0] bg-white px-2.5 py-2">
            <p className="font-mono text-[17px] leading-none sm:text-[19px]">{value}</p>
            <p className="mt-1 text-[9.5px] text-[#5d6889] sm:text-[10px]">{label}</p>
          </div>
        ))}
      </div>
      <Card title="Poslalo 31 z 38 klientů" icon={Inbox}>
        <Bar value={82} className="mb-2" />
        {MISSING.map((item) => (
          <Row key={item.name}>
            <span className="min-w-0">
              <span className="block truncate text-[11px] font-medium sm:text-[11.5px]">{item.name}</span>
              <span className="block text-[9.5px] text-[#5d6889] sm:text-[10px]">{item.note}</span>
            </span>
            <SmallButton
              done={reminded.includes(item.name)}
              onClick={() => setReminded((list) => [...list, item.name])}
              label="Připomenout"
              doneLabel="Odesláno"
            />
          </Row>
        ))}
      </Card>
    </div>
  );
}

const VAT = [
  { name: "Stavby Horák s.r.o.", state: "filed" },
  { name: "Ing. Petra Malá", state: "ready" },
  { name: "Kavárna Na Nábřeží s.r.o.", state: "ready" },
  { name: "Elektro Svoboda", state: "waiting" },
  { name: "Pekárna U Mlýna s.r.o.", state: "waiting" },
] as const;

function VatView() {
  const [filed, setFiled] = useState(false);
  const ready = VAT.filter((row) => row.state === "ready").length;
  return (
    <Card title="Přiznání, kontrolní a souhrnné hlášení · do 28. 12." icon={Percent}>
      {VAT.map((row) => {
        const state = filed && row.state === "ready" ? "filed" : row.state;
        return (
          <Row key={row.name}>
            <span className="min-w-0 flex-1 truncate text-[11px] font-medium sm:text-[11.5px]">{row.name}</span>
            {state === "filed" && <Pill tone="ok">Podáno</Pill>}
            {state === "ready" && <Pill tone="info">Připraveno</Pill>}
            {state === "waiting" && <Pill tone="warn">Čeká na doklady</Pill>}
          </Row>
        );
      })}
      <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#eef0f5] pt-2.5">
        <span className="text-[10px] text-[#5d6889]">9 ze 14 klientů hotovo</span>
        <SmallButton done={filed} onClick={() => setFiled(true)} label={`Podat připravené (${ready})`} doneLabel="Podáno datovou schránkou" />
      </div>
    </Card>
  );
}

function ReturnsView() {
  return (
    <div className="space-y-2.5 sm:space-y-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ["26", "klientů celkem"],
          ["18", "plná moc podepsaná"],
          ["9", "poslali podklady"],
          ["0", "podáno"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-[10px] border border-[#e3e7f0] bg-white px-2.5 py-2">
            <p className="font-mono text-[17px] leading-none sm:text-[19px]">{value}</p>
            <p className="mt-1 text-[9.5px] leading-tight text-[#5d6889] sm:text-[10px]">{label}</p>
          </div>
        ))}
      </div>
      <Card title="Termíny" icon={CalendarDays}>
        <Row>
          <span className="text-[11px] font-medium sm:text-[11.5px]">Bez daňového poradce</span>
          <span className="font-mono text-[10px] text-[#55618a]">1. 4. 2027</span>
        </Row>
        <Row>
          <span className="text-[11px] font-medium sm:text-[11.5px]">S plnou mocí k poradci</span>
          <span className="font-mono text-[10px] text-[#55618a]">1. 7. 2027</span>
        </Row>
        <Row>
          <span className="min-w-0">
            <span className="block text-[11px] font-medium sm:text-[11.5px]">Přehledy pro ČSSZ a pojišťovnu</span>
            <span className="block text-[9.5px] text-[#5d6889] sm:text-[10px]">11 OSVČ, předvyplní se z přiznání</span>
          </span>
          <Pill tone="info">Automaticky</Pill>
        </Row>
      </Card>
    </div>
  );
}

const CLOSINGS = [
  { name: "Stavby Horák s.r.o.", report: true, done: true },
  { name: "Pekárna U Mlýna s.r.o.", report: false, done: true },
  { name: "Zahradnictví Kvítek s.r.o.", report: false, done: false },
  { name: "Kavárna Na Nábřeží s.r.o.", report: true, done: false },
];

function ClosingsView() {
  const [published, setPublished] = useState<string[]>([]);
  return (
    <div className="space-y-2.5 sm:space-y-3">
      <div className="rounded-[10px] border border-[#f3d9a8] bg-[#fdf6e7] px-3 py-2.5 text-[10.5px] leading-snug text-[#7a4a08] sm:text-[11px]">
        Závěrky za rok 2025 musí být ve Sbírce listin do 31. 12. 2026.
      </div>
      <Card title="Za rok 2025" icon={BookOpen}>
        {CLOSINGS.map((firm) => {
          const done = firm.done || published.includes(firm.name);
          return (
            <Row key={firm.name}>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-medium sm:text-[11.5px]">{firm.name}</span>
                <span className="block text-[9.5px] text-[#5d6889] sm:text-[10px]">
                  Závěrka ✓{firm.report ? " · Výroční zpráva ✓" : ""} · Přiznání ✓
                </span>
              </span>
              {firm.done ? (
                <Pill tone="ok">Ve Sbírce listin</Pill>
              ) : (
                <SmallButton
                  done={done}
                  onClick={() => setPublished((list) => [...list, firm.name])}
                  label="Zveřejnit"
                  doneLabel="Odesláno"
                />
              )}
            </Row>
          );
        })}
      </Card>
      <p className="text-[10px] text-[#5d6889]">Uzávěrka 2026 začíná inventurou k 31. 12., 9 firem.</p>
    </div>
  );
}

const PAYROLL = [
  { name: "Stavby Horák s.r.o.", people: 42, ok: true },
  { name: "Pekárna U Mlýna s.r.o.", people: 18, ok: true },
  { name: "Autoservis Dvořák", people: 6, ok: false },
  { name: "Kavárna Na Nábřeží s.r.o.", people: 11, ok: true },
];

function PayrollView() {
  return (
    <div className="space-y-2.5 sm:space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {[
          ["12", "firem"],
          ["148", "zaměstnanců"],
          ["142", "pásek odesláno"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-[10px] border border-[#e3e7f0] bg-white px-2.5 py-2">
            <p className="font-mono text-[17px] leading-none sm:text-[19px]">{value}</p>
            <p className="mt-1 text-[9.5px] text-[#5d6889] sm:text-[10px]">{label}</p>
          </div>
        ))}
      </div>
      <Card title="Výplaty za listopad" icon={Wallet}>
        {PAYROLL.map((firm) => (
          <Row key={firm.name}>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11px] font-medium sm:text-[11.5px]">{firm.name}</span>
              <span className="block text-[9.5px] text-[#5d6889] sm:text-[10px]">{firm.people} zaměstnanců</span>
            </span>
            {firm.ok ? <Pill tone="ok">Pásky odeslané</Pill> : <Pill tone="info">Ke schválení</Pill>}
          </Row>
        ))}
      </Card>
      <p className="text-[10px] text-[#5d6889]">Roční zúčtování za 2026: žádosti zaměstnanců do 15. 2. 2027.</p>
    </div>
  );
}

const DEADLINES = [
  { date: "15. 12.", what: "Zálohy na daň z příjmů", who: "6 klientů", left: 13 },
  { date: "28. 12.", what: "DPH, kontrolní a souhrnné hlášení", who: "14 klientů", left: 26 },
  { date: "31. 12.", what: "Sbírka listin za 2025", who: "2 firmy", left: 29 },
  { date: "31. 12.", what: "Inventura", who: "9 firem", left: 29 },
];

function DeadlinesView() {
  return (
    <Card title="Prosinec 2026" icon={CalendarDays}>
      {DEADLINES.map((item) => (
        <Row key={item.what}>
          <span className="w-[42px] shrink-0 font-mono text-[10.5px] text-[#1b2748]">{item.date}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[11px] font-medium sm:text-[11.5px]">{item.what}</span>
            <span className="block text-[9.5px] text-[#5d6889] sm:text-[10px]">{item.who}</span>
          </span>
          <Pill tone={item.left < 15 ? "warn" : "info"}>za {item.left} dní</Pill>
        </Row>
      ))}
    </Card>
  );
}

/* ------------------------------------------------------------------ Scéna */

export function AccountingScene({ reduced }: { reduced: boolean }) {
  const [view, setView] = useState<ViewId>("dnes");
  const [toast, setToast] = useState(reduced);

  // Po chvíli „přijdou“ doklady od klienta, ať je vidět, že systém pracuje sám.
  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => setToast(true), 1800);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  const views: Record<ViewId, ReactNode> = {
    dnes: <TodayView go={setView} />,
    klienti: <ClientsView />,
    doklady: <DocumentsView />,
    dph: <VatView />,
    priznani: <ReturnsView />,
    zaverky: <ClosingsView />,
    mzdy: <PayrollView />,
    terminy: <DeadlinesView />,
  };

  return (
    <>
      <BackPlate />

      <Layer z={0} className="inset-x-0 inset-y-[2%] sm:inset-x-[2%]">
        <div className="flex h-full overflow-hidden rounded-[14px] border border-white/10 bg-[#f3f5fa] font-body text-[#1b2748] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)]">
          {/* Menu vlevo (od sm). */}
          <aside className="hidden w-[140px] shrink-0 flex-col border-r border-[#e3e7f0] bg-white sm:flex lg:w-[152px]">
            <div className="flex items-center justify-between px-3 pb-2 pt-3.5">
              <span className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#22345e] text-white">
                  <LayoutGrid size={12} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="text-[12px] font-semibold">Kancelář</span>
              </span>
              <span className="relative text-[#55618a]">
                <Bell size={13} strokeWidth={1.75} aria-hidden="true" />
                <span className="absolute -right-1.5 -top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#b42318] text-[7px] font-semibold text-white">
                  7
                </span>
              </span>
            </div>
            <div className="mx-2.5 mb-2 flex items-center gap-1.5 rounded-lg border border-[#e3e7f0] px-2 py-1.5 text-[10px] text-[#8a93ad]">
              <Search size={11} strokeWidth={1.75} aria-hidden="true" /> Hledat
              <span className="ml-auto rounded border border-[#e3e7f0] px-1 font-mono text-[8px]">⌘K</span>
            </div>
            <nav aria-label="Sekce ukázkové aplikace" className="flex-1 px-1.5">
              {NAV.map((item, index) => {
                const on = item.id === view;
                return (
                  <div key={item.id}>
                    {(index === 0 || index === 1) && (
                      <p className="px-2 pb-1 pt-2 font-mono text-[7.5px] uppercase tracking-[0.16em] text-[#8a93ad]">
                        {index === 0 ? "Přehled" : "Práce"}
                      </p>
                    )}
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setView(item.id)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-md px-2 py-[5px] text-left text-[11px] transition-colors duration-200",
                        on ? "bg-[#eef1f8] font-medium text-[#22345e]" : "text-[#3a4668] hover:bg-[#f5f7fb]"
                      )}
                    >
                      <item.icon size={12} strokeWidth={1.75} className={on ? "text-[#2b55c4]" : "text-[#7a84a3]"} aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto rounded-full bg-[#fdf0d9] px-1.5 font-mono text-[8px] text-[#93560a]">{item.badge}</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </nav>
            <div className="flex items-center gap-2 border-t border-[#e3e7f0] px-3 py-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#22345e] text-[7.5px] font-semibold text-white">JN</span>
              <span className="text-[10px] text-[#55618a]">Jana N.</span>
            </div>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col">
            {/* Mobil: sekce jako vodorovné záložky. */}
            <div
              role="group"
              aria-label="Sekce ukázkové aplikace"
              className="flex gap-1 overflow-x-auto border-b border-[#e3e7f0] bg-white px-2 py-2 [scrollbar-width:none] sm:hidden"
            >
              {NAV.map((item) => {
                const on = item.id === view;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setView(item.id)}
                    className={cn(
                      "shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-[10.5px]",
                      on ? "bg-[#22345e] font-medium text-white" : "bg-[#f3f5fa] text-[#3a4668]"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="min-h-0 flex-1 overflow-hidden px-3 pb-3 pt-3 sm:px-4 sm:pt-4 lg:px-5">
              <div className="mb-3 flex items-end justify-between gap-3 border-b border-[#e3e7f0] pb-2.5">
                <p className="font-display text-[17px] font-semibold leading-none tracking-[-0.01em] sm:text-[20px]">{TITLES[view]}</p>
                <p className="shrink-0 font-mono text-[9.5px] text-[#55618a] sm:text-[10px]">2. 12. 2026</p>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={view}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  {views[view]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Layer>

      {/* Upozornění „vystupuje“ nad aplikaci (jen od md, na mobilu by zakrylo obsah). */}
      <Layer z={70} className="-left-[3%] bottom-[7%] hidden md:block">
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="flex w-[230px] items-start gap-2.5 rounded-[12px] border border-[#e3e7f0] bg-white p-3 font-body text-[#1b2748] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#e6f5ec] text-[#1e7247]">
                <Inbox size={13} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[11px] font-semibold">Stavby Horák poslali doklady</span>
                <span className="block text-[10px] leading-snug text-[#5d6889]">12 dokladů, 11 přečteno a zaúčtováno samo</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </Layer>
    </>
  );
}
