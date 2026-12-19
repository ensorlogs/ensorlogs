import type { Metadata } from "next";
import EnergyInjectionDeck from "@/components/propuestas/EnergyInjectionDeck";

export const metadata: Metadata = {
  title: "Propuesta — Energy Injection Systems, LLC",
  description:
    "Replatforming y presencia digital B2B para Energy Injection Systems, LLC — Brookshire, TX. Preparado por EnsorLogs.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EnergyInjectionDeck />;
}
