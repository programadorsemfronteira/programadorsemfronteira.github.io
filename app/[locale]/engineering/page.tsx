import { EngineeringPage } from "@/components/PortfolioPages";
import { isLocale, locales } from "@/lib/content";
import { notFound } from "next/navigation";
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export default async function Page({ params }: { params: Promise<{ locale: string }> }) { const { locale } = await params; if (!isLocale(locale)) notFound(); return <EngineeringPage locale={locale} />; }
