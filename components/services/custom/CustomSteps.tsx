"use client";

import { FileCheck, GraduationCap, Hammer, Search } from "lucide-react";
import { LaunchTimeline, type TimelineStep } from "@/components/services/eshop/LaunchTimeline";

// Průběh řešení na míru: nejdřív analýza firmy, pak teprve návrh. Stejná osa
// jako u e-shopů. Ikony jsou komponenty, proto kroky žijí v klientském souboru.
const STEPS: TimelineStep[] = [
  { icon: Search, title: "Analýza u vás", text: "Přijedeme nebo se spojíme online a projdeme, kde firma ztrácí čas. Zdarma." },
  { icon: FileCheck, title: "Návrh a pevná cena", text: "Víte, co postavíme, co se propojí a kolik to stojí." },
  { icon: Hammer, title: "Stavba a napojení", text: "Řešení postavíme a napojíme na programy, které používáte." },
  { icon: GraduationCap, title: "Zaškolení a podpora", text: "Naučíme lidi s ním pracovat a ladíme ho podle provozu." },
];

export function CustomSteps() {
  return <LaunchTimeline steps={STEPS} />;
}
