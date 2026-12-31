import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/types";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import ReferralHub from "@/components/referrals/ReferralHub";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Share My Web & Apps Link" : "Enlace de Referido — Web & Apps",
    description: isEn
      ? "Create a personal referral link for Ensor's web & app development service and share it easily on WhatsApp."
      : "Crea tu enlace personal de referido para el servicio de desarrollo web y apps de Ensor y compártelo por WhatsApp.",
    openGraph: {
      title: isEn
        ? "Web & Apps Referral Link — Ensor.Logs"
        : "Enlace de Referido — Ensor.Logs",
      description: isEn
        ? "Share Ensor's web & app development service with a discount on the technical call."
        : "Comparte el servicio de desarrollo web y apps de Ensor con descuento en la llamada técnica.",
      images: ["/og-cover.jpg"],
    },
  };
}

export default async function ReferidosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pt-20 pb-16">
      <Breadcrumbs
        items={[
          { label: locale === "en" ? "referral" : "referidos" },
        ]}
      />
      <div className="mt-6">
        <ReferralHub locale={locale as Locale} />
      </div>
    </div>
  );
}
