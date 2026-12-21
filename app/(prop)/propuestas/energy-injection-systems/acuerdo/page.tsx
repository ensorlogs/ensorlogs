import type { Metadata } from "next";
import { EISAgreement } from "@/components/propuestas/EISAgreement";

export const metadata: Metadata = {
  title: "Acuerdo de trabajo — Energy Injection Systems",
  robots: { index: false, follow: false },
};

export default function EISAgreementPage() {
  return <EISAgreement />;
}
