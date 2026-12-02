"use client";

import type { SolutionVisualKind } from "@/lib/data/solution-pages";
import { AppVisual } from "./AppVisual";
import { AutomationVisual } from "./AutomationVisual";
import { BookingVisual } from "./BookingVisual";
import { CrmVisual } from "./CrmVisual";
import { DashboardVisual } from "./DashboardVisual";
import { IntegrationVisual } from "./IntegrationVisual";

// Hero ukázka podstránky Řešení na míru podle `visual` v datech.
export function SolutionVisual({ kind, label }: { kind: SolutionVisualKind; label: string }) {
  switch (kind) {
    case "crm":
      return <CrmVisual label={label} />;
    case "app":
      return <AppVisual label={label} />;
    case "dashboard":
      return <DashboardVisual label={label} />;
    case "booking":
      return <BookingVisual label={label} />;
    case "automation":
      return <AutomationVisual label={label} />;
    case "integration":
      return <IntegrationVisual label={label} />;
    default: {
      const never: never = kind;
      return never;
    }
  }
}
