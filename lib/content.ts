import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { z } from "zod";

export const locales = ["en", "pt-br", "es"] as const;
export type Locale = (typeof locales)[number];
export type Dictionary = Record<string, any>;

const contentSchema = z.object({
  site: z.object({ title: z.string(), url: z.string(), linkedin_username: z.string(), google_analytics: z.string() }),
  pages: z.record(z.record(z.any())),
  portfolio: z.record(z.any()),
  timeline: z.record(z.any()),
  engineering: z.record(z.any()),
  work_details: z.record(z.any()),
});

function fail(message: string): never { throw new Error(`Content validation failed: ${message}`); }

export function validateContent(content: Dictionary) {
  contentSchema.parse(content);
  const { portfolio, timeline, engineering, pages, work_details } = content;
  for (const page of ["home", "work", "journey", "engineering"]) {
    for (const locale of locales) if (!pages[page]?.[locale]?.copy) fail(`pages.${page}.${locale}.copy is required`);
  }
  for (const section of [portfolio, timeline, engineering]) {
    for (const locale of locales) if (!section[locale]) fail(`missing ${locale} section`);
  }
  const projects = locales.map((locale) => portfolio[locale].projects ?? []);
  if (new Set(projects.map((items: any[]) => items.length)).size !== 1) fail("projects must have matching locale counts");
  const tags = new Set([...(portfolio.tags ?? []).map((tag: Dictionary) => tag.slug), "performance", "fast-paced delivery", "quality", "leadership", "accessibility", "infrastructure", "tailwind", "whatsapp-api", "dynamodb", "sqs", "react-native", "python", "fastapi", "postgresql", "redis", "flutter", "ssr", "gcp", "nestjs", "docker", "terraform", "cloudflare", "angularjs", "azure", "sql-server", "ibm-watson", "php", "dotnet", "yii", "tux", "apache", "varnish", "nginx", "jenkins", "mysql", "windows-server", "active-directory", "linux", "dns", "solaris", "tcp-ip"]);
  projects.flat().forEach((project: Dictionary) => (project.tags ?? []).forEach((tag: string) => {
    if (!tags.has(tag)) fail(`unknown project tag ${tag}`);
  }));
  ["capabilities", "principles", "proof"].forEach((key) => locales.forEach((locale) => {
    const items = portfolio[locale]?.[key]?.items ?? engineering[locale]?.[key]?.items ?? [];
    items.forEach((item: Dictionary) => { if (item.tag && !projects.find((all: Dictionary[]) => all.some((project) => project.tags?.includes(item.tag)))) fail(`unmapped capability tag ${item.tag}`); });
  }));
  Object.entries(work_details).forEach(([id, detail]: [string, any]) => {
    if (!detail.translations) return;
    for (const locale of locales) {
      const translation = locale === "en" ? detail : detail.translations[locale];
      if (!translation) fail(`work_details.${id}.${locale} is required`);
      for (const key of ["role", "challenge", "approach", "impact", "lesson", "metrics"]) if (!(key in translation)) fail(`work_details.${id}.${locale}.${key} is required`);
      if (locale !== "en" && !("labels" in translation)) fail(`work_details.${id}.${locale}.labels is required`);
    }
  });
  return content;
}

const file = path.join(process.cwd(), "content", "portfolio.yml");
export const content = validateContent(yaml.load(fs.readFileSync(file, "utf8")) as Dictionary);

export function isLocale(value: string): value is Locale { return (locales as readonly string[]).includes(value); }
export function localPage(page: string, locale: Locale) { return content.pages[page][locale]; }
export function localized(section: "portfolio" | "timeline" | "engineering", locale: Locale) { return content[section][locale]; }
export function pathFor(locale: Locale, page = "") {
  const suffix = page ? `/${page}` : "";
  return `/${locale}${suffix}/`.replace("//", "/");
}
export function engineeringPath(locale: Locale) { return locale === "en" ? "/engineering/" : pathFor(locale, "engineering"); }
