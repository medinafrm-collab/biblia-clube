"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  contentTypeForPath,
  isReadingPath,
  trackSiteEvent,
} from "@/lib/siteEvents";

const SITE_HOSTS = new Set([
  "bibliaclube.com.br",
  "www.bibliaclube.com.br",
]);
const READ_THRESHOLD = 0.75;

function sectionLabel(element: Element) {
  if (element.closest("header")) return "cabecalho";
  if (element.closest("footer")) return "rodape";
  const section = element.closest("section");
  if (!section) return "outro";
  const label =
    section.id ||
    section.getAttribute("aria-label") ||
    section.querySelector("h1, h2")?.textContent ||
    "";
  return label.trim().slice(0, 80) || "outro";
}

function linkText(anchor: HTMLAnchorElement) {
  return (anchor.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
}

/**
 * Mede leitura, impressão e cliques sem alterar o visual das páginas.
 * Os eventos só chegam ao GA4 quando o visitante aceitou cookies.
 */
export function InteractionTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || !isReadingPath(pathname)) return;

    const startedAt = Date.now();
    let sent = false;
    let frame = 0;

    function check() {
      frame = 0;
      if (sent) return;
      const root = document.documentElement;
      const scrollable = root.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const reached = (window.scrollY + window.innerHeight) / root.scrollHeight;
      if (reached < READ_THRESHOLD) return;
      sent = true;
      trackSiteEvent("article_read", {
        page_path: pathname,
        content_type: contentTypeForPath(pathname),
        percent_scrolled: Math.round(READ_THRESHOLD * 100),
        engaged_seconds: Math.round((Date.now() - startedAt) / 1000),
      });
      window.removeEventListener("scroll", onScroll);
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(check);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    if (!pathname) return;

    function onBeforePrint() {
      trackSiteEvent("material_print", {
        page_path: pathname,
        content_type: contentTypeForPath(pathname),
      });
    }

    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.protocol === "mailto:") {
        trackSiteEvent("outbound_click", {
          page_path: pathname,
          link_domain: "email",
          link_url: "mailto",
          section: sectionLabel(anchor),
        });
        return;
      }
      if (url.protocol !== "http:" && url.protocol !== "https:") return;

      const isInternal =
        url.hostname === window.location.hostname || SITE_HOSTS.has(url.hostname);

      if (!isInternal) {
        trackSiteEvent("outbound_click", {
          page_path: pathname,
          link_domain: url.hostname,
          // Sem parâmetros de busca, para não levar dados de terceiros ao relatório.
          link_url: `${url.origin}${url.pathname}`,
          section: sectionLabel(anchor),
        });
        return;
      }

      if (pathname === "/") {
        trackSiteEvent("home_link_click", {
          link_path: `${url.pathname}${url.hash}`,
          link_text: linkText(anchor),
          section: sectionLabel(anchor),
        });
      }
    }

    window.addEventListener("beforeprint", onBeforePrint);
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      window.removeEventListener("beforeprint", onBeforePrint);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [pathname]);

  return null;
}
