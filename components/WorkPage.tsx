import { BsArrowRight } from "@/src/ri/icons/bs-arrow-right";
import { PortfolioArrowUpRight } from "@/src/ri/icons/custom/portfolio-arrow-up-right";
import Link from "next/link";
import { InternalCarousel, WorkFilter } from "@/components/PortfolioShell";
import { Shell } from "@/components/PortfolioPages";
import { content, localized, pathFor, type Dictionary, type Locale } from "@/lib/content";

const arrow = <PortfolioArrowUpRight className="portfolio-ui-arrow" />;

function lines(value: string) { return value.split("<br>").map((line, index) => <span key={`${index}-${line}`}>{index > 0 && <br />}{line}</span>); }
function valueFor(value: unknown, locale: Locale) { return typeof value === "object" && value ? (value as Dictionary)[locale] : value; }

export function WorkPage({ locale }: { locale: Locale }) {
  const portfolio = localized("portfolio", locale);
  const labels = locale === "en" ? { challenge: "CHALLENGE", role: "ROLE", approach: "APPROACH", impact: "IMPACT", lesson: "LESSON" } : undefined;
  return <Shell locale={locale} page="work"><div className="portfolio-work"><WorkFilter />
    <section className="work-heading"><div className="work-heading-inner"><div className="work-heading-copy"><p className="portfolio-kicker">01 · {portfolio.work.kicker} · {portfolio.work.chapter} 01</p><h1>{(portfolio.work.title_lines ?? [portfolio.work.title]).map((line: string, index: number) => <span key={line}>{index > 0 && <br />}{line}</span>)}</h1><p className="portfolio-script">{portfolio.work.emphasis}</p><div className="portfolio-rule" /><p>{portfolio.work.description}</p></div><div className="work-heading-artifact"><div className="work-heading-frame" data-interactive-hero><img src="/assets/img/work-engineering-desk.png" alt={portfolio.work.hero_alt} /><span className="work-hero-glare" data-hero-glare /></div><p><span>{portfolio.work.hero_legend}</span><i>{portfolio.work.established}</i></p></div></div></section>
    <section className="work-list">{portfolio.projects.map((project: Dictionary, index: number) => {
      const detail = content.work_details[project.title] as Dictionary | undefined;
      const translated = locale === "en" ? detail : detail?.translations?.[locale];
      const copy = translated ?? detail ?? {};
      const caseLabels = copy.labels ?? labels ?? {};
      const heading = valueFor(detail?.heading, locale) ?? project.title;
      const period = valueFor(detail?.period, locale);
      const role = copy.role ?? detail?.role ?? project.type;
      const chapter = portfolio.work_journey_chapters[index];
      const metrics = copy.metrics ?? detail?.metrics;
      return <article key={project.title} data-project-tags={project.tags.join(",")}>
        <header className="work-case-meta"><span className="work-case-index">{String(index + 1).padStart(2, "0")}</span><p className="work-case-identity"><strong>{project.title}</strong><br />{period && <>{period} · </>}{role}</p><p>{project.outcome}</p></header>
        <header className="work-case-title"><h2>{lines(String(heading))}</h2></header>
        <div className="work-case-copy work-case-intro"><p className="work-case-summary">{project.description}</p><dl>{copy.challenge && <div><dt>{caseLabels.challenge}</dt><dd>{copy.challenge}</dd></div>}{role && <div><dt>{caseLabels.role}</dt><dd>{role}</dd></div>}</dl></div>
        <div className="work-case-copy work-case-detail"><dl>{copy.approach && <div><dt>{caseLabels.approach}</dt><dd><ul>{copy.approach.map((item: string) => <li key={item}><BsArrowRight aria-hidden="true" focusable="false" className="portfolio-list-arrow" />{item}</li>)}</ul></dd></div>}<div><dt>{caseLabels.impact}</dt><dd>{copy.impact ?? project.outcome}</dd></div>{copy.lesson && <div className="work-case-lesson"><dt>{caseLabels.lesson}</dt><dd>{copy.lesson}</dd></div>}</dl></div>
        <aside className="work-case-aside"><div className="work-case-media">{project.internal ? <InternalCarousel label={portfolio.work.internal_carousel} previous={portfolio.work.previous_image} next={portfolio.work.next_image} /> : <a href={project.link} className="screenshot-placeholder">{project.link_label}{arrow}</a>}</div><p className="section-eyebrow">{portfolio.work.stack}</p><ul className="project-tags">{project.tags.map((tag: string) => <li key={tag}>{portfolio.tag_labels[tag] ?? tag}</li>)}</ul>{metrics && <div className="work-case-metrics">{metrics.map((metric: Dictionary) => <p key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></p>)}</div>}<Link className="text-link work-case-chapter-link" href={`${pathFor(locale, "journey")}#journey-${chapter}`}><span>{portfolio.work.read_chapter}</span>{arrow}</Link></aside>
      </article>;
    })}</section>
    <section className="work-close" aria-labelledby="work-close-title"><p className="section-eyebrow">{portfolio.work_close.eyebrow}</p><h2 id="work-close-title">{portfolio.work_close.title} <em>{portfolio.work_close.emphasis}</em></h2><div className="work-close-actions"><Link className="button button-solid" href={pathFor(locale, "journey")}>{portfolio.work_close.primary}{arrow}</Link><a className="button" href="https://www.linkedin.com/in/jeferson-amorim/" target="_blank" rel="noopener noreferrer">{portfolio.work_close.secondary}{arrow}</a></div></section>
  </div></Shell>;
}
