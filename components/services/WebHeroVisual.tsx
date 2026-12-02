import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrowserChrome } from "@/components/hero-mockups/shared";
import { cn } from "@/lib/utils";

// Hero stránky Weby: skutečný web, který jsme postavili (Zámečnictví MB),
// v okně prohlížeče a vedle na telefonu. Celé vede na detail ukázky.
export function WebHeroVisual({ className }: { className?: string }) {
  return (
    <Link
      href="/ukazky-webu/zamecnictvi-mb"
      className={cn("group relative block pb-10 lg:pl-10", className)}
      aria-label="Ukázka webu Zámečnictví MB"
    >
      <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#0e0e0e] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <BrowserChrome domain="zamecnictvimb.cz" />
        <Image
          src="/portfolio/screens/zamecnictvi-mb-desktop.jpg"
          alt="Úvodní stránka webu Zámečnictví MB: přesná kovovýroba na míru od roku 1999"
          width={3024}
          height={1964}
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="block h-auto w-full"
        />
      </div>

      <div className="absolute bottom-0 left-0 hidden w-[26%] overflow-hidden rounded-[22px] border-[5px] border-[#1a1a1a] bg-[#1a1a1a] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] sm:block">
        <Image
          src="/portfolio/screens/zamecnictvi-mb-mobile-1.jpg"
          alt=""
          width={1206}
          height={2622}
          sizes="160px"
          className="block h-auto w-full rounded-[17px]"
        />
      </div>

      <p className="mt-4 flex items-center justify-end gap-1.5 font-body text-[13px] text-text-muted transition-colors duration-300 group-hover:text-[#f0ece6]">
        Zámečnictví MB · náš web
        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
      </p>
    </Link>
  );
}
