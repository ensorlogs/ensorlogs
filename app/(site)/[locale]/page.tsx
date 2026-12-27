import { setRequestLocale } from "next-intl/server";
import { getLogs, getProjects } from "@/lib/data";
import type { Locale } from "@/lib/types";
import HeroSection from "@/components/hero/HeroSection";

export const revalidate = 60;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [logs, projects] = await Promise.all([
    getLogs(locale as Locale),
    getProjects(),
  ]);

  return (
    <HeroSection projects={projects} logs={logs} locale={locale as Locale} />
  );
}
