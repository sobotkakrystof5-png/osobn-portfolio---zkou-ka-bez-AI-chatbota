// Smyšlený web „z jedné věty“: schválně všechno, co AI udělá, když nic neví
// o byznysu. Obecný nadpis, zapomenuté lorem ipsum, míchaná angličtina,
// vymyšlená čísla, rozbitý obrázek, fialový přechod a emoji. Rozměry v cqw,
// takže se škáluje s kontejnerem jako screenshot.
export function SlopSite() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[linear-gradient(135deg,#5b21b6_0%,#9333ea_45%,#db2777_100%)] text-white [container-type:inline-size] [font-family:system-ui,sans-serif]"
    >
      <span className="absolute -left-[10%] top-[30%] h-[60%] w-[45%] rounded-full bg-[#60a5fa]/40 blur-3xl" />
      <span className="absolute -right-[5%] -top-[20%] h-[60%] w-[40%] rounded-full bg-[#f472b6]/50 blur-3xl" />

      <div className="relative flex items-center justify-between px-[4cqw] py-[2.4cqw] text-[1.7cqw]">
        <span className="font-bold">✨ SvatbaPro</span>
        <span className="flex gap-[3cqw] text-white/80">
          <span>Home</span>
          <span>Služby</span>
          <span>O nás</span>
          <span>Contact</span>
        </span>
      </div>

      <div className="relative mt-[2cqw] flex flex-col items-center px-[8cqw] text-center">
        <span className="rounded-full border border-white/30 bg-white/10 px-[2cqw] py-[0.6cqw] text-[1.4cqw]">🚀 #1 svatební řešení v ČR</span>
        <p className="mt-[2cqw] bg-gradient-to-r from-white to-[#fbcfe8] bg-clip-text text-[5.6cqw] font-extrabold leading-[1.05] text-transparent">
          Vytvořte nezapomenutelné zážitky
        </p>
        <p className="mt-[1.6cqw] max-w-[66cqw] text-[1.7cqw] text-white/80">
          Lorem ipsum dolor sit amet. Komplexní řešení na míru pro všechny vaše potřeby.
        </p>
        <span className="mt-[2.2cqw] flex gap-[1.6cqw] text-[1.6cqw] font-semibold">
          <span className="rounded-full bg-white px-[3cqw] py-[1.1cqw] text-[#7c3aed]">Get started ✨</span>
          <span className="rounded-full border border-white/40 px-[3cqw] py-[1.1cqw]">Zjistit více</span>
        </span>
        <span className="mt-[2.4cqw] flex gap-[3cqw] text-[1.45cqw] text-white/85">
          <span>⭐ 500+ spokojených klientů</span>
          <span>🕐 Podpora 24/7</span>
          <span>✅ 100% kvalita</span>
        </span>
      </div>

      <div className="absolute inset-x-[4cqw] bottom-[3cqw] grid grid-cols-4 gap-[1.6cqw]">
        {[
          ["⚡", "Kvalita"],
          ["💎", "Profesionalita"],
          ["🤝", "Spolehlivost"],
        ].map(([icon, label]) => (
          <div key={label} className="rounded-[1.4cqw] border border-white/20 bg-white/10 p-[1.6cqw] backdrop-blur">
            <p className="text-[1.6cqw] font-bold">
              {icon} {label}
            </p>
            <span className="mt-[1cqw] block h-[0.6cqw] w-[90%] rounded bg-white/25" />
            <span className="mt-[0.7cqw] block h-[0.6cqw] w-[65%] rounded bg-white/25" />
          </div>
        ))}
        <div className="flex flex-col items-center justify-center rounded-[1.4cqw] border border-dashed border-white/40 bg-white/5 p-[1.2cqw] text-center text-white/70">
          <span className="text-[2.6cqw] leading-none grayscale">🖼️</span>
          <span className="mt-[0.6cqw] text-[1.15cqw]">svatba_final_v2.png</span>
        </div>
      </div>
    </div>
  );
}
