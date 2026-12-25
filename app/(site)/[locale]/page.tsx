import { setRequestLocale } from "next-intl/server";
import { getLogs, getProjects } from "@/lib/data";
import type { Locale } from "@/lib/types";
import HeroSection from "@/components/hero/HeroSection";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import PortfolioShowcase from "@/components/home/PortfolioShowcase";
import ExperienceShowcase from "@/components/home/ExperienceShowcase";
import HomeLogRail from "@/components/logs/HomeLogRail";
import HomeContactSection from "@/components/home/HomeContactSection";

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
    <>
      <HeroSection />
      <div className="border-t-4 border-[#18181b]">
        <ServicesShowcase />
        <PortfolioShowcase projects={projects} locale={locale as Locale} />
        <ExperienceShowcase locale={locale as Locale} />
        <HomeLogRail logs={logs} />
        <HomeContactSection />
      </div>
    </>
  );
}
