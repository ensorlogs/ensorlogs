import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getProjects } from "@/lib/data";
import {
  formatCodeDisplayName,
  getPublicPartnerByCode,
  slugifyReferralCode,
} from "@/lib/referrals";
import type { Locale } from "@/lib/types";
import ReferralLandingClient from "@/components/referrals/ReferralLandingClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}): Promise<Metadata> {
  const { locale, code } = await params;
  const normalized = slugifyReferralCode(code);
  const partner = await getPublicPartnerByCode(normalized);
  const displayName = partner?.name ?? formatCodeDisplayName(normalized);
  const isEn = locale === "en";

  return {
    title: isEn
      ? `Web & Apps — Recommended by ${displayName}`
      : `Web & Apps — Recomendado por ${displayName}`,
    description: isEn
      ? `${displayName} recommended Ensor for custom websites & web apps. Get a referral discount on your technical analysis & quote call.`
      : `${displayName} te recomendó a Ensor para desarrollo web y apps a medida. Obtén un descuento en la llamada técnica de análisis y presupuesto.`,
    openGraph: {
      title: isEn
        ? `Web & Apps — Recommended by ${displayName}`
        : `Web & Apps — Recomendado por ${displayName}`,
      description: isEn
        ? "Custom websites & web apps designed, built and launched directly with Ensor."
        : "Webs y apps a medida diseñadas, programadas y lanzadas directo con Ensor.",
      images: ["/og-cover.jpg"],
    },
  };
}

export default async function ReferralPartnerPage({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}) {
  const { locale, code } = await params;
  setRequestLocale(locale);

  const normalized = slugifyReferralCode(code);
  const [partner, projects] = await Promise.all([
    getPublicPartnerByCode(normalized),
    getProjects(),
  ]);

  const displayName = partner?.name ?? formatCodeDisplayName(normalized);

  // Full-bleed bands (no max-w wrapper so hero, dark portfolio & CTA span edge-to-edge)
  return (
    <ReferralLandingClient
      partnerCode={partner?.code ?? normalized}
      partnerName={displayName}
      projects={projects}
      locale={locale as Locale}
    />
  );
}
