"use client";

import { BsLinkedin } from "@/src/ri/icons/bs-linkedin";
import { BsGithub } from "@/src/ri/icons/bs-github";
import { BsList } from "@/src/ri/icons/bs-list";
import { PortfolioArrowUpRight } from "@/src/ri/icons/custom/portfolio-arrow-up-right";
import { BsArrowLeft } from "@/src/ri/icons/bs-arrow-left";
import { BsArrowRight } from "@/src/ri/icons/bs-arrow-right";
import { NpmWordmark } from "@/src/ri/icons/custom/npm-wordmark";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Locale, Dictionary } from "@/lib/content";

const arrow = <PortfolioArrowUpRight className="portfolio-ui-arrow" />;
const linkedIn = "https://www.linkedin.com/in/jeferson-amorim/";
const footerLabel = (value: string, locale: Locale) => {
  const normalized = value.toLocaleLowerCase(locale);
  return normalized.slice(0, 1).toLocaleUpperCase(locale) + normalized.slice(1);
};


export function Header({ locale, copy, ui, page }: { locale: Locale; copy: Dictionary; ui: Dictionary; page: string }) {
  const [open, setOpen] = useState(false);
  const route = (name = "") => `/${locale}${name ? `/${name}` : ""}/`;
  const engineering = locale === "en" ? "/engineering/" : route("engineering");
  return <header className="portfolio-header"><div className="portfolio-header-inner">
    <Link className="portfolio-brand" href={route()} aria-label={ui.home_label}><b>JA</b><span>JEFERSON AMORIM</span></Link>
    <button className="portfolio-menu-toggle" type="button" aria-expanded={open} aria-controls="portfolio-primary-navigation" onClick={() => setOpen(!open)}><BsList aria-hidden="true" focusable="false" className="portfolio-menu-icon" /><span className="portfolio-menu-label">{ui.menu}</span></button>
    <nav className={`portfolio-nav ${open ? "is-open" : ""}`} id="portfolio-primary-navigation" aria-label={copy.primary_navigation}>
      <Link aria-current={page === "work" ? "page" : undefined} href={route("work")}>{copy.work}</Link><Link aria-current={page === "journey" ? "page" : undefined} href={route("journey")}>{copy.journey}</Link><Link aria-current={page === "engineering" ? "page" : undefined} href={engineering}>{copy.engineering}</Link>
    </nav>
    <a className="portfolio-linkedin" href={linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><span aria-hidden="true">IN</span></a>
    <nav className="portfolio-languages" aria-label={copy.language_navigation}><Link href={page === "engineering" ? "/engineering/" : `/en/${page === "home" ? "" : `${page}/`}`}>EN</Link><span>/</span><Link href={`/pt-br/${page === "home" ? "" : `${page}/`}`}>PT</Link><span>/</span><Link href={`/es/${page === "home" ? "" : `${page}/`}`}>ES</Link></nav>
    <a className="portfolio-connect" href={linkedIn} target="_blank" rel="noopener noreferrer">{copy.connect}{arrow}</a>
  </div></header>;
}

export function Footer({ locale, copy }: { locale: Locale; copy: Dictionary }) {
  const route = (name = "") => `/${locale}${name ? `/${name}` : ""}/`;
  const engineering = locale === "en" ? "/engineering/" : route("engineering");
  return <footer className="portfolio-footer" id="contact"><div className="portfolio-footer-inner"><section><p className="portfolio-footer-brand"><b>JA</b> Jeferson Amorim</p><p>{copy.footer_blurb}</p><p className="portfolio-meta">{copy.availability}</p></section><section><h2>{copy.explore}</h2><Link href={route("work")}>{footerLabel(copy.work, locale)}</Link><Link href={route("journey")}>{footerLabel(copy.journey, locale)}</Link><Link href={engineering}>{footerLabel(copy.engineering, locale)}</Link></section><section className="portfolio-footer-connect"><h2>{copy.connect}</h2><a href={linkedIn} target="_blank" rel="noopener noreferrer"><BsLinkedin aria-hidden="true" focusable="false" className="portfolio-social-icon" /><span>LinkedIn</span></a><a href="https://github.com/amorimjj" target="_blank" rel="noopener noreferrer"><BsGithub aria-hidden="true" focusable="false" className="portfolio-social-icon" /><span>GitHub</span></a><a href="https://www.npmjs.com/~amorimjj" target="_blank" rel="noopener noreferrer"><NpmWordmark aria-hidden="true" focusable="false" className="portfolio-social-icon" /><span>npm</span></a></section><div className="portfolio-footer-bottom">© 2026 Jeferson Amorim · {copy.built_with_intent} <span>{copy.footer_topics}</span></div></div></footer>;
}

export function MotionEffects() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const locale = window.location.pathname.split("/")[1];
    if (["en", "pt-br", "es"].includes(locale)) document.documentElement.lang = locale;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>(".portfolio-feature, .portfolio-journey, .portfolio-close, .work-heading, .tag-explorer, .work-list article"));
    const viewportTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal-on-view]:not(.timeline-artifact)"));
    revealTargets.forEach((target) => target.classList.add("scroll-reveal"));
    viewportTargets.forEach((target) => target.classList.add("scroll-reveal"));
    const entryObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      entryObserver.unobserve(entry.target);
    }), { threshold: .12, rootMargin: "0px 0px -10% 0px" });
    revealTargets.forEach((target) => entryObserver.observe(target));
    const viewportObserver = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting)), { threshold: .08, rootMargin: "0px 0px -8% 0px" });
    viewportTargets.forEach((target) => viewportObserver.observe(target));
    const timelineArtifacts = Array.from(document.querySelectorAll<HTMLElement>(".timeline-artifact[data-reveal-on-view]"));
    let timelineObserver: IntersectionObserver | undefined;
    if (!window.matchMedia("(max-width: 800px)").matches) {
      timelineObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const artifact = entry.target as HTMLElement;
        if (artifact.dataset.revealPlayed) return;
        artifact.dataset.revealPlayed = "true";
        artifact.classList.add("is-visible");
        artifact.animate([
          { opacity: 0, transform: "perspective(1200px) translate3d(0, 80px, -220px) rotateY(-12deg) rotateX(6deg)" },
          { opacity: .72, transform: "perspective(1200px) translate3d(0, 18px, -42px) rotateY(-4deg) rotateX(2deg)", offset: .62 },
          { opacity: 1, transform: "perspective(1200px) translate3d(0, 0, 0) rotateY(0) rotateX(0)" },
        ], { duration: 900, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" });
        timelineObserver?.unobserve(artifact);
      }), { threshold: .08, rootMargin: "0px 0px -8% 0px" });
    }
    timelineArtifacts.forEach((artifact) => timelineObserver?.observe(artifact));
    const heroEffects = window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ? Array.from(document.querySelectorAll<HTMLElement>("[data-interactive-hero]")).flatMap((artifact) => {
        const glare = artifact.querySelector<HTMLElement>("[data-hero-glare]");
        if (!glare) return [];
        let frame: number | undefined;
        let hovering = false;
        const current = { x: .5, y: .5, rotateX: 0, rotateY: 0, scale: 1 };
        const target = { ...current };
        const render = () => {
          current.x += (target.x - current.x) * .12;
          current.y += (target.y - current.y) * .12;
          current.rotateX += (target.rotateX - current.rotateX) * .12;
          current.rotateY += (target.rotateY - current.rotateY) * .12;
          current.scale += (target.scale - current.scale) * .12;
          artifact.style.transform = `perspective(1100px) rotateX(${current.rotateX.toFixed(2)}deg) rotateY(${current.rotateY.toFixed(2)}deg) scale(${current.scale.toFixed(3)})`;
          glare.style.background = `radial-gradient(420px circle at ${current.x * 100}% ${current.y * 100}%, color-mix(in oklab, #9a551c 24%, transparent), transparent 55%)`;
          const settling = Math.abs(target.rotateX - current.rotateX) > .01 || Math.abs(target.rotateY - current.rotateY) > .01 || Math.abs(target.scale - current.scale) > .001;
          frame = hovering || settling ? requestAnimationFrame(render) : undefined;
        };
        const startRendering = () => { if (!frame) frame = requestAnimationFrame(render); };
        const move = (event: MouseEvent) => {
          const bounds = artifact.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          hovering = true;
          target.x = x; target.y = y;
          target.rotateX = (.5 - y) * 10;
          target.rotateY = (x - .5) * 10;
          target.scale = 1.015;
          glare.style.opacity = "1";
          startRendering();
        };
        const reset = () => { hovering = false; target.rotateX = 0; target.rotateY = 0; target.scale = 1; glare.style.opacity = "0"; startRendering(); };
        artifact.addEventListener("mousemove", move);
        artifact.addEventListener("mouseleave", reset);
        return [{ artifact, frame: () => frame, move, reset }];
      })
      : [];
    return () => {
      entryObserver.disconnect(); viewportObserver.disconnect(); timelineObserver?.disconnect();
      heroEffects.forEach(({ artifact, frame, move, reset }) => {
        artifact.removeEventListener("mousemove", move);
        artifact.removeEventListener("mouseleave", reset);
        const animation = frame();
        if (animation) cancelAnimationFrame(animation);
        artifact.style.removeProperty("transform");
        artifact.querySelector<HTMLElement>("[data-hero-glare]")?.style.removeProperty("opacity");
      });
    };
  }, [pathname]);
  return null;
}

export function TagExplorer({ projects, labels }: { projects: Dictionary[]; labels: Dictionary }) {
  const [selected, setSelected] = useState<string[]>(() => typeof window === "undefined" ? [] : new URLSearchParams(window.location.search).get("tags")?.split(",").filter(Boolean) ?? []);
  const listRef = useRef<HTMLDivElement>(null);
  const allTags = useMemo(() => [...new Set(projects.flatMap((project) => project.tags))], [projects]);
  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => list.classList.toggle("is-visible", entry.isIntersecting), { threshold: .01 });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);
  const update = (tag: string) => { const next = selected.includes(tag) ? selected.filter((value) => value !== tag) : [...selected, tag]; setSelected(next); const url = new URL(window.location.href); next.length ? url.searchParams.set("tags", next.join(",")) : url.searchParams.delete("tags"); window.history.replaceState({}, "", url); };
  return <div className="tag-explorer" aria-label="Project filters"><div className="project-tags">{allTags.map((tag) => <button key={tag} type="button" aria-pressed={selected.includes(tag)} onClick={() => update(tag)}>{labels[tag] ?? tag}</button>)}</div><div ref={listRef} className="work-list" data-reveal-on-view>{projects.filter((project) => !selected.length || project.tags.some((tag: string) => selected.includes(tag))).map((project, index) => <article key={`${project.title}-${index}`} data-project-tags={project.tags.join(",")}><header><p className="section-eyebrow">{String(index + 1).padStart(2, "0")} · {project.type}</p><h2>{project.title}</h2></header><p>{project.description}</p><p>{project.outcome}</p><ul className="project-tags">{project.tags.map((tag: string) => <li key={tag}>{labels[tag] ?? tag}</li>)}</ul>{project.link && <a className="text-link" href={project.link}>{project.link_label}{arrow}</a>}</article>)}</div></div>;
}

export function WorkFilter() {
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("tags")?.split(",").filter(Boolean) ?? [];
    document.querySelectorAll<HTMLElement>("[data-project-tags]").forEach((project) => {
      const tags = project.dataset.projectTags?.split(",") ?? [];
      project.hidden = selected.length > 0 && !tags.some((tag) => selected.includes(tag));
    });
  }, []);
  return null;
}

export function InternalCarousel({ label, previous, next }: { label: string; previous: string; next: string }) {
  const [index, setIndex] = useState(0);
  return <div className="carousel-placeholder" aria-label={label}><button type="button" aria-label={previous} onClick={() => setIndex((index + 2) % 3)}><BsArrowLeft aria-hidden="true" focusable="false" className="portfolio-control-arrow" /></button><div aria-live="polite">{label} · {String(index + 1).padStart(2, "0")}</div><button type="button" aria-label={next} onClick={() => setIndex((index + 1) % 3)}><BsArrowRight aria-hidden="true" focusable="false" className="portfolio-control-arrow" /></button></div>;
}
