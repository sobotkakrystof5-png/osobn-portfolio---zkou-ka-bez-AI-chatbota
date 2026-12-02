import { ArrowDown, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Tlačítka v úvodu služeb: pilulka s textem a vpravo kruh se šipkou.
// Hlavní (zlaté) vede na formulář přes CTAButton, vedlejší (tmavé) na
// ukázky nebo kotvu dál na stránce. Třídy se dávají na CTAButton / Link / <a>,
// obsah vykreslí <PillInner>.
const base =
  "group inline-flex w-full items-center justify-between gap-5 rounded-full py-2 pl-7 pr-2 font-body font-semibold text-[15px] leading-none transition-colors duration-300 sm:w-auto";

export const pill = {
  primary: cn(base, "bg-[#c9a84c] text-[#080808] hover:bg-[#d4b968]"),
  secondary: cn(base, "border border-white/[0.12] bg-white/[0.03] text-[#f0ece6] hover:border-white/25 hover:bg-white/[0.06]"),
};

export function PillInner({
  children,
  variant = "primary",
  down = false,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  down?: boolean;
}) {
  const Icon = down ? ArrowDown : ArrowUpRight;
  return (
    <>
      <span className="py-3">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-full text-[#080808]",
          variant === "primary" ? "bg-black/[0.12]" : "bg-[#c9a84c]",
        )}
      >
        <Icon
          size={18}
          strokeWidth={2}
          className={cn(
            "transition-transform duration-300",
            down ? "group-hover:translate-y-0.5" : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
          )}
        />
      </span>
    </>
  );
}
