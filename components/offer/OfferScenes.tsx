"use client";

import { useEffect, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import {
  Check,
  CreditCard,
  Mail,
  Monitor,
  PackageCheck,
  ReceiptText,
  Search,
  ShoppingBag,
  Smartphone,
  Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Interaktivní 3D scény sekce Nabídka na homepage (components/OfferDashboard.tsx).
// Každá scéna je z vrstev v různé hloubce (translateZ) a dá se ovládat:
// web přepne na mobil a odešle poptávku, e-shop vloží zboží do košíku
// a objednávka projde až k dopravci. Řešení na míru je v AccountingScene.tsx.
// Hloubka platí jen od md (proměnná --u), na mobilu jsou scény ploché,
// aby se vrstvy nerozjížděly mimo úzkou obrazovku. Vše je ukázka, žádná
// čísla ani jména skutečných klientů.

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Plocha se 3D perspektivou: od md je natočená a za myší se naklání.
export function Stage({ reduced, children }: { reduced: boolean; children: ReactNode }) {
  const tiltX = useSpring(0, { stiffness: 120, damping: 20 });
  const tiltY = useSpring(0, { stiffness: 120, damping: 20 });

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  }
  function onPointerLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative h-[460px] [perspective:1600px] [perspective-origin:50%_40%] [--u:0px] sm:h-[480px] md:[--u:1px] lg:h-[540px]"
    >
      <div className="absolute inset-0 [transform-style:preserve-3d] md:[transform:rotateY(-14deg)_rotateX(7deg)]">
        <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }} className="absolute inset-0">
          {children}
        </motion.div>
      </div>
    </div>
  );
}

// Vrstva v hloubce z (px od md, na mobilu 0).
export function Layer({ z, className, style, children }: { z: number; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div className={cn("absolute", className)} style={{ transform: `translateZ(calc(var(--u) * ${z}))`, ...style }}>
      {children}
    </div>
  );
}

// Zadní deska scény: zlatý obrys posunutý do hloubky.
export function BackPlate() {
  return <Layer z={-70} className="inset-x-[6%] inset-y-[8%] border border-[#c9a84c]/20 bg-[#0c0a07]" />;
}

function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string; icon?: typeof Monitor }[];
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex border border-white/[0.12] bg-[#0b0b0b] p-1">
      {options.map((option) => {
        const on = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-300",
              on ? "bg-[#c9a84c] text-[#080808]" : "text-text-muted hover:text-[#f0ece6]"
            )}
          >
            {option.icon && <option.icon size={13} strokeWidth={1.75} aria-hidden="true" />}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ Web */

export function WebScene({ reduced }: { reduced: boolean }) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [sent, setSent] = useState(false);
  const mobile = device === "mobile";

  useEffect(() => {
    if (!sent) return;
    const timer = window.setTimeout(() => setSent(false), 4000);
    return () => window.clearTimeout(timer);
  }, [sent]);

  return (
    <>
      <BackPlate />

      {/* Okno prohlížeče, na mobilu se zúží na telefon. Obsah se při tom
          přelévá jako skutečný responzivní web. */}
      <Layer z={0} className="inset-0 flex items-center justify-center px-1 sm:px-6">
        <motion.div
          initial={false}
          animate={{ width: mobile ? 220 : 580, height: mobile ? 392 : 340, borderRadius: mobile ? 28 : 2 }}
          transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}
          style={{ maxWidth: "100%" }}
          className="relative flex flex-col overflow-hidden border border-white/[0.12] bg-[#0e0e0e]"
        >
          <div className="flex shrink-0 items-center gap-3 border-b border-white/[0.06] px-4 py-2.5">
            {mobile ? (
              <span aria-hidden="true" className="mx-auto h-1.5 w-14 rounded-full bg-white/[0.12]" />
            ) : (
              <>
                <span aria-hidden="true" className="flex gap-1.5">
                  {[0, 1, 2].map((dot) => (
                    <span key={dot} className="h-2 w-2 rounded-full bg-white/[0.12]" />
                  ))}
                </span>
                <span className="flex-1 truncate bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-text-muted">vasefirma.cz</span>
              </>
            )}
          </div>

          <div className="flex items-center justify-between px-5 pt-4">
            <span className="font-display text-[13px] text-[#f0ece6]">Truhlárna Dub</span>
            <span aria-hidden="true" className={cn("gap-3", mobile ? "hidden" : "hidden sm:flex")}>
              {["Kuchyně", "Realizace", "Kontakt"].map((item) => (
                <span key={item} className="font-body text-[10px] text-text-muted">
                  {item}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className={cn("flex-col gap-1", mobile ? "flex" : "flex sm:hidden")}>
              <span className="h-px w-4 bg-text-muted" />
              <span className="h-px w-4 bg-text-muted" />
            </span>
          </div>

          <div className="px-5 pt-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#c9a84c]">Brno a okolí</p>
            <p className={cn("mt-2 font-display font-light leading-[1.1] text-[#f0ece6]", mobile ? "text-[20px]" : "text-[20px] sm:text-[26px]")}>
              Kuchyně na míru z masivu
            </p>
            <button
              type="button"
              onClick={() => setSent(true)}
              className={cn(
                "mt-4 inline-flex items-center gap-2 px-4 py-2 font-body text-[11px] font-medium transition-colors duration-300",
                sent ? "bg-[#1a1710] text-[#c9a84c]" : "bg-[#c9a84c] text-[#080808] hover:bg-[#d4b968]"
              )}
            >
              {sent ? (
                <>
                  <Check size={12} strokeWidth={2.25} aria-hidden="true" /> Odesláno
                </>
              ) : (
                "Nezávazná poptávka"
              )}
            </button>
          </div>

          <div aria-hidden="true" className={cn("mt-5 grid flex-1 gap-2 px-5 pb-5", mobile ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3")}>
            {["#3a2c1f", "#2b241b", "#45341f"].map((tone, index) => (
              <span
                key={tone}
                className={cn("min-h-[60px]", index === 2 && !mobile && "hidden sm:block", mobile && index > 0 && "hidden")}
                style={{ background: `linear-gradient(160deg, ${tone}, #141210)` }}
              />
            ))}
          </div>
        </motion.div>
      </Layer>

      {/* Přepínač zařízení vpředu. */}
      <Layer z={80} className="left-0 top-[2%] sm:left-[3%]">
        <Segmented
          label="Zobrazit web na"
          value={device}
          onChange={setDevice}
          options={[
            { value: "desktop", label: "Počítač", icon: Monitor },
            { value: "mobile", label: "Mobil", icon: Smartphone },
          ]}
        />
      </Layer>

      {/* Výsledek ve vyhledávání: web má přivádět lidi, ne jen vypadat. */}
      <Layer z={50} className="bottom-[2%] left-0 w-[230px] sm:left-[2%] sm:w-[250px]">
        <div aria-hidden="true" className="border border-white/[0.1] bg-[#0b0b0b] p-4">
          <div className="flex items-center gap-2 border-b border-white/[0.06] pb-3">
            <Search size={12} strokeWidth={1.75} className="text-text-muted" />
            <span className="truncate font-body text-[11px] text-text-secondary">kuchyně na míru brno</span>
          </div>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[#c9a84c]">1. výsledek</p>
          <p className="mt-1 font-mono text-[10px] text-text-muted">vasefirma.cz › kuchyne</p>
          <p className="mt-1 font-body text-[12px] leading-snug text-[#f0ece6]">Kuchyně na míru z masivu | Truhlárna Dub</p>
        </div>
      </Layer>

      {/* Poptávka dorazí: vyskočí po kliknutí na tlačítko v ukázce. */}
      <Layer z={110} className="right-0 top-[16%] sm:right-[2%]">
        <AnimatePresence>
          {sent && (
            <motion.div
              role="status"
              initial={reduced ? false : { opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex items-center gap-3 border border-[#c9a84c]/40 bg-[#100e09] px-4 py-3"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#c9a84c]">
                <Mail size={13} strokeWidth={2} className="text-[#080808]" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-body text-[12px] text-[#f0ece6]">Nová poptávka z webu</span>
                <span className="block font-mono text-[10px] text-text-muted">Kuchyň na míru · přímo do mobilu</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </Layer>
    </>
  );
}

/* --------------------------------------------------------------- E-shop */

const SCENTS = [
  { name: "Les", jar: "#33402f" },
  { name: "Levandule", jar: "#423b52" },
  { name: "Vanilka", jar: "#5a4a30" },
];

const ORDER_STEPS = [
  { icon: CreditCard, label: "Zaplaceno kartou" },
  { icon: ReceiptText, label: "Faktura odeslána" },
  { icon: PackageCheck, label: "Zabaleno ve skladu" },
  { icon: Truck, label: "Na cestě · Zásilkovna" },
];

export function EshopScene({ reduced }: { reduced: boolean }) {
  const [scent, setScent] = useState(0);
  const [cart, setCart] = useState(0);
  const [stock, setStock] = useState(24);
  // Ukázková objednávka je na začátku celá hotová, ať karta není prázdná.
  const [order, setOrder] = useState({ id: 1042, step: ORDER_STEPS.length - 1 });

  useEffect(() => {
    if (order.step >= ORDER_STEPS.length - 1) return;
    const timer = window.setTimeout(() => setOrder((o) => ({ ...o, step: o.step + 1 })), reduced ? 0 : 950);
    return () => window.clearTimeout(timer);
  }, [order, reduced]);

  function addToCart() {
    if (stock === 0) return;
    setCart((count) => count + 1);
    setStock((count) => count - 1);
    setOrder((o) => ({ id: o.id + 1, step: 0 }));
  }

  const jar = SCENTS[scent].jar;

  return (
    <>
      <BackPlate />

      <Layer z={0} className="inset-0 flex items-center justify-center px-1 sm:px-8">
        <div className="w-full max-w-[540px] border border-white/[0.12] bg-[#0e0e0e]">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
            <span className="font-mono text-[10px] text-text-muted">vaseshop.cz</span>
            <span className="relative flex items-center gap-2 font-body text-[11px] text-text-secondary">
              <ShoppingBag size={15} strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">V košíku:</span>
              <motion.span
                key={cart}
                initial={reduced || cart === 0 ? false : { scale: 1.6 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.35, ease: EASE }}
                className={cn(
                  "flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-mono text-[10px] tabular-nums",
                  cart ? "bg-[#c9a84c] text-[#080808]" : "bg-white/[0.08] text-text-muted"
                )}
              >
                {cart}
              </motion.span>
            </span>
          </div>

          <div className="grid grid-cols-[110px_1fr] gap-5 p-5 sm:grid-cols-[170px_1fr] sm:gap-6 sm:p-6">
            {/* Produkt: sklenice se svíčkou, barva podle vybrané vůně. */}
            <div aria-hidden="true" className="flex h-[150px] items-end justify-center bg-[#131210] pb-5 sm:h-[200px]">
              <div className="relative flex flex-col items-center">
                <span className="h-3 w-px bg-[#c9a84c]" />
                <motion.span
                  animate={{ backgroundColor: jar }}
                  transition={{ duration: reduced ? 0 : 0.5 }}
                  className="relative block h-[80px] w-[64px] rounded-t-[6px] sm:h-[110px] sm:w-[84px]"
                >
                  <span className="absolute inset-x-0 top-0 h-3 rounded-t-[6px] bg-[#e9e2d3]/90" />
                  <span className="absolute inset-x-2 top-1/2 h-6 -translate-y-1/2 bg-[#f0ece6]/85" />
                </motion.span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted">Svíčky</p>
              <p className="mt-1 font-display text-[18px] font-light leading-tight text-[#f0ece6] sm:text-[22px]">Sójová svíčka</p>
              <p className="mt-1 font-body text-[15px] tabular-nums text-[#f0ece6]">460 Kč</p>

              <div role="group" aria-label="Vůně" className="mt-3 flex flex-wrap gap-1.5">
                {SCENTS.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={index === scent}
                    onClick={() => setScent(index)}
                    className={cn(
                      "flex items-center gap-1.5 border px-2 py-1 font-body text-[10px] transition-colors duration-300",
                      index === scent ? "border-[#c9a84c] text-[#f0ece6]" : "border-white/[0.1] text-text-muted hover:text-[#f0ece6]"
                    )}
                  >
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: item.jar }} />
                    {item.name}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={addToCart}
                disabled={stock === 0}
                className="mt-4 bg-[#c9a84c] px-4 py-2.5 font-body text-[12px] font-medium text-[#080808] transition-colors duration-300 hover:bg-[#d4b968] disabled:bg-white/[0.08] disabled:text-text-muted"
              >
                {stock === 0 ? "Vyprodáno" : "Do košíku"}
              </button>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-text-muted">
                Skladem {stock} ks · odesíláme do 24 h
              </p>
            </div>
          </div>
        </div>
      </Layer>

      {/* Objednávka si sama projde platbou, fakturou, skladem a dopravou. */}
      <Layer z={90} className="bottom-[1%] right-0 w-[218px] sm:right-[1%] sm:w-[236px]">
        <div role="status" className="border border-[#c9a84c]/35 bg-[#100e09] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">Objednávka</span>
            <span className="font-mono text-[11px] tabular-nums text-[#f0ece6]">#{order.id}</span>
          </div>
          <ol className="mt-3 space-y-2">
            {ORDER_STEPS.map((step, index) => {
              const done = index <= order.step;
              return (
                <li key={step.label} className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center transition-colors duration-300",
                      done ? "bg-[#c9a84c] text-[#080808]" : "border border-white/[0.12] text-text-muted"
                    )}
                  >
                    {done ? <Check size={11} strokeWidth={2.5} aria-hidden="true" /> : <step.icon size={10} strokeWidth={1.75} aria-hidden="true" />}
                  </span>
                  <span className={cn("font-body text-[11px] transition-colors duration-300", done ? "text-[#f0ece6]" : "text-text-muted")}>
                    {step.label}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </Layer>

      {/* Sklad se odečítá sám. */}
      <Layer z={55} className="left-0 top-[1%] sm:left-[2%]">
        <div aria-hidden="true" className="border border-white/[0.1] bg-[#0b0b0b] px-4 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted">Sklad · {SCENTS[scent].name}</p>
          <p className="mt-1 font-display text-[22px] font-light leading-none tabular-nums text-[#f0ece6]">{stock} ks</p>
        </div>
      </Layer>
    </>
  );
}
